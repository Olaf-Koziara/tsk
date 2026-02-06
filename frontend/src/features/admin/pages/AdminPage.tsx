import React from 'react';
import { OrdersTable } from '../components/OrdersTable';
import { LayoutDashboard } from 'lucide-react';

export const AdminPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center gap-3 mb-8">
        <div className="p-3 bg-blue-600 rounded-lg text-white shadow-lg shadow-blue-600/20">
          <LayoutDashboard size={24} />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-gray-900 tracking-tight">Admin Dashboard</h1>
          <p className="text-gray-500 mt-1">Manage and view customer orders</p>
        </div>
      </div>
      <OrdersTable />
    </div>
  );
};
