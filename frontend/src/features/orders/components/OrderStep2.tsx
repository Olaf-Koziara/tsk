import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useOrder } from '../context/OrderContext';
import { useCreateOrder } from '../hooks/useCreateOrder';
import { ArrowLeft, Loader2, CheckCircle } from 'lucide-react';
import clsx from 'clsx';

const schema = z.object({
  customerName: z.string().min(2, 'Name must be at least 2 characters'),
  customerAddress: z.string().min(5, 'Address must be at least 5 characters'),
});

type FormData = z.infer<typeof schema>;

export const OrderStep2: React.FC = () => {
  const { cart, totalAmount, setStep, customerDetails, setCustomerDetails, clearOrder } = useOrder();
  const { mutate, isPending, isSuccess, data: createdOrder } = useCreateOrder();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: customerDetails || {
      customerName: '',
      customerAddress: '',
    },
  });

  const onSubmit = (data: FormData) => {
    setCustomerDetails(data);

    const orderPayload = {
      customerName: data.customerName,
      customerAddress: data.customerAddress,
      items: cart.map((item) => ({
        productId: item.product.id,
        quantity: item.quantity,
      })),
    };

    mutate(orderPayload, {
      onSuccess: () => {
        // We handle UI transition via isSuccess state
        // clearOrder will be called when user dismisses success message or navigates away
      },
    });
  };

  if (isSuccess && createdOrder) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="bg-green-100 p-4 rounded-full text-green-600 mb-6">
          <CheckCircle size={48} />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Order Placed!</h2>
        <p className="text-gray-600 mb-8">
          Thank you, {createdOrder.customer_name}. Your order #{createdOrder.id} has been received.
        </p>
        <button
          onClick={clearOrder}
          className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-8 rounded-full transition-colors"
        >
          Start New Order
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto">
      <button
        onClick={() => setStep(1)}
        className="flex items-center text-gray-500 hover:text-gray-700 mb-6 transition-colors"
      >
        <ArrowLeft size={20} className="mr-1" />
        Back to Products
      </button>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden mb-8">
        <div className="p-6 bg-gray-50 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-800">Order Summary</h3>
        </div>
        <div className="p-6">
          <ul className="space-y-4 mb-4">
            {cart.map((item) => (
              <li key={item.product.id} className="flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gray-100 rounded-md overflow-hidden">
                    {item.product.image_url && (
                      <img src={item.product.image_url} alt="" className="w-full h-full object-cover" />
                    )}
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">{item.product.name}</p>
                    <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                  </div>
                </div>
                <p className="font-medium text-gray-900">
                  ${(Number(item.product.price) * item.quantity).toFixed(2)}
                </p>
              </li>
            ))}
          </ul>
          <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
            <p className="font-semibold text-gray-600">Total</p>
            <p className="text-2xl font-bold text-blue-600">${totalAmount.toFixed(2)}</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="customerName" className="block text-sm font-medium text-gray-700 mb-1">
            Full Name
          </label>
          <input
            id="customerName"
            type="text"
            {...register('customerName')}
            className={clsx(
              "w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none",
              errors.customerName ? "border-red-300 bg-red-50" : "border-gray-300"
            )}
            placeholder="John Doe"
          />
          {errors.customerName && (
            <p className="mt-1 text-sm text-red-600">{errors.customerName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="customerAddress" className="block text-sm font-medium text-gray-700 mb-1">
            Delivery Address
          </label>
          <textarea
            id="customerAddress"
            {...register('customerAddress')}
            rows={3}
            className={clsx(
              "w-full px-4 py-2 rounded-lg border focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none resize-none",
              errors.customerAddress ? "border-red-300 bg-red-50" : "border-gray-300"
            )}
            placeholder="123 Main St, City, Country"
          />
          {errors.customerAddress && (
            <p className="mt-1 text-sm text-red-600">{errors.customerAddress.message}</p>
          )}
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg shadow-md transition-all flex items-center justify-center gap-2"
        >
          {isPending ? (
            <>
              <Loader2 className="animate-spin" size={20} />
              Processing Order...
            </>
          ) : (
            'Complete Order'
          )}
        </button>
      </form>
    </div>
  );
};
