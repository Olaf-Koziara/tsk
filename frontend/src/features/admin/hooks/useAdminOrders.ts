import { useQuery } from '@tanstack/react-query';
import { adminApi } from '@/config/api';
import type { Order } from '@/types';

export const useAdminOrders = () => {
  return useQuery({
    queryKey: ['admin-orders'],
    queryFn: async () => {
      const { data } = await adminApi.get<Order[]>('/admin/orders');
      return data;
    },
  });
};
