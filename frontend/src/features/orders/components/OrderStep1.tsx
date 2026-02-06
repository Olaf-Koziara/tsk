import React from 'react';
import { useOrder } from '../context/OrderContext';
import { ProductList } from '@/features/products/components/ProductList';
import { ShoppingCart, ArrowRight } from 'lucide-react';

export const OrderStep1: React.FC = () => {
  const { cart, totalAmount, setStep } = useOrder();

  const handleNext = () => {
    if (cart.length > 0) {
      setStep(2);
    }
  };

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col min-h-[600px]">
      <div className="flex-grow">
        <h2 className="text-2xl font-bold mb-6 text-gray-800">Select Products</h2>
        <ProductList />
      </div>

      {/* Sticky footer for cart summary */}
      <div className="sticky bottom-0 mt-8 bg-white border-t border-gray-200 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] -mx-6 -mb-6 p-6">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 p-3 rounded-full text-blue-600">
              <ShoppingCart size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500">Total ({totalItems} items)</p>
              <p className="text-2xl font-bold text-gray-900">${totalAmount.toFixed(2)}</p>
            </div>
          </div>

          <button
            onClick={handleNext}
            disabled={cart.length === 0}
            className={`
              flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-lg transition-all
              ${cart.length > 0
                ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl translate-y-0'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }
            `}
          >
            Next Step
            <ArrowRight size={20} />
          </button>
        </div>
      </div>
    </div>
  );
};
