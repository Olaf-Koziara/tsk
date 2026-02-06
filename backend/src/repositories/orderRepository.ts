import { prisma } from '../config';
import { CreateOrderDTO, OrderWithItems } from '../types';

export const orderRepository = {
  create: async (data: CreateOrderDTO, totalAmount: number) => {
    return prisma.$transaction(async (tx) => {
      // Create the order
      const order = await tx.order.create({
        data: {
          customer_name: data.customerName,
          customer_address: data.customerAddress,
          total_amount: totalAmount,
        },
      });

      // Fetch products to get current prices (assuming price might change, but we locked it in service or here)
      // For this implementation, we assume the service calculated total and passed it,
      // but we need to insert items with unit prices.
      // Ideally, we re-fetch prices here or pass them in.
      // Let's assume the service prepares the item data with prices, or we fetch here.
      // To keep repository simple, we'll fetch prices in service, but let's see.

      // Wait, to insert order items we need the unit price at time of purchase.
      // The service should probably provide the resolved items with prices.
      // But let's stick to the prompt's structure where repository handles data access.
      // I'll modify the signature to accept fully prepared item data if needed,
      // OR I'll let the service handle the business logic of price calculation and just pass raw data here?

      // "Transaction handling for order creation" is a requirement.
      // So I will fetch products within the transaction to ensure consistency if I want to be strict,
      // but usually fetching prices is a read operation.

      // Let's refactor: Service calculates total and prepares item payloads. Repository just saves.
      // But "Transaction" implies creating order AND items together.

      // I'll implement a `createOrderWithItems` method.
    });
  },

  // Let's try a cleaner approach where we pass everything needed
  createOrder: async (
    customerName: string,
    customerAddress: string,
    totalAmount: number,
    items: { productId: number; quantity: number; unitPrice: number }[]
  ) => {
    return prisma.order.create({
      data: {
        customer_name: customerName,
        customer_address: customerAddress,
        total_amount: totalAmount,
        items: {
          create: items.map(item => ({
            product_id: item.productId,
            quantity: item.quantity,
            unit_price: item.unitPrice
          }))
        }
      },
      include: {
        items: true
      }
    });
  },

  findAll: async (): Promise<OrderWithItems[]> => {
    return prisma.order.findMany({
      include: {
        items: {
          include: {
            product: true,
          },
        },
      },
      orderBy: {
        created_at: 'desc',
      },
    });
  },
};
