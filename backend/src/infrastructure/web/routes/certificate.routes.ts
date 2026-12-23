import { Router } from 'express';
import { CertificateController } from '../controllers/certificate.controller';
import { authenticate } from '../middleware/auth.middleware';

const certificateRouter = (certificateController: CertificateController): Router => {
  const router = Router();

  router.post('/', authenticate, certificateController.issue.bind(certificateController));
  router.get('/mine', authenticate, certificateController.mine.bind(certificateController));
  router.get('/:certificateId', certificateController.byId.bind(certificateController));

  return router;
};

export default certificateRouter;
