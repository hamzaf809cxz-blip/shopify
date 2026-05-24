import React, { useState } from 'react';
import { motion } from 'motion/react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';
import { db } from '../firebase';
import { handleFirestoreError, OperationType } from '../utils/firestoreErrors';
import { CreditCard, Lock, CheckCircle2 } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    email: user?.email || '',
    firstName: '',
    lastName: '',
    address: '',
    city: '',
    zipCode: '',
    cardNumber: '',
    expiry: '',
    cvc: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;
    
    setIsProcessing(true);
    
    try {
      // Create a unique order ID
      const orderId = `ORD-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
      
      // Save order to Firestore
      const orderRef = doc(db, 'orders', orderId);
      await setDoc(orderRef, {
        orderId,
        userId: user?.uid || 'guest',
        customerInfo: {
          email: formData.email,
          firstName: formData.firstName,
          lastName: formData.lastName,
          address: formData.address,
          city: formData.city,
          zipCode: formData.zipCode
        },
        items: cart,
        totalAmount: cartTotal,
        status: 'processing',
        createdAt: serverTimestamp()
      });

      // Clear cart and redirect
      clearCart();
      navigate('/order-confirmation', { state: { orderId, email: formData.email } });
      
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="pt-32 pb-24 min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-serif mb-4">Your cart is empty</h1>
          <button onClick={() => navigate('/collection')} className="text-red-500 hover:text-red-400">Return to shop</button>
        </div>
      </main>
    );
  }

  return (
    <main className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Checkout Form */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-3xl font-serif font-bold mb-8 text-white">Checkout</h1>
            
            <form onSubmit={handleCheckout} className="space-y-8">
              {/* Contact Info */}
              <section>
                <h2 className="text-xl font-medium mb-4 flex items-center gap-2">
                  <span className="bg-red-900/40 w-8 h-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Contact Information
                </h2>
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm text-red-200/70 mb-1">Email Address</label>
                    <input 
                      required
                      type="email" 
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors"
                    />
                  </div>
                </div>
              </section>

              {/* Shipping Address */}
              <section>
                <h2 className="text-xl font-medium mb-4 flex items-center gap-2">
                  <span className="bg-red-900/40 w-8 h-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Shipping Address
                </h2>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-red-200/70 mb-1">First Name</label>
                    <input required type="text" name="firstName" value={formData.firstName} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm text-red-200/70 mb-1">Last Name</label>
                    <input required type="text" name="lastName" value={formData.lastName} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-sm text-red-200/70 mb-1">Address</label>
                    <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm text-red-200/70 mb-1">City</label>
                    <input required type="text" name="city" value={formData.city} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm text-red-200/70 mb-1">ZIP Code</label>
                    <input required type="text" name="zipCode" value={formData.zipCode} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
                  </div>
                </div>
              </section>

              {/* Payment Method */}
              <section>
                <h2 className="text-xl font-medium mb-4 flex items-center gap-2">
                  <span className="bg-red-900/40 w-8 h-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Payment Method
                </h2>
                <div className="bg-[#1a0505] p-6 rounded-2xl border border-red-900/40 space-y-4">
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2 text-red-200">
                      <CreditCard size={20} />
                      <span className="font-medium">Credit Card</span>
                    </div>
                    <div className="flex gap-2">
                      <div className="w-8 h-5 bg-white/10 rounded"></div>
                      <div className="w-8 h-5 bg-white/10 rounded"></div>
                    </div>
                  </div>
                  
                  <div className="col-span-2">
                    <label className="block text-sm text-red-200/70 mb-1">Card Number</label>
                    <input required type="text" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors font-mono" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-red-200/70 mb-1">Expiry Date</label>
                      <input required type="text" name="expiry" placeholder="MM/YY" value={formData.expiry} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors font-mono" />
                    </div>
                    <div>
                      <label className="block text-sm text-red-200/70 mb-1">CVC</label>
                      <input required type="text" name="cvc" placeholder="123" value={formData.cvc} onChange={handleChange} className="w-full bg-black border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors font-mono" />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-red-200/50 mt-4 flex items-center gap-1">
                  <Lock size={12} /> Payments are secure and encrypted. (Mock checkout for demo)
                </p>
              </section>

              <button 
                type="submit" 
                disabled={isProcessing}
                className="w-full bg-red-600 text-white px-6 py-4 rounded-full font-bold text-lg hover:bg-red-500 transition-colors shadow-[0_0_20px_rgba(220,38,38,0.3)] disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isProcessing ? 'Processing...' : `Pay $${cartTotal.toFixed(2)}`}
              </button>
            </form>
          </motion.div>

          {/* Order Summary Sidebar */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:pl-12 lg:border-l border-red-900/40"
          >
            <div className="sticky top-32">
              <h2 className="text-2xl font-bold mb-6 text-white">Order Summary</h2>
              
              <div className="space-y-4 mb-8 max-h-[40vh] overflow-y-auto pr-2 custom-scrollbar">
                {cart.map(item => (
                  <div key={item.cartItemId || item.id} className="flex gap-4 items-center">
                    <div className="w-16 h-16 rounded-lg bg-black overflow-hidden relative border border-red-900/40 flex-shrink-0">
                      <img src={item.img} alt={item.name} className="w-full h-full object-cover mix-blend-lighten" />
                      <span className="absolute -top-2 -right-2 bg-red-900 text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center z-10">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-grow">
                      <h4 className="font-medium text-sm">{item.name}</h4>
                      <p className="text-xs text-red-200/70 mt-0.5">Size: {item.size}</p>
                    </div>
                    <div className="font-medium text-sm">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-3 text-sm text-red-200/70 border-t border-red-900/40 pt-6">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="text-white">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Shipping</span>
                  <span className="text-white">Free</span>
                </div>
                <div className="flex justify-between items-center border-t border-red-900/40 mt-4 pt-4">
                  <span className="text-base font-medium text-white">Total</span>
                  <span className="text-2xl font-bold text-white">${cartTotal.toFixed(2)}</span>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </main>
  );
}
