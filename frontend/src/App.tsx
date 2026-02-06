import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout } from './components/Layout';
import { OrderProvider } from './features/orders/context/OrderContext';
import { OrderWizard } from './features/orders/components/OrderWizard';
import { AdminPage } from './features/admin/pages/AdminPage';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 1000 * 60 * 5, // 5 minutes
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <OrderProvider>
          <Routes>
            <Route path="/" element={<Layout />}>
              <Route index element={
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center mb-10">
                    <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">
                      Order Your <span className="text-blue-600">Favorite Food</span>
                    </h1>
                    <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                      Choose from our delicious selection and get it delivered to your doorstep in minutes.
                    </p>
                  </div>
                  <OrderWizard />
                </div>
              } />
              <Route path="admin/orders" element={<AdminPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </OrderProvider>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
