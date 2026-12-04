// backend/src/application/use-cases/profile/RemoveAvatarUseCase.ts
import { ProfileRepository } from '../../../infrastructure/database/repositories/ProfileRepository';
import { S3StorageService } from '../../../infrastructure/services/S3StorageService';
import { deleteOwnAvatar } from './UpdateAvatarUseCase';

export class RemoveAvatarUseCase {
  constructor(
    private profileRepository: ProfileRepository,
    private storageService: S3StorageService
  ) { }

  async execute(request: { userId: string }): Promise<void> {
    const profile = await this.profileRepository.findByUserId(request.userId);
    if (!profile) {
      throw new Error('Profile not found');
    }
    const previous = profile.avatarUrl;
    if (!previous) return;

    profile.avatarUrl = null;
    profile.updatedAt = new Date();
    await this.profileRepository.update(profile);
    await deleteOwnAvatar(this.storageService, previous, request.userId);
  }
}
