import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import AppError from '../utils/appEror';

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new AppError('Token tidak ditemukan', 401);
    }

    const token = authHeader.split(' ')[1];
    if (!token) {
      throw new AppError('Token tidak ditemukan', 401);
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_Secret belum dikonfigurasi');
    }

    const decoded = jwt.verify(token, secret);
    req.user = decoded as { id: number; role: 'ADMIN' | 'CASHIER' };
    next();
  } catch (error) {
    if (error instanceof AppError) {
      return next(error);
    }
    return next(new AppError('Token tidak valid atau kadalwarsa', 401));
  }
};
