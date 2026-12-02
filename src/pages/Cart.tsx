import React from 'react';
import { motion } from 'motion/react';
import { useCart } from '../contexts/CartContext';
import { Minus, Plus, Trash2, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Cart() {
  const { cart, updateQuantity, removeFromCart, cartTotal } = useCart();

  return (
    <main className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-baseline justify-between mb-12 border-b border-red-900/40 pb-6"
        >
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white tracking-tighter">Your Cart<span className="text-red-600">.</span></h1>
          <span className="text-red-200/70 text-lg">{cart.length} {cart.length === 1 ? 'Item' : 'Items'}</span>
        </motion.div>

        {cart.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-32 bg-black/50 backdrop-blur-xl rounded-[2.5rem] border border-red-900/40 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-b from-red-900/10 to-transparent pointer-events-none" />
            <h2 className="text-3xl font-serif font-bold text-white mb-4 relative z-10">It's a bit empty here</h2>
            <p className="text-red-200/50 mb-10 max-w-md mx-auto relative z-10">Discover our latest collection of premium, minimalist apparel to elevate your wardrobe.</p>
            <Link 
              to="/collection" 
              className="inline-flex items-center gap-2 bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-red-50 transition-colors shadow-[0_0_20px_rgba(255,255,255,0.1)] relative z-10"
            >
              Explore Collection
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-6">
              {cart.map((item) => (
                <motion.div 
                  key={item.cartItemId || item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex flex-col sm:flex-row gap-6 bg-[#1a0505] p-4 rounded-2xl border border-red-900/40"
                >
                  <div className="w-full sm:w-32 aspect-square rounded-xl overflow-hidden bg-black">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover mix-blend-lighten" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-xl font-bold text-white">{item.name}</h3>
                        <p className="text-red-200/70 text-sm mt-1">Size: {item.size}</p>
                        <p className="text-red-200/70 mt-1">${item.price.toFixed(2)}</p>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="text-red-900 hover:text-red-500 transition-colors p-2"
                      >
                        <Trash2 size={20} />
                      </button>
                    </div>
                    
                    <div className="flex items-center gap-4 mt-4 sm:mt-0">
                      <div className="flex items-center bg-black rounded-full border border-red-900/40">
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-2 text-red-200/70 hover:text-white transition-colors"
                        >
                          <Minus size={16} />
                        </button>
                        <span className="w-8 text-center font-medium">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-2 text-red-200/70 hover:text-white transition-colors"
                        >
                          <Plus size={16} />
                        </button>
                      </div>
                      <div className="font-bold text-lg">
                        ${(item.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="lg:col-span-1">
              <div className="bg-[#1a0505] p-8 rounded-3xl border border-red-900/40 sticky top-32">
                <h2 className="text-2xl font-bold mb-6 text-white">Order Summary</h2>
                
                <div className="space-y-4 mb-6 text-red-200/70">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Shipping</span>
                    <span className="text-white">Calculated at checkout</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Taxes</span>
                    <span className="text-white">Calculated at checkout</span>
                  </div>
                </div>
                
                <div className="border-t border-red-900/40 pt-6 mb-8">
                  <div className="flex justify-between items-center">
                    <span className="text-lg font-medium">Estimated Total</span>
                    <span className="text-3xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                  </div>
                </div>
                
                <Link 
                  to="/checkout"
                  className="w-full flex items-center justify-center gap-2 bg-red-600 text-white px-6 py-4 rounded-full font-bold text-lg hover:bg-red-500 transition-colors shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                >
                  Proceed to Checkout
                  <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
