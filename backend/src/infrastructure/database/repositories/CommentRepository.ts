import { Repository, IsNull } from 'typeorm';
import { Comment } from '../../../domain/entities/Comment';
import { ICommentRepository, PaginationOptions, PaginatedCommentsResult } from '../../../domain/repositories/ICommentRepository';
import { CommentEntity } from '../entities/Comment.entity';
import { AppDataSource } from '../config/database.config';

export class CommentRepository implements ICommentRepository {
  private repository: Repository<CommentEntity>;

  constructor() {
    this.repository = AppDataSource.getRepository(CommentEntity);
  }

  async create(comment: Comment): Promise<Comment> {
    const entity = this.toEntity(comment);
    const savedEntity = await this.repository.save(entity);
    return this.toDomain(savedEntity);
  }

  async findById(id: string): Promise<Comment | null> {
    const entity = await this.repository.findOne({
      where: { id }
    });

    return entity ? this.toDomain(entity) : null;
  }

  async findByPostId(postId: string, options?: PaginationOptions): Promise<PaginatedCommentsResult> {
    const { page = 1, limit = 20, excludeReplies = false } = options || {};

    const queryBuilder = this.repository.createQueryBuilder('comment')
      .where('comment.postId = :postId', { postId })
      .andWhere('comment.parentCommentId IS NULL')
      .orderBy('comment.createdAt', 'DESC');

    const [entities, total] = await queryBuilder
      .skip((page - 1) * limit)
      .take(limit)
      .getManyAndCount();

    const comments = entities.map(entity => this.toDomain(entity));

    if (!excludeReplies) {
      const commentsWithReplies = await Promise.all(
        comments.map(async (comment) => {
          const replies = await this.findReplies(comment.id);
          comment.replies = replies;
          return comment;
        })
      );
      
      return {
        comments: commentsWithReplies,
        total
      };
    }

    return {
      comments,
      total
    };
  }

  async findReplies(parentCommentId: string): Promise<Comment[]> {
    const entities = await this.repository.find({
      where: { parentCommentId },
      order: { createdAt: 'ASC' }
    });

    return entities.map(entity => this.toDomain(entity));
  }

  async update(comment: Comment): Promise<Comment> {
    const entity = this.toEntity(comment);
    
    await this.repository.update(entity.id, {
      content: entity.content,
      updatedAt: entity.updatedAt
    });
    
    const updatedEntity = await this.repository.findOne({ where: { id: entity.id } });
    if (!updatedEntity) {
      throw new Error('Failed to update comment');
    }
    
    return this.toDomain(updatedEntity);
  }

  async delete(id: string): Promise<boolean> {
    try {
      const result = await AppDataSource.transaction(async manager => {
        await manager.delete(CommentEntity, { parentCommentId: id });
        
        const deleteResult = await manager.delete(CommentEntity, { id });
        return deleteResult;
      });
      
      return (result.affected ?? 0) > 0;
    } catch (error) {
      console.error('Error deleting comment:', error);
      return false;
    }
  }

  async countByPost(postId: string): Promise<number> {
    return await this.repository.count({
      where: { postId }
    });
  }

  async countTopLevelByPost(postId: string): Promise<number> {
    return await this.repository.count({
      where: { 
        postId,
        parentCommentId: IsNull()
      }
    });
  }

  async getCommentStats(postId: string): Promise<{ total: number; topLevel: number; replies: number }> {
    const total = await this.countByPost(postId);
    const topLevel = await this.countTopLevelByPost(postId);
    const replies = total - topLevel;
    
    return { total, topLevel, replies };
  }

  async findByIdWithReplies(id: string): Promise<Comment | null> {
    const comment = await this.findById(id);
    if (!comment) return null;

    const replies = await this.findReplies(id);
    comment.replies = replies;

    return comment;
  }

  async findByUserId(userId: string, limit?: number, offset?: number): Promise<Comment[]> {
    const queryBuilder = this.repository.createQueryBuilder('comment')
      .where('comment.userId = :userId', { userId })
      .orderBy('comment.createdAt', 'DESC');

    if (limit) {
      queryBuilder.take(limit);
    }

    if (offset) {
      queryBuilder.skip(offset);
    }

    const entities = await queryBuilder.getMany();
    return entities.map(entity => this.toDomain(entity));
  }

  async findTopLevelCommentsByPost(postId: string): Promise<Comment[]> {
    const entities = await this.repository.find({
      where: { 
        postId,
        parentCommentId: IsNull()
      },
      order: { createdAt: 'DESC' }
    });

    return entities.map(entity => this.toDomain(entity));
  }

  async softDelete(id: string): Promise<boolean> {
    try {
      const result = await this.repository.update(id, { 
      });
      return (result.affected ?? 0) > 0;
    } catch (error) {
      console.error('Error soft deleting comment:', error);
      return false;
    }
  }

  private toEntity(comment: Comment): CommentEntity {
    const entity = new CommentEntity();
    entity.id = comment.id;
    entity.postId = comment.postId;
    entity.userId = comment.userId;
    entity.content = comment.content;
    entity.parentCommentId = comment.parentCommentId;
    entity.isSample = comment.isSample ?? false;
    entity.createdAt = comment.createdAt;
    entity.updatedAt = comment.updatedAt;
    return entity;
  }

  private toDomain(entity: CommentEntity): Comment {
    const author = {
      userId: entity.userId,
      name: '',
      email: '',
      avatar: '',
    };

    return new Comment(
      entity.id,
      entity.postId,
      entity.userId,
      entity.content,
      entity.parentCommentId,
      author,
      entity.createdAt,
      entity.updatedAt,
      undefined,
      entity.isSample
    );
  }
}