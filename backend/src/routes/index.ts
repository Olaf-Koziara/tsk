import { Router } from 'express';
import { getProducts } from '../controllers/productController';
import { createOrder } from '../controllers/orderController';
import { getOrders } from '../controllers/adminController';
import { adminAuth } from '../middleware/authMiddleware';

const router = Router();

// Public Routes
router.get('/products', getProducts);
router.post('/orders', createOrder);

// Admin Routes
router.get('/admin/orders', adminAuth, getOrders);

export default router;
