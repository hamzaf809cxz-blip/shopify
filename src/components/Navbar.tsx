import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Menu, X, LogIn, LogOut, ShoppingCart } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useCart } from '../contexts/CartContext';
import { signInWithGoogle, logOut } from '../firebase';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { user } = useAuth();
  const { cartCount } = useCart();

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'Our Story', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed w-full z-50 bg-[#0a0202]/80 backdrop-blur-md border-b border-red-900/40"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tighter text-white">
              {typeof window !== 'undefined' && window.SHOPIFY_DATA?.storeName ? window.SHOPIFY_DATA.storeName : "AURAZ"}
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map(link => (
              <Link 
                key={link.name} 
                to={link.path} 
                className={`text-sm font-medium transition-colors ${location.pathname === link.path ? 'text-white' : 'text-red-200/70 hover:text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            
            <Link to="/cart" className="relative text-red-200/70 hover:text-white transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            <Link to="/collection" className="bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]">
              Shop Now
            </Link>
            
            {user ? (
              <button 
                onClick={logOut}
                className="flex items-center gap-2 text-sm font-medium text-red-200/70 hover:text-white transition-colors"
              >
                <LogOut size={16} />
                Logout
              </button>
            ) : (
              <button 
                onClick={signInWithGoogle}
                className="flex items-center gap-2 text-sm font-medium text-red-200/70 hover:text-white transition-colors"
              >
                <LogIn size={16} />
                Login
              </button>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative text-red-200/70 hover:text-white transition-colors">
              <ShoppingCart size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={toggleMenu} className="text-red-50 p-2">
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="md:hidden bg-[#0a0202] border-b border-red-900/40 absolute w-full overflow-hidden"
        >
          <div className="px-4 pt-2 pb-6 space-y-4 shadow-2xl">
            {navLinks.map(link => (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={toggleMenu}
                className={`block px-3 py-2 text-base font-medium ${location.pathname === link.path ? 'text-white' : 'text-red-200/70 hover:text-white'}`}
              >
                {link.name}
              </Link>
            ))}
            <Link to="/collection" onClick={toggleMenu} className="block w-full text-center mt-4 bg-red-600 text-white px-6 py-3 rounded-full text-base font-medium">
              Shop Now
            </Link>
            
            {user ? (
              <button 
                onClick={() => { logOut(); toggleMenu(); }}
                className="flex items-center justify-center gap-2 w-full mt-2 bg-zinc-900 text-white px-6 py-3 rounded-full text-base font-medium border border-red-900/40"
              >
                <LogOut size={18} />
                Logout
              </button>
            ) : (
              <button 
                onClick={() => { signInWithGoogle(); toggleMenu(); }}
                className="flex items-center justify-center gap-2 w-full mt-2 bg-zinc-900 text-white px-6 py-3 rounded-full text-base font-medium border border-red-900/40"
              >
                <LogIn size={18} />
                Login
              </button>
            )}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
}
