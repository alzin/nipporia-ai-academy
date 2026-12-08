import { S3StorageService } from '../../../infrastructure/services/S3StorageService';
import { IPostRepository } from '../../../domain/repositories/IPostRepository';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { IProfileRepository } from '../../../domain/repositories/IProfileRepository';
import { ISubscriptionRepository } from '../../../domain/repositories/ISubscriptionRepository';
import { Post, IAuthor } from '../../../domain/entities/Post';
import { ActivityService } from '../../../infrastructure/services/ActivityService';

export interface CreatePostDTO {
  userId: string;
  content: string;
  mediaUrls?: string[];
}

export class CreatePostUseCase {
  constructor(
    private postRepository: IPostRepository,
    private userRepository: IUserRepository,
    private profileRepository: IProfileRepository,
    private subscriptionRepository: ISubscriptionRepository,
    private activityService: ActivityService
  ) { }

  async execute(dto: CreatePostDTO): Promise<Post> {
    const user = await this.userRepository.findById(dto.userId);
    if (!user) {
      throw new Error('User not found');
    }

    const now = new Date();
    const isInFreeTrial = user.trialStartDate !== null &&
      user.trialEndDate !== null &&
      now < user.trialEndDate;

    const subscription = await this.subscriptionRepository.findActiveByUserId(dto.userId);

    if (subscription && subscription.status === 'canceled') {
      throw new Error('Your subscription is canceled. You cannot create posts.');
    }

    const hasActiveSubscription = subscription && ['active', 'trialing'].includes(subscription.status);
    if (!hasActiveSubscription && !isInFreeTrial && user.role !== 'ADMIN') {
      throw new Error('Active subscription required to post in the community.');
    }

    S3StorageService.assertMemberMediaUrls(dto.mediaUrls, { userId: dto.userId, userRole: user.role });

    const profile = await this.profileRepository.findByUserId(dto.userId);

    const author: IAuthor = {
      userId: dto.userId,
      name: profile?.name || 'メンバー',
      email: '',
      avatar: profile?.avatarUrl || '',
    };

    const post = new Post(
      `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`,
      author,
      dto.content,
      dto.mediaUrls || [],
      0,
      false,
      new Date(),
      new Date()
    );

    await this.activityService.logPostCreated(dto.userId, post.id);

    return await this.postRepository.create(post);
  }
}