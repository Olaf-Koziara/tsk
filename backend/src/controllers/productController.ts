import { Request, Response, NextFunction } from 'express';
import { productService } from '../services/productService';

export const getProducts = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const products = await productService.getAllProducts();
    res.json(products);
  } catch (error) {
    next(error);
  }
};
