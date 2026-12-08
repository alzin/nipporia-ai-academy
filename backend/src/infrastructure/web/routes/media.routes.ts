import { Router } from 'express';
import { MediaController } from '../controllers/media.controller';
import { optionalAuthenticate } from '../middleware/auth.middleware';

const mediaRouter = (mediaController: MediaController): Router => {
  const router = Router();

  router.get('/lessons/:lessonId/stream', optionalAuthenticate, mediaController.stream);
  router.get('/lessons/:lessonId/playlist.m3u8', mediaController.playlist);
  router.get('/lessons/:lessonId/key', mediaController.key);

  return router;
};

export default mediaRouter;
