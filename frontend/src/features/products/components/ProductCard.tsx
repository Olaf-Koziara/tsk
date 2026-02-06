import React from 'react';
import type { Product } from '@/types';
import { useOrder } from '@/features/orders/context/OrderContext';
import { Plus, Minus } from 'lucide-react';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { cart, addToCart, updateQuantity } = useOrder();
  const cartItem = cart.find((item) => item.product.id === product.id);
  const quantity = cartItem?.quantity || 0;

  const handleIncrement = () => {
    if (quantity === 0) {
      addToCart(product, 1);
    } else {
      updateQuantity(product.id, quantity + 1);
    }
  };

  const handleDecrement = () => {
    updateQuantity(product.id, quantity - 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col h-full border border-gray-100 transition-shadow hover:shadow-lg">
      <div className="h-48 overflow-hidden bg-gray-200 relative">
        {product.image_url ? (
          <img
            src={product.image_url}
            alt={product.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-400">
            No Image
          </div>
        )}
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">{product.name}</h3>
        <p className="text-xl font-bold text-blue-600 mb-4">${Number(product.price).toFixed(2)}</p>

        <div className="mt-auto">
          {quantity === 0 ? (
            <button
              onClick={handleIncrement}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-md transition-colors flex items-center justify-center gap-2"
            >
              <Plus size={18} />
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center justify-between bg-gray-50 rounded-md p-1 border border-gray-200">
              <button
                onClick={handleDecrement}
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-md text-gray-600 hover:bg-gray-100 transition-colors"
                aria-label="Decrease quantity"
              >
                <Minus size={18} />
              </button>
              <span className="text-lg font-semibold w-8 text-center">{quantity}</span>
              <button
                onClick={handleIncrement}
                className="w-10 h-10 flex items-center justify-center bg-white border border-gray-200 rounded-md text-blue-600 hover:bg-blue-50 transition-colors"
                aria-label="Increase quantity"
              >
                <Plus size={18} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
