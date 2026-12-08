import { Comment } from "../../../domain/entities/Comment";
import { ICommentRepository } from "../../../domain/repositories/ICommentRepository";
import { IProfileRepository } from "../../../domain/repositories/IProfileRepository";
import { IUserRepository } from "../../../domain/repositories/IUserRepository";
import { ICommentableRepository } from "../../../domain/repositories/ICommentableRepository";
import { ISubscriptionRepository } from "../../../domain/repositories/ISubscriptionRepository";

export interface CreateCommentDTO {
  userId: string;
  postId: string;
  content: string;
  parentCommentId?: string;
}

export class CreateCommentUseCase {
  constructor(
    private commentRepository: ICommentRepository,
    private commentableRepository: ICommentableRepository,
    private userRepository: IUserRepository,
    private profileRepository: IProfileRepository,
    private subscriptionRepository: ISubscriptionRepository
  ) { }

  async execute(dto: CreateCommentDTO): Promise<Comment> {
    const user = await this.userRepository.findById(dto.userId);
    if (!user) {
      throw new Error("User not found");
    }

    const now = new Date();
    const isInFreeTrial = user.trialStartDate !== null &&
      user.trialEndDate !== null &&
      now < user.trialEndDate;

    const subscription = await this.subscriptionRepository.findActiveByUserId(dto.userId);

    if (subscription && subscription.status === 'canceled' && user.role !== 'ADMIN') {
      throw new Error('Your subscription is canceled. You cannot post comments.');
    }

    const hasActiveSubscription = subscription && ['active', 'trialing'].includes(subscription.status);
    if (!hasActiveSubscription && !isInFreeTrial && user.role !== 'ADMIN') {
      throw new Error('Active subscription required to comment.');
    }

    const commentableItem = await this.commentableRepository.findById(dto.postId);
    if (!commentableItem) {
      throw new Error('Post or announcement not found');
    }

    const profile = await this.profileRepository.findByUserId(dto.userId);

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