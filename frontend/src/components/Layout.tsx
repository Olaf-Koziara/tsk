import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { UtensilsCrossed } from 'lucide-react';

export const Layout: React.FC = () => {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900">
      <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm backdrop-blur-lg bg-opacity-80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="p-2 bg-blue-600 rounded-lg text-white transition-transform group-hover:scale-110">
                  <UtensilsCrossed size={24} />
                </div>
                <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
                  FoodOrder
                </span>
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              {isAdmin ? (
                <Link
                  to="/"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors rounded-full hover:bg-gray-100"
                >
                  Store View
                </Link>
              ) : (
                <Link
                  to="/admin/orders"
                  className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-blue-600 transition-colors rounded-full hover:bg-gray-100"
                >
                  Admin View
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <main className="py-8">
        <Outlet />
      </main>

      <footer className="bg-white border-t border-gray-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <p className="text-center text-gray-500 text-sm">
            © {new Date().getFullYear()} FoodOrder System. Built with React & Node.js.
          </p>
        </div>
      </footer>
    </div>
  );
};
