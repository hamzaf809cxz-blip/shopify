import React from 'react';
import { motion } from 'motion/react';
import { useLocation, Link, Navigate } from 'react-router-dom';
import { CheckCircle2, ArrowRight } from 'lucide-react';

export default function OrderConfirmation() {
  const location = useLocation();
  const state = location.state as { orderId: string, email: string } | null;

  if (!state) {
    return <Navigate to="/" replace />;
  }

  return (
    <main className="pt-32 pb-24 min-h-screen flex items-center justify-center">
      <div className="max-w-xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#1a0505] p-8 sm:p-12 rounded-[2.5rem] border border-red-900/40 text-center relative overflow-hidden"
        >
          {/* Background glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-64 bg-red-600/20 blur-[80px] rounded-full pointer-events-none"></div>
          
          <motion.div 
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6 relative z-10"
          >
            <CheckCircle2 size={40} className="text-green-500" />
          </motion.div>
          
          <h1 className="text-3xl sm:text-4xl font-serif font-bold mb-4 text-white relative z-10">
            Order Confirmed
          </h1>
          
          <p className="text-red-200/70 mb-8 relative z-10">
            Thank you for your purchase. We've received your order and will begin processing it shortly. A confirmation email has been sent to <span className="text-white font-medium">{state.email}</span>.
          </p>
          
          <div className="bg-black/50 rounded-2xl p-6 mb-8 border border-red-900/20 relative z-10">
            <p className="text-sm text-red-200/50 mb-1">Order Number</p>
            <p className="text-xl font-mono font-medium tracking-wider text-white">{state.orderId}</p>
          </div>
          
          <Link 
            to="/collection"
            className="inline-flex items-center justify-center gap-2 bg-red-600 text-white px-8 py-4 rounded-full font-bold hover:bg-red-500 transition-colors shadow-[0_0_20px_rgba(220,38,38,0.3)] relative z-10"
          >
            Continue Shopping
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </main>
  );
}
