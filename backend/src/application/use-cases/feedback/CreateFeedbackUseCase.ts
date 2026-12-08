import { S3StorageService } from '../../../infrastructure/services/S3StorageService';
import { IFeedbackRepository } from '../../../domain/repositories/IFeedbackRepository';
import { IUserRepository } from '../../../domain/repositories/IUserRepository';
import { IProfileRepository } from '../../../domain/repositories/IProfileRepository';
import { Feedback, IAuthor } from '../../../domain/entities/Feedback';
import { ActivityService } from '../../../infrastructure/services/ActivityService';

export interface CreateFeedbackDTO {
  userId: string;
  content: string;
  mediaUrls?: string[];
}

export class CreateFeedbackUseCase {
  constructor(
    private feedbackRepository: IFeedbackRepository,
    private userRepository: IUserRepository,
    private profileRepository: IProfileRepository,
  ) { }

  async execute(dto: CreateFeedbackDTO): Promise<Feedback> {
    const user = await this.userRepository.findById(dto.userId);
    if (!user) {
      throw new Error('User not found');
    }

    S3StorageService.assertMemberMediaUrls(dto.mediaUrls, { userId: dto.userId, userRole: user.role });

    const profile = await this.profileRepository.findByUserId(dto.userId);

    const author: IAuthor = {
      userId: dto.userId,
      name: profile?.name || 'メンバー',
      email: '',
      avatar: profile?.avatarUrl || '',
    };

    const feedback = new Feedback(
      `${Date.now()}-${Math.random().toString(36).substring(2, 10)}`,
      dto.content,
      dto.mediaUrls || [],
      0,
      author,
      false,
      0,
      new Date(),
      new Date()
    );

    return await this.feedbackRepository.create(feedback);
  }
}