import { productRepository } from '../repositories/productRepository';

export const productService = {
  getAllProducts: async () => {
    return productRepository.findAll();
  },
};
