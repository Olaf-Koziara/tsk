import { useQuery } from '@tanstack/react-query';
import { api } from '@/config/api';
import type { Product } from '@/types';

export const useProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data } = await api.get<Product[]>('/products');
      return data;
    },
  });
};
