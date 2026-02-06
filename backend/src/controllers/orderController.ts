import { Request, Response, NextFunction } from 'express';
import { orderService } from '../services/orderService';
import { createOrderSchema } from '../validators';

export const createOrder = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const data = createOrderSchema.parse(req.body);
    const order = await orderService.createOrder(data);
    res.status(201).json(order);
  } catch (error) {
    next(error);
  }
};
