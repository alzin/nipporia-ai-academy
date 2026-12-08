import { IUserRepository } from '../../../domain/repositories/IUserRepository';

export interface MarkTrialConvertedDTO {
  userId: string;
  planType: string;
}

export interface MarkTrialConvertedResponse {
  success: boolean;
  shouldFireAnalytics: boolean;
  planType: string;
}

export class MarkTrialConvertedUseCase {
  constructor(
    private userRepository: IUserRepository
  ) { }

  async execute(dto: MarkTrialConvertedDTO): Promise<MarkTrialConvertedResponse> {
    const { userId, planType } = dto;

    const user = await this.userRepository.findById(userId);
    if (!user) {
      throw new Error('User not found');
    }

    if (user.trialConvertedToPaid) {
      return {
        success: true,
        shouldFireAnalytics: false,
        planType,
      };
    }

    const wasInTrial = user.trialStartDate !== null && user.trialEndDate !== null;

    if (!wasInTrial) {
      return {
        success: true,
        shouldFireAnalytics: false,
        planType,
      };
    }

    user.trialConvertedToPaid = true;
    user.updatedAt = new Date();

    await this.userRepository.update(user);

    return {
      success: true,
      shouldFireAnalytics: true,
      planType,
    };
  }
}
