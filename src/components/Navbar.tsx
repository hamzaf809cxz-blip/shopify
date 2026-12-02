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

  const [scrolled, setScrolled] = useState(false);
  const [prevScrollPos, setPrevScrollPos] = useState(0);
  const [visible, setVisible] = useState(true);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  React.useEffect(() => {
    const handleScroll = () => {
      const currentScrollPos = window.scrollY;

      // Update background opacity
      setScrolled(currentScrollPos > 50);

      // Hide on scroll down, show on scroll up
      if (currentScrollPos > prevScrollPos && currentScrollPos > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setPrevScrollPos(currentScrollPos);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [prevScrollPos]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Collection', path: '/collection' },
    { name: 'Our Story', path: '/about' },
    { name: 'Contact', path: '/contact' }
  ];

  const menuVariants = {
    closed: { opacity: 0, x: '100%' },
    open: { opacity: 1, x: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } }
  };

  const linkVariants = {
    closed: { opacity: 0, y: 20 },
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: 0.1 + (i * 0.1), duration: 0.4, ease: [0.22, 1, 0.36, 1] }
    })
  };

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: visible ? 0 : -100 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed w-full z-50 transition-colors duration-300 ${scrolled ? 'bg-[#0a0202]/85 backdrop-blur-xl border-b border-white/[0.05]' : 'bg-transparent border-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tighter text-white">AURAZ</Link>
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

      {/* Mobile Menu Overlay */}
      <motion.div
        variants={menuVariants}
        initial="closed"
        animate={isMenuOpen ? "open" : "closed"}
        className="fixed inset-0 bg-[#0a0202]/95 backdrop-blur-2xl z-40 md:hidden flex flex-col justify-center items-center pointer-events-none data-[open=true]:pointer-events-auto"
        data-open={isMenuOpen}
        style={{ height: '100vh' }}
      >
        <div className="flex flex-col items-center justify-center space-y-8 w-full max-w-sm px-6">
          {navLinks.map((link, i) => (
            <motion.div custom={i} variants={linkVariants} key={link.name} className="overflow-hidden">
              <Link 
                to={link.path} 
                onClick={toggleMenu}
                className={`block text-4xl font-serif font-bold tracking-tight ${location.pathname === link.path ? 'text-white' : 'text-zinc-600 hover:text-white transition-colors'}`}
              >
                {link.name}
              </Link>
            </motion.div>
          ))}

          <motion.div custom={4} variants={linkVariants} className="w-full pt-8 border-t border-white/10 flex flex-col gap-4">
            <Link to="/collection" onClick={toggleMenu} className="flex justify-center items-center w-full bg-white text-black px-6 py-4 rounded-full text-lg font-bold">
              Shop Collection
            </Link>
            
            {user ? (
              <button 
                onClick={() => { logOut(); toggleMenu(); }}
                className="flex items-center justify-center gap-2 w-full bg-transparent text-white px-6 py-4 rounded-full text-lg font-bold border border-white/20 hover:bg-white/5 transition-colors"
              >
                <LogOut size={20} />
                Logout
              </button>
            ) : (
              <button 
                onClick={() => { signInWithGoogle(); toggleMenu(); }}
                className="flex items-center justify-center gap-2 w-full bg-transparent text-white px-6 py-4 rounded-full text-lg font-bold border border-white/20 hover:bg-white/5 transition-colors"
              >
                <LogIn size={20} />
                Login
              </button>
            )}
          </motion.div>
        </div>
      </motion.div>
    </motion.nav>
  );
}
