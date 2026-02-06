import { orderRepository } from '../repositories/orderRepository';
import { productRepository } from '../repositories/productRepository';
import { CreateOrderDTO } from '../types';
import { Decimal } from '@prisma/client/runtime/library';

export const orderService = {
  createOrder: async (data: CreateOrderDTO) => {
    // 1. Validate products and calculate total
    let totalAmount = 0;
    const orderItems = [];

    for (const item of data.items) {
      const product = await productRepository.findById(item.productId);
      if (!product) {
        throw new Error(`Product with ID ${item.productId} not found`);
      }

      const price = Number(product.price);
      totalAmount += price * item.quantity;

      orderItems.push({
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: price
      });
    }

    // 2. Create order via repository
    return orderRepository.createOrder(
      data.customerName,
      data.customerAddress,
      totalAmount,
      orderItems
    );
  },

  getAllOrders: async () => {
    return orderRepository.findAll();
  },
};
