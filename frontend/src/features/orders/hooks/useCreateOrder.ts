import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/config/api';
import type { CreateOrderDTO, Order } from '@/types';

export const useCreateOrder = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateOrderDTO) => {
      const response = await api.post<Order>('/orders', data);
      return response.data;
    },
    onSuccess: () => {
      // Invalidate admin orders if we were viewing them (unlikely for customer flow but good practice)
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
    },
  });
};
