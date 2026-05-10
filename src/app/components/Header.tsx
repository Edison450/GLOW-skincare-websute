import { ShoppingBag, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '@/app/context/CartContext';
import { CheckoutModal } from '@/app/components/CheckoutModal';

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const { state } = useCart();

  const totalQuantity = state.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-semibold text-gray-900">
                GLOW<span className="text-rose-400">.</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-700 hover:text-rose-400 transition-colors">
                Home
              </Link>
              <Link to="/products" className="text-gray-700 hover:text-rose-400 transition-colors">
                Products
              </Link>
              <Link to="/learn-more" className="text-gray-700 hover:text-rose-400 transition-colors">
                About
              </Link>
            </nav>

            {/* Cart Icon */}
            <div className="hidden md:flex items-center space-x-4">
              <button
                onClick={() => setIsCheckoutOpen(true)}
                className="relative p-2 text-gray-700 hover:text-rose-400 transition-colors"
              >
                <ShoppingBag className="w-6 h-6" />
                {totalQuantity > 0 && (
                  <span className="absolute top-0 right-0 w-4 h-4 bg-rose-400 rounded-full text-xs text-white flex items-center justify-center">
                    {totalQuantity}
                  </span>
                )}
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 text-gray-700"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-gray-100">
              <nav className="flex flex-col space-y-4">
                <Link
                  to="/"
                  className="text-gray-700 hover:text-rose-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Home
                </Link>
                <Link
                  to="/products"
                  className="text-gray-700 hover:text-rose-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Products
                </Link>
                <Link
                  to="/learn-more"
                  className="text-gray-700 hover:text-rose-400 transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  About
                </Link>
                <button
                  onClick={() => {
                    setIsCheckoutOpen(true);
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 text-gray-700 hover:text-rose-400 transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Cart ({totalQuantity})
                </button>
              </nav>
            </div>
          )}
        </div>
      </header>

      <CheckoutModal isOpen={isCheckoutOpen} onClose={() => setIsCheckoutOpen(false)} />
    </>
  );
}
