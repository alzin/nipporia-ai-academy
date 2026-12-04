// backend/src/infrastructure/web/controllers/profile.controller.ts
import { Response, NextFunction } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import { GetMyProfileUseCase } from '../../../application/use-cases/profile/GetMyProfileUseCase';
import { UpdateProfileUseCase } from '../../../application/use-cases/profile/UpdateProfileUseCase';
import { AvatarFileError, UpdateAvatarUseCase } from '../../../application/use-cases/profile/UpdateAvatarUseCase';
import { RemoveAvatarUseCase } from '../../../application/use-cases/profile/RemoveAvatarUseCase';

export class ProfileController {
  constructor(
    private getMyProfileUseCase: GetMyProfileUseCase,
    private updateProfileUseCase: UpdateProfileUseCase,
    private updateAvatarUseCase: UpdateAvatarUseCase,
    private removeAvatarUseCase: RemoveAvatarUseCase
  ) { }

  async uploadAvatar(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const file = req.file;
      if (!file) {
        res.status(400).json({ error: '画像を選んでください' });
        return;
      }
      const result = await this.updateAvatarUseCase.execute({
        userId: req.user!.userId,
        file: { buffer: file.buffer, filename: file.originalname || 'avatar', mimeType: file.mimetype },
      });
      res.json(result);
    } catch (error) {
      if (error instanceof AvatarFileError) {
        res.status(400).json({ error: error.message });
        return;
      }
      if (error instanceof Error && error.message === 'Profile not found') {
        res.status(404).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  async removeAvatar(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      await this.removeAvatarUseCase.execute({ userId: req.user!.userId });
      res.json({ avatarUrl: null });
    } catch (error) {
      if (error instanceof Error && error.message === 'Profile not found') {
        res.status(404).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  async getMyProfile(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const profile = await this.getMyProfileUseCase.execute({
        userId: req.user!.userId
      });

      res.json(profile);
    } catch (error) {
      if (error instanceof Error && error.message === 'Profile not found') {
        res.status(404).json({ error: error.message });
        return;
      }
      next(error);
    }
  }

  async updateProfile(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { name } = req.body;

      const updatedProfile = await this.updateProfileUseCase.execute({
        userId: req.user!.userId,
        name
      });

      res.json(updatedProfile);
    } catch (error) {
      if (error instanceof Error) {
        if (error.message === 'Profile not found') {
          res.status(404).json({ error: error.message });
          return;
        }
        if (error.message === 'Name must be a non-empty string') {
          res.status(400).json({ error: error.message });
          return;
        }
      }
      next(error);
    }
  }
}
