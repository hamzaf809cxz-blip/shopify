import React from 'react';
import { Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';

export default function Footer() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0, 0, 1]);

  return (
    <footer ref={containerRef} className="bg-[#050101] text-red-200/70 pt-24 pb-8 mt-auto overflow-hidden relative border-t border-red-950/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="font-serif text-2xl font-bold text-white tracking-tighter block mb-6">AURAZ</Link>
            <p className="text-sm mb-6 max-w-xs">Premium clothing pieces designed for the modern minimalist.</p>
            <div className="flex space-x-4">
              <a href="#" className="text-red-400/60 hover:text-white transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-red-400/60 hover:text-white transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-red-400/60 hover:text-white transition-colors"><Facebook size={20} /></a>
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/collection" className="hover:text-white transition-colors">All Products</Link></li>
              <li><Link to="/collection" className="hover:text-white transition-colors">New Arrivals</Link></li>
              <li><Link to="/collection" className="hover:text-white transition-colors">Accessories</Link></li>
              <li><Link to="/collection" className="hover:text-white transition-colors">Gift Cards</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/contact" className="hover:text-white transition-colors">FAQ</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Shipping & Returns</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Warranty</Link></li>
              <li><Link to="/contact" className="hover:text-white transition-colors">Contact Us</Link></li>
            </ul>
          </div>
          
          <div className="col-span-2 md:col-span-1">
            <h4 className="text-white font-bold mb-4">Newsletter</h4>
            <p className="text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="bg-[#1a0505] border border-red-900/40 text-white px-4 py-2 rounded-l-md w-full focus:outline-none focus:border-red-600 focus:ring-1 focus:ring-red-600 transition-all"
              />
              <button type="submit" className="bg-red-600 text-white px-4 py-2 rounded-r-md font-medium hover:bg-red-500 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <motion.div
          style={{ y, opacity }}
          className="flex justify-center items-center py-12 pointer-events-none select-none"
        >
          <h2 className="text-[15vw] md:text-[12vw] font-serif font-bold text-white/[0.03] leading-none tracking-tighter whitespace-nowrap">
            AURAZ
          </h2>
        </motion.div>

        <div className="border-t border-red-950/50 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
          <p>&copy; {new Date().getFullYear()} Auraz. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
