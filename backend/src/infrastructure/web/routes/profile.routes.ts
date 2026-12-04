// backend/src/infrastructure/web/routes/profile.routes.ts
import { Router } from 'express';
import { body } from 'express-validator';
import multer from 'multer';
import { AVATAR_MAX_BYTES } from '../../../application/use-cases/profile/UpdateAvatarUseCase';
import { ProfileController } from '../controllers/profile.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validateRequest';

const profileRouter = (profileController: ProfileController): Router => {
  const router = Router();

  router.use(authenticate);

  // Get current user's profile
  router.get('/me', profileController.getMyProfile.bind(profileController));

  // Update current user's display name
  router.put(
    '/me',
    [
      body('name')
        .exists()
        .withMessage('Name is required')
        .bail()
        .isString()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('Name must be between 1 and 100 characters'),
    ],
    validateRequest,
    profileController.updateProfile.bind(profileController)
  );

  // Profile photo: one image, checked again in UpdateAvatarUseCase.
  const avatarUpload = multer({ storage: multer.memoryStorage(), limits: { fileSize: AVATAR_MAX_BYTES, files: 1 } });
  router.post(
    '/me/avatar',
    (req, res, next) => avatarUpload.single('avatar')(req, res, (err: unknown) => {
      if (err) {
        const tooBig = err instanceof multer.MulterError && err.code === 'LIMIT_FILE_SIZE';
        res.status(400).json({ error: tooBig ? '画像は2MBまでです' : '画像を読み込めませんでした。もう一度選んでください' });
        return;
      }
      next();
    }),
    profileController.uploadAvatar.bind(profileController)
  );
  router.delete('/me/avatar', profileController.removeAvatar.bind(profileController));

  return router;
};

export default profileRouter;
