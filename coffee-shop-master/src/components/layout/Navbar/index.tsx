import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  UserIcon,
  ListBulletIcon,
  ShoppingCartIcon,
} from '@heroicons/react/24/outline';
import { useShoppingCart } from '@/hooks/useShoppingCart';
import { APP_NAME } from '@/constants/constants';
import { useModal } from '@/hooks/useModal';
import MenuDrawer from './MenuDrawer';
import NavButton from './NavButton';
import { useAuth } from '@/hooks/useAuth';

export default function Navbar() {
  const { user } = useAuth();
  const { itemCount } = useShoppingCart();
  const { showCartModal } = useModal();
  const [showDrawer, setShowDrawer] = useState(false);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 bg-black border-b border-gray-800 z-10">
        <div className="max-w-screen-lg flex items-center justify-between mx-auto px-4 py-3">
          
          {/* Mobile Menu Button */}
          <div className="block sm:hidden">
            <NavButton onClick={() => setShowDrawer(true)} Icon={UserIcon} />
          </div>

          {/* Logo */}
          <div className="flex items-center space-x-3">
            <Link
              to="/"
              className="flex items-center space-x-3 text-white hover:opacity-80"
            >
              <img
                src="/images/STONE.PNG"
                alt="Logo"
                className="h-12 w-12 object-contain"
              />
              <span className="text-lg font-semibold whitespace-nowrap">
                {APP_NAME}
              </span>
            </Link>

            <Link
              to="/orders"
              className="hidden sm:block text-gray-300 hover:text-white font-medium"
            >
              الطلبات
            </Link>
          </div>

          {/* Right Side */}
          <div className="flex items-center space-x-4">
            <Link
              to={user?.name ? '/profile' : '/login'}
              className="hidden sm:block text-gray-300 hover:text-white font-medium"
            >
              {user?.name || 'تسجيل الدخول'}
            </Link>

            <button
              onClick={showCartModal}
              className="relative rounded-full p-2 text-white hover:bg-gray-800"
            >
              <ShoppingCartIcon className="w-6 h-6" />
              {!!itemCount && (
                <div className="absolute -top-1 -right-1 w-4 h-4 text-xs font-bold text-black bg-white rounded-full flex items-center justify-center">
                  {itemCount}
                </div>
              )}
            </button>
          </div>
        </div>
      </nav>

      <MenuDrawer show={showDrawer} onClose={() => setShowDrawer(false)} />
    </>
  );
}
