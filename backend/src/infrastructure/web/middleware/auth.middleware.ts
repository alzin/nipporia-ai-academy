import { Request, Response, NextFunction } from 'express';
import { TokenService } from '../../services/TokenService';
import { COOKIE_NAMES } from '../../config/cookieConfig';
import { getDependencies } from '../dependencies';

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

export const authenticate = (req: AuthRequest, res: Response, next: NextFunction): void => {
  try {
    const accessToken = req.cookies[COOKIE_NAMES.ACCESS_TOKEN];
    const refreshToken = req.cookies[COOKIE_NAMES.REFRESH_TOKEN];

    if (!refreshToken) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    if (!accessToken) {
      res.status(401).json({ error: 'No token provided' });
      return;
    }

    const tokenService = new TokenService();
    const payload = tokenService.verifyAccessToken(accessToken);

    if (!payload) {
      res.status(401).json({ error: 'Invalid or expired token' });
      return;
    }

    req.user = payload;
    next();
  } catch (error) {
    res.status(401).json({ error: 'Authentication failed' });
  }
};

export const optionalAuthenticate = (req: AuthRequest, _res: Response, next: NextFunction): void => {
  try {
    const accessToken = req.cookies?.[COOKIE_NAMES.ACCESS_TOKEN];
    if (accessToken) {
      const tokenService = new TokenService();
      const payload = tokenService.verifyAccessToken(accessToken);
      if (payload) {
        req.user = payload;
      }
    }
  } catch {
  }
  next();
};

export const requireActiveSubscription = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    if (req.user.role === 'ADMIN') {
      next();
      return;
    }

    const { checkUserSubscription } = getDependencies().useCases;
    const hasAccess = await checkUserSubscription.hasActiveAccess(req.user.userId);

    if (!hasAccess) {
      res.status(403).json({ error: 'SUBSCRIPTION_REQUIRED' });
      return;
    }

    next();
  } catch (error) {
    next(error);
  }
};

export const authorize = (...roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      res.status(401).json({ error: 'Unauthorized' });
      return;
    }

    if (!roles.includes(req.user.role)) {
      res.status(403).json({ error: 'Forbidden' });
      return;
    }

    next();
  };
};

export const validateCSRF = (req: Request, res: Response, next: NextFunction): void => {
  if (['GET', 'HEAD', 'OPTIONS'].includes(req.method)) {
    return next();
  }

  const csrfToken = req.headers['x-csrf-token'] as string;

  if (!csrfToken) {
    res.status(403).json({ error: 'CSRF token missing' });
    return;
  }

  const tokenService = new TokenService();
  if (!tokenService.verifyCSRFToken(csrfToken)) {
    res.status(403).json({ error: 'Invalid CSRF token' });
    return;
  }

  next();
};