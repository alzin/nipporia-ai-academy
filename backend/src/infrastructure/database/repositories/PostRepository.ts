import { Repository } from 'typeorm';
import { loadAuthor, loadAuthors } from './authorInfo';
import { AppDataSource } from '../config/database.config';
import { PostEntity } from '../entities/Post.entity';
import { UserEntity } from '../entities/User.entity';
import { ProfileEntity } from '../entities/Profile.entity';
import { CommentEntity } from '../entities/Comment.entity';
import { IPostRepository } from '../../../domain/repositories/IPostRepository';
import { Post, IAuthor } from '../../../domain/entities/Post';
import { PostLikeRepository } from './PostLikeRepository';
import { AnnouncementEntity } from '../entities/Announcement.entity';
import { Announcement } from '../../../domain/entities/Announcement';

export class PostRepository implements IPostRepository {
  private repository: Repository<PostEntity>;
  private announcementRepository: Repository<AnnouncementEntity>;
  private userRepository: Repository<UserEntity>;
  private profileRepository: Repository<ProfileEntity>;
  private commentRepository: Repository<CommentEntity>;
  private postLikeRepository: PostLikeRepository;

  constructor() {
    this.repository = AppDataSource.getRepository(PostEntity);
    this.announcementRepository = AppDataSource.getRepository(AnnouncementEntity);
    this.userRepository = AppDataSource.getRepository(UserEntity);
    this.profileRepository = AppDataSource.getRepository(ProfileEntity);
    this.commentRepository = AppDataSource.getRepository(CommentEntity);
    this.postLikeRepository = new PostLikeRepository();
  }

  async create(post: Post): Promise<Post> {
    const entity = this.toEntity(post);
    const saved = await this.repository.save(entity);

    const author = await this.getAuthorInfo(saved.userId);
    return this.toDomain(saved, author, false, 0);
  }

  async findById(id: string, currentUserId?: string): Promise<Post | null> {
    const entity = await this.repository.findOne({ where: { id } });
    if (!entity) return null;

    const author = await this.getAuthorInfo(entity.userId);
    const isLiked = currentUserId ? await this.checkIfLiked(id, currentUserId) : false;
    const commentsCount = await this.getCommentsCount(id);
    return this.toDomain(entity, author, isLiked, commentsCount);
  }

  async findPostAndAnnouncementById(id: string, currentUserId?: string): Promise<Post | Announcement | null> {
    const postEntity = await this.repository.findOne({ where: { id } });
    const announcementEntity = await this.announcementRepository.findOne({ where: { id } });
    let entity = postEntity || announcementEntity || null;

    if (!entity) return null;

    const author = await this.getAuthorInfo(entity.userId);
    const isLiked = currentUserId ? await this.checkIfLiked(id, currentUserId) : false;
    const commentsCount = await this.getCommentsCount(id);
    return postEntity ?
      this.toDomain(postEntity, author, isLiked, commentsCount) :
      this.toAnnouncementDomain(entity, author, isLiked, commentsCount);
  }

  async findAll(limit?: number, offset?: number, currentUserId?: string): Promise<{ posts: Post[]; total: number }> {
    const [entities, total] = await this.repository.findAndCount({
      order: { createdAt: 'DESC' },
      take: limit,
      skip: offset,
    });

    const postIds = entities.map(e => e.id);
    const [likedPostIds, commentsCountMap, authors] = await Promise.all([
      currentUserId ? this.postLikeRepository.findLikedPostsByUser(currentUserId, postIds) : Promise.resolve([] as string[]),
      this.getCommentsCountForPosts(postIds),
      loadAuthors(this.profileRepository, entities.map(e => e.userId)),
    ]);

    const posts = entities.map((entity) => this.toDomain(
      entity,
      authors.get(entity.userId)!,
      likedPostIds.includes(entity.id),
      commentsCountMap.get(entity.id) || 0
    ));

    return { posts, total };
  }

  async countByUserId(userId: string): Promise<number> {
    return this.repository.count({ where: { userId } });
  }

  async findByUserId(userId: string, currentUserId?: string): Promise<Post[]> {
    const entities = await this.repository.find({
      where: { userId },
      order: { createdAt: 'DESC' },
    });

    const postIds = entities.map(e => e.id);
    const likedPostIds = currentUserId ?
      await this.postLikeRepository.findLikedPostsByUser(currentUserId, postIds) : [];

    const commentsCountMap = await this.getCommentsCountForPosts(postIds);

    const author = await this.getAuthorInfo(userId);
    return entities.map(e => this.toDomain(
      e,
      author,
      likedPostIds.includes(e.id),
      commentsCountMap.get(e.id) || 0
    ));
  }

  async update(post: Post): Promise<Post> {
    const entity = this.toEntity(post);
    const saved = await this.repository.save(entity);
    const commentsCount = await this.getCommentsCount(saved.id);
    return this.toDomain(saved, post.author, post.isLiked, commentsCount);
  }

  async delete(id: string): Promise<boolean> {
    try {
      await this.commentRepository.delete({ postId: id });

      const result = await this.repository.delete(id);
      return result.affected !== 0;
    } catch (error) {
      console.error('Error deleting post:', error);
      return false;
    }
  }

  async incrementLikes(id: string): Promise<Post | null> {
    await this.repository.increment({ id }, 'likesCount', 1);
    return this.findById(id);
  }

  async decrementLikes(id: string): Promise<Post | null> {
    await this.repository.decrement({ id }, 'likesCount', 1);
    return this.findById(id);
  }

  async getCommentsCount(postId: string): Promise<number> {
    const count = await this.commentRepository.count({
      where: { postId }
    });

    return typeof count === 'string' ? parseInt(count, 10) : count;
  }

  async getCommentsCountForPosts(postIds: string[]): Promise<Map<string, number>> {
    if (postIds.length === 0) return new Map();

    const counts = await this.commentRepository
      .createQueryBuilder('comment')
      .select('comment.postId', 'postId')
      .addSelect('COUNT(*)', 'count')
      .where('comment.postId IN (:...postIds)', { postIds })
      .groupBy('comment.postId')
      .getRawMany();

    const countMap = new Map<string, number>();

    postIds.forEach(id => countMap.set(id, 0));

    counts.forEach(({ postId, count }) => {
      countMap.set(postId, parseInt(count, 10));
    });

    return countMap;
  }

  async incrementCommentsCount(postId: string): Promise<void> {
  }

  async decrementCommentsCount(postId: string): Promise<void> {
  }

  private async checkIfLiked(postId: string, userId: string): Promise<boolean> {
    const like = await this.postLikeRepository.findByUserAndPost(userId, postId);
    return !!like;
  }

  private async getAuthorInfo(userId: string): Promise<IAuthor> {
    return loadAuthor(this.profileRepository, userId);
  }

  private toDomain(entity: PostEntity, author: IAuthor, isLiked: boolean, commentsCount: number): Post {
    return new Post(
      entity.id,
      author,
      entity.content,
      entity.mediaUrls.split(',').filter(url => url),
      entity.likesCount,
      isLiked,
      entity.createdAt,
      entity.updatedAt,
      commentsCount,
      entity.isSample
    );
  }

  private toAnnouncementDomain(entity: AnnouncementEntity, author: IAuthor, isLiked: boolean, commentsCount: number): Announcement {
    return new Announcement(
      entity.id,
      author,
      entity.content,
      entity.likesCount,
      isLiked,
      entity.createdAt,
      entity.updatedAt,
      commentsCount
    );
  }

  private toEntity(post: Post): PostEntity {
    const entity = new PostEntity();
    entity.id = post.id;
    entity.userId = post.author.userId;
    entity.content = post.content;
    entity.mediaUrls = post.mediaUrls.join(',');
    entity.likesCount = post.likesCount;
    entity.isSample = post.isSample ?? false;
    entity.createdAt = post.createdAt;
    entity.updatedAt = post.updatedAt;
    return entity;
  }
}