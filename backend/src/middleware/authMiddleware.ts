import { Request, Response, NextFunction } from 'express';
import { config } from '../config';

export const adminAuth = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers['x-admin-token'];

  if (!token || token !== config.adminToken) {
    return res.status(401).json({ error: 'Unauthorized: Invalid or missing admin token' });
  }

  next();
};
