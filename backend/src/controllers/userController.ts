import { Request, Response } from 'express';

export const getProfile = (req: Request, res: Response) => {
  return res.json({
    id: 1,
    username: 'admin',
    email: 'admin123@gmail.com',
  });
};
