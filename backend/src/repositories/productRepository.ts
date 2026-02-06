import { prisma } from '../config';
import { Product } from '@prisma/client';

export const productRepository = {
  findAll: async (): Promise<Product[]> => {
    return prisma.product.findMany();
  },

  findById: async (id: number): Promise<Product | null> => {
    return prisma.product.findUnique({
      where: { id },
    });
  },
};
