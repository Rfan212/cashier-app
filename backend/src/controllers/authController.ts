import { Request, Response, NextFunction } from 'express';
import prisma from '../config/prisma';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import AppError from '../utils/appEror';

export const login = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      throw new AppError('Username dan password wajib diisi', 400);
    }

    const user = await prisma.users.findUnique({ where: { username } });
    if (!user) {
      throw new AppError('Username atau password salah', 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      throw new AppError('Username atau password salah', 401);
    }

    const secret = process.env.JWT_SECRET;
    if (!secret) {
      throw new Error('JWT_SECRET belum dikonfigurasi');
    }

    const token = jwt.sign({ id: user.id, role: user.role }, secret, { expiresIn: '1d' });

    return res.status(200).json({
      succes: true,
      message: 'Login berhasil',
      token,
      user: { id: user.id, username: user.username, role: user.role },
    });
  } catch (error) {
    next(error);
  }
};
