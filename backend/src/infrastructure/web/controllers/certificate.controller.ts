import { NextFunction, Request, Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import {
  COURSE_NOT_FINISHED_ERROR,
  INVALID_NAME_ERROR,
  IssueCertificateUseCase,
} from '../../../application/use-cases/certificate/IssueCertificateUseCase';
import {
  GetCertificatesUseCase,
  toCertificateView,
} from '../../../application/use-cases/certificate/GetCertificatesUseCase';

export class CertificateController {
  constructor(
    private issueCertificateUseCase: IssueCertificateUseCase,
    private getCertificatesUseCase: GetCertificatesUseCase
  ) {}

  async issue(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      const { courseId, recipientName } = req.body || {};
      if (typeof courseId !== 'string' || !courseId) {
        res.status(400).json({ error: 'courseId is required' });
        return;
      }
      const certificate = await this.issueCertificateUseCase.execute({
        userId: req.user!.userId,
        courseId,
        recipientName,
      });
      res.status(201).json(toCertificateView(certificate));
    } catch (error) {
      const message = error instanceof Error ? error.message : '';
      if (message === INVALID_NAME_ERROR) {
        res.status(400).json({ error: message });
        return;
      }
      if (message === COURSE_NOT_FINISHED_ERROR) {
        res.status(409).json({ error: message });
        return;
      }
      if (message === 'Course not found') {
        res.status(404).json({ error: message });
        return;
      }
      next(error);
    }
  }

  async mine(req: AuthRequest, res: Response, next: NextFunction): Promise<void> {
    try {
      res.json(await this.getCertificatesUseCase.forUser(req.user!.userId));
    } catch (error) {
      next(error);
    }
  }

  async byId(req: Request, res: Response, next: NextFunction): Promise<void> {
    try {
      const certificate = await this.getCertificatesUseCase.byId(req.params.certificateId);
      if (!certificate) {
        res.status(404).json({ error: 'Certificate not found' });
        return;
      }
      res.setHeader('X-Robots-Tag', 'noindex');
      res.json(certificate);
    } catch (error) {
      next(error);
    }
  }
}
