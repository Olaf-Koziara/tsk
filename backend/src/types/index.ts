import { Product, Order, OrderItem } from '@prisma/client';

export interface CreateOrderDTO {
  customerName: string;
  customerAddress: string;
  items: {
    productId: number;
    quantity: number;
  }[];
}

export interface OrderWithItems extends Order {
  items: (OrderItem & { product: Product })[];
}

export type { Product, Order, OrderItem };
