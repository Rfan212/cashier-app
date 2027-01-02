import { Request, Response, NextFunction } from 'express';
import AppError from '../utils/appEror';

export const globalErrorHandler = (err: Error, req: Request, res: Response, next: NextFunction) => {
  const statusCode = err instanceof AppError ? err.statusCode : 500;
  const messege = err instanceof AppError ? err.message : 'Terjadi kesalahan pada server';

  console.error(err);

  return res.status(statusCode).json({ succes: false, messege });
};
