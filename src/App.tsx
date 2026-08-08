import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Collection from './pages/Collection';
import About from './pages/About';
import Contact from './pages/Contact';
import Cart from './pages/Cart';
import Checkout from './pages/Checkout';
import OrderConfirmation from './pages/OrderConfirmation';
import { AuthProvider } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { AnimatePresence } from 'motion/react';
import PageTransition from './components/PageTransition';
import { useLocation } from 'react-router-dom';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location}>
        <Route path="/" element={<PageTransition key={location.pathname}><Home /></PageTransition>} />
        <Route path="/collection" element={<PageTransition key={location.pathname}><Collection /></PageTransition>} />
        <Route path="/about" element={<PageTransition key={location.pathname}><About /></PageTransition>} />
        <Route path="/contact" element={<PageTransition key={location.pathname}><Contact /></PageTransition>} />
        <Route path="/cart" element={<PageTransition key={location.pathname}><Cart /></PageTransition>} />
        <Route path="/checkout" element={<PageTransition key={location.pathname}><Checkout /></PageTransition>} />
        <Route path="/order-confirmation" element={<PageTransition key={location.pathname}><OrderConfirmation /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <div className="min-h-screen bg-[#0a0202] text-red-50 font-sans selection:bg-red-600 selection:text-white flex flex-col overflow-x-hidden">
            <Navbar />
            <div className="flex-grow flex flex-col">
              <AnimatedRoutes />
            </div>
            <Footer />
          </div>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
}
