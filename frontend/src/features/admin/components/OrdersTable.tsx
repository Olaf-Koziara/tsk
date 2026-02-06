import React, { useState } from 'react';
import { useAdminOrders } from '../hooks/useAdminOrders';
import { Loader2, ChevronDown, ChevronUp, Package, Calendar, User, MapPin } from 'lucide-react';
import clsx from 'clsx';

export const OrdersTable: React.FC = () => {
  const { data: orders, isLoading, isError } = useAdminOrders();
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [sortConfig, setSortConfig] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);

  const toggleRow = (id: number) => {
    setExpandedRow(expandedRow === id ? null : id);
  };

  const handleSort = (key: string) => {
    let direction: 'asc' | 'desc' = 'asc';
    if (sortConfig && sortConfig.key === key && sortConfig.direction === 'asc') {
      direction = 'desc';
    }
    setSortConfig({ key, direction });
  };

  const sortedOrders = React.useMemo(() => {
    if (!orders) return [];
    if (!sortConfig) return orders;

    return [...orders].sort((a, b) => {
      // @ts-ignore - dynamic sorting
      const aValue = a[sortConfig.key];
      // @ts-ignore
      const bValue = b[sortConfig.key];

      if (aValue < bValue) return sortConfig.direction === 'asc' ? -1 : 1;
      if (aValue > bValue) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  }, [orders, sortConfig]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="animate-spin text-blue-600" size={48} />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-20 text-red-500">
        Failed to load orders. Check your admin token.
      </div>
    );
  }

  if (!orders || orders.length === 0) {
    return (
      <div className="text-center py-20 bg-white rounded-lg shadow border border-gray-100">
        <Package className="mx-auto text-gray-300 mb-4" size={48} />
        <p className="text-gray-500">No orders found.</p>
      </div>
    );
  }

  return (
    <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-200">
              <th className="p-4 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('id')}>
                Order ID
              </th>
              <th className="p-4 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('customer_name')}>
                Customer
              </th>
              <th className="p-4 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors" onClick={() => handleSort('created_at')}>
                Date
              </th>
              <th className="p-4 font-semibold text-gray-600 cursor-pointer hover:bg-gray-100 transition-colors text-right" onClick={() => handleSort('total_amount')}>
                Total
              </th>
              <th className="p-4 font-semibold text-gray-600 w-10"></th>
            </tr>
          </thead>
          <tbody>
            {sortedOrders.map((order) => (
              <React.Fragment key={order.id}>
                <tr
                  className={clsx(
                    "border-b border-gray-100 transition-colors cursor-pointer",
                    expandedRow === order.id ? "bg-blue-50" : "hover:bg-gray-50"
                  )}
                  onClick={() => toggleRow(order.id)}
                >
                  <td className="p-4 font-medium text-gray-900">#{order.id}</td>
                  <td className="p-4 text-gray-700">
                    <div className="flex items-center gap-2">
                      <User size={16} className="text-gray-400" />
                      {order.customer_name}
                    </div>
                  </td>
                  <td className="p-4 text-gray-600">
                    <div className="flex items-center gap-2">
                      <Calendar size={16} className="text-gray-400" />
                      {new Date(order.created_at).toLocaleDateString()}
                    </div>
                  </td>
                  <td className="p-4 text-right font-bold text-gray-900">
                    ${Number(order.total_amount).toFixed(2)}
                  </td>
                  <td className="p-4 text-gray-400">
                    {expandedRow === order.id ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
                  </td>
                </tr>
                {expandedRow === order.id && (
                  <tr className="bg-gray-50">
                    <td colSpan={5} className="p-6 border-b border-gray-100">
                      <div className="mb-4 text-sm text-gray-600 flex items-start gap-2">
                        <MapPin size={16} className="mt-0.5 text-gray-400" />
                        <span className="font-medium">Delivery Address:</span> {order.customer_address}
                      </div>

                      <h4 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
                        <Package size={16} className="text-blue-500" />
                        Order Items
                      </h4>
                      <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                              <th className="p-3 text-left font-medium text-gray-500">Product</th>
                              <th className="p-3 text-right font-medium text-gray-500">Qty</th>
                              <th className="p-3 text-right font-medium text-gray-500">Unit Price</th>
                              <th className="p-3 text-right font-medium text-gray-500">Total</th>
                            </tr>
                          </thead>
                          <tbody>
                            {order.items?.map((item) => (
                              <tr key={item.id} className="border-b border-gray-100 last:border-0">
                                <td className="p-3 text-gray-800 font-medium">
                                  {item.product?.name || `Product #${item.product_id}`}
                                </td>
                                <td className="p-3 text-right text-gray-600">{item.quantity}</td>
                                <td className="p-3 text-right text-gray-600">${Number(item.unit_price).toFixed(2)}</td>
                                <td className="p-3 text-right font-semibold text-gray-800">
                                  ${(Number(item.unit_price) * item.quantity).toFixed(2)}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};
