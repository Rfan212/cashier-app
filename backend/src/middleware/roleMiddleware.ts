import { Request, Response, NextFunction } from 'express';
import AppError from '../utils/appEror';

export const authorize = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return next(new AppError('Anda tidak memiliki akses', 403));
    }
    next();
  };
};
