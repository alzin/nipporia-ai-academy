// backend/src/application/use-cases/profile/UpdateAvatarUseCase.ts
import { ProfileRepository } from '../../../infrastructure/database/repositories/ProfileRepository';
import { S3StorageService } from '../../../infrastructure/services/S3StorageService';

export const AVATAR_MAX_BYTES = 2 * 1024 * 1024;
export const AVATAR_MIME_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

/** Thrown for a file we refuse; the controller answers 400 with its message. */
export class AvatarFileError extends Error {}

/** Checks the first bytes, so a file renamed to .png is still refused. */
function looksLikeImage(buffer: Buffer, mimeType: string): boolean {
  if (mimeType === 'image/jpeg') return buffer.length > 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  if (mimeType === 'image/png') return buffer.length > 8 && buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  if (mimeType === 'image/webp') return buffer.length > 12 && buffer.toString('ascii', 0, 4) === 'RIFF' && buffer.toString('ascii', 8, 12) === 'WEBP';
  return false;
}

export interface UpdateAvatarRequest {
  userId: string;
  file: { buffer: Buffer; filename: string; mimeType: string };
}

export class UpdateAvatarUseCase {
  constructor(
    private profileRepository: ProfileRepository,
    private storageService: S3StorageService
  ) { }

  async execute(request: UpdateAvatarRequest): Promise<{ avatarUrl: string }> {
    const { userId, file } = request;

    if (!AVATAR_MIME_TYPES.includes(file.mimeType) || !looksLikeImage(file.buffer, file.mimeType)) {
      throw new AvatarFileError('JPEG、PNG、WebP の画像を選んでください');
    }
    if (file.buffer.length > AVATAR_MAX_BYTES) {
      throw new AvatarFileError('画像は2MBまでです');
    }

    const profile = await this.profileRepository.findByUserId(userId);
    if (!profile) {
      throw new Error('Profile not found');
    }

    // Stored in the member's own community/<userId>/ folder, like their post images.
    const uploaded = await this.storageService.uploadCommunityMedia(userId, file);
    const previous = profile.avatarUrl;

    profile.avatarUrl = uploaded.url;
    profile.updatedAt = new Date();
    await this.profileRepository.update(profile);

    if (previous) {
      await deleteOwnAvatar(this.storageService, previous, userId);
    }
    return { avatarUrl: uploaded.url };
  }
}

/** Best effort: removes the old photo only if it is in the member's own folder. */
export async function deleteOwnAvatar(storage: S3StorageService, url: string, userId: string): Promise<void> {
  const key = S3StorageService.keyFromBucketUrl(url);
  if (!key || !S3StorageService.isUserMediaKey(key, userId)) return;
  try {
    await storage.deleteCommunityMedia(url);
  } catch (error) {
    console.error('Could not delete the old profile photo:', error);
  }
}
