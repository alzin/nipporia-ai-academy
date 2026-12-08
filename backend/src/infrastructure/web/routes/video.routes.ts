import { Router } from 'express';
import { body } from 'express-validator';
import { VideoController } from '../controllers/video.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateRequest } from '../middleware/validateRequest';
import { VideoType } from '../../../domain/entities/Video';

const videoRouter = (videoController: VideoController): Router => {
  const router = Router();

  router.use(authenticate);

  router.post(
    '/',
    [
      body('description').notEmpty().trim().withMessage('Description is required'),
      body('videoUrl').notEmpty().isURL().withMessage('Valid video URL is required'),
      body('videoType').isIn(Object.values(VideoType)).withMessage('Invalid video type'),
      body('thumbnailUrl').optional().isURL().withMessage('Thumbnail URL must be valid'),
      body('isActive').optional().isBoolean().withMessage('isActive must be a boolean')
    ],
    validateRequest,
    videoController.createOrUpdateVideo.bind(videoController)
  );

  router.get('/', videoController.getVideo.bind(videoController));

  router.delete('/', videoController.deleteVideo.bind(videoController));

  router.get('/exists', videoController.videoExists.bind(videoController));

  router.get('/tour', videoController.getTourVideo.bind(videoController));
  router.get('/tour/status', videoController.getTourVideoStatus.bind(videoController));
  router.post('/tour/mark-viewed', videoController.markTourVideoViewed.bind(videoController));

  return router;
};

export default videoRouter;