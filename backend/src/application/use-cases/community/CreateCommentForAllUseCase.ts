import { Comment } from "../../../domain/entities/Comment";
import { IPostRepository } from "../../../domain/repositories/IPostRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { CommentRepository } from "../../../infrastructure/database/repositories/CommentRepository";
import { ProfileRepository } from "../../../infrastructure/database/repositories/ProfileRepository";

export interface CreateCommentDTO {
  userId: string;
  postId: string;
  content: string;
  parentCommentId?: string;
}

export class CreateCommentForAllUseCase {
  constructor(
    private postRepository: IPostRepository,
    private userRepository: IUserRepository,
    private profileRepository: ProfileRepository,
    private commentRepository: CommentRepository,
  ) { }

  async execute(dto: CreateCommentDTO): Promise<Comment> {
    const commentableItem = await this.postRepository.findPostAndAnnouncementById(dto.postId);
    if (!commentableItem) {
      throw new Error('Post or announcement not found');
    }

    const [user, profile] = await Promise.all([
      this.userRepository.findById(dto.userId),
      this.profileRepository.findByUserId(dto.userId)
    ]);

    if (!user) {
      throw new Error("User not found");
    }

    let parentComment = null;
    if (dto.parentCommentId) {
      parentComment = await this.commentRepository.findById(dto.parentCommentId);
      if (!parentComment) {
        throw new Error("Parent comment not found");
      }

      if (parentComment.postId !== dto.postId) {
        throw new Error("Parent comment does not belong to this post or announcement");
      }
    }

    const author = {
      userId: dto.userId,
      name: profile?.name || 'メンバー',
      email: '',
      avatar: profile?.avatarUrl || '',
    };

    const commentId = `comment_${Date.now()}_${Math.random().toString(36).substring(2, 10)}`;

    const comment = new Comment(
      commentId,
      dto.postId,
      dto.userId,
      dto.content.trim(),
      dto.parentCommentId,
      author,
      new Date(),
      new Date(),
      []
    );

    const savedComment = await this.commentRepository.create(comment);

    return {
      ...savedComment,
      author: author,
      replies: []
    };
  }
}