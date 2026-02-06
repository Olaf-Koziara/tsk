import { Request, Response, NextFunction } from 'express';
import { orderService } from '../services/orderService';

export const getOrders = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const orders = await orderService.getAllOrders();
    res.json(orders);
  } catch (error) {
    next(error);
  }
};
