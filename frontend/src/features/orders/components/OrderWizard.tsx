import React from 'react';
import { useOrder } from '../context/OrderContext';
import { OrderStep1 } from './OrderStep1';
import { OrderStep2 } from './OrderStep2';

export const OrderWizard: React.FC = () => {
  const { step } = useOrder();

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 min-h-[600px]">
      <div className="mb-8 flex items-center justify-center">
        <div className="flex items-center">
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors
            ${step >= 1 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}
          `}>
            1
          </div>
          <div className={`w-16 h-1 mx-2 rounded transition-colors ${step >= 2 ? 'bg-blue-600' : 'bg-gray-200'}`} />
          <div className={`
            w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg transition-colors
            ${step >= 2 ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'}
          `}>
            2
          </div>
        </div>
      </div>

      <div className="mt-6">
        {step === 1 && <OrderStep1 />}
        {step === 2 && <OrderStep2 />}
      </div>
    </div>
  );
};
