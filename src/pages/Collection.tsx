import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCart } from '../contexts/CartContext';
import { X } from 'lucide-react';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }
};

export default function Collection() {
  const { addToCart } = useCart();
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [selectedSize, setSelectedSize] = useState<string>('M');

  const sizes = ['XS', 'S', 'M', 'L', 'XL'];

  useEffect(() => {
    if (selectedProduct) {
      setSelectedSize('M');
    }
  }, [selectedProduct]);

  const products = [
    { id: 'p1', name: "Oversized Graphic Tee", price: 45, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop", description: "A bold, vibrant graphic tee that stands out. Engineered with premium heavy-weight cotton for a perfect drape." },
    { id: 'p2', name: "Midnight Leather Jacket", price: 185, img: "https://images.unsplash.com/photo-1551028719-01c1eb34f6d4?q=80&w=800&auto=format&fit=crop", description: "Deep, dark, and mysterious. The Midnight finish is matte and provides a superior fit while maintaining its sleek, stealthy appearance." },
    { id: 'p3', name: "Essential Hoodie", price: 85, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop", description: "Inspired by streetwear culture, this hoodie offers premium comfort with an ergonomic design for everyday wear." },
    { id: 'p4', name: "Slate Grey Trench", price: 145, img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop", description: "Minimalist and industrial. The Slate Grey Trench is the perfect companion for the modern professional, blending seamlessly into any environment." },
    { id: 'p5', name: "Carbon Cargo Pants", price: 95, img: "https://images.unsplash.com/photo-1517433641491-6ceacb14e6d4?q=80&w=800&auto=format&fit=crop", description: "Ultra-durable and textured. The Carbon Cargo features specialized stitching that resists tears during your toughest urban adventures." },
    { id: 'p6', name: "Phantom Silk Dress", price: 125, img: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=800&auto=format&fit=crop", description: "A ghostly, ethereal white that defies expectations. Stays clean, stays flowing, and makes a statement wherever you wear it." }
  ];

  return (
    <main className="pt-32 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          animate="show"
          variants={staggerContainer}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between border-b border-red-900/40 pb-12 gap-8"
        >
          <div className="max-w-2xl">
            <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-serif font-bold mb-6 text-white tracking-tighter leading-none">
              The Collection<span className="text-red-600">.</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg md:text-xl text-red-200/60 font-light">
              Discover our full range of premium apparel. Designed for performance, tailored for life.
            </motion.p>
          </div>

          <motion.div variants={fadeUp} className="flex gap-4">
            <select className="bg-transparent border border-red-900/40 text-red-100 rounded-full px-6 py-3 appearance-none focus:outline-none focus:border-red-500 cursor-pointer">
              <option value="featured">Featured</option>
              <option value="newest">New Arrivals</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </motion.div>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sticky Sidebar Filters */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="w-full lg:w-64 flex-shrink-0"
          >
            <div className="lg:sticky lg:top-32 space-y-10">
              <div>
                <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Categories</h3>
                <ul className="space-y-3">
                  {['All', 'Outerwear', 'Tees', 'Bottoms', 'Accessories'].map((cat, i) => (
                    <li key={cat}>
                      <button className={`text-sm ${i === 0 ? 'text-red-500 font-medium' : 'text-red-200/50 hover:text-red-200'} transition-colors`}>
                        {cat}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-white font-bold mb-4 uppercase tracking-wider text-sm">Size</h3>
                <div className="flex flex-wrap gap-2">
                  {['XS', 'S', 'M', 'L', 'XL'].map((s) => (
                    <button key={s} className="w-10 h-10 rounded-full border border-red-900/40 flex items-center justify-center text-xs text-red-200/70 hover:border-red-500 hover:text-white transition-colors">
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Product Grid */}
          <motion.div
            initial="hidden"
            animate="show"
            variants={staggerContainer}
            className="flex-1 grid md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-16"
          >
            {products.map((product) => (
              <motion.div
                key={product.id}
              variants={fadeUp}
              whileHover={{ y: -10 }}
              className="group cursor-pointer"
              onClick={() => setSelectedProduct(product)}
            >
              <div className="aspect-[4/5] bg-[#1a0505] rounded-2xl overflow-hidden mb-6 relative border border-red-900/40">
                <img 
                  src={product.img} 
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80 group-hover:opacity-100 mix-blend-lighten"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-red-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                  <button 
                    onClick={(e) => {
                      e.stopPropagation();
                      addToCart({ ...product, size: 'M' });
                    }}
                    className="bg-red-600 text-white px-6 py-3 rounded-full font-medium transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg hover:bg-red-500"
                  >
                    Quick Add
                  </button>
                </div>
              </div>
              <div className="flex flex-col px-2 mt-4">
                <div className="flex justify-between items-start mb-1">
                  <h3 className="text-lg font-bold text-red-100">{product.name}</h3>
                  <span className="text-red-200 font-medium">${product.price}</span>
                </div>
                <p className="text-xs text-red-200/50">3 Colors Available</p>
              </div>
            </motion.div>
          ))}
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedProduct(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#0a0202] border border-red-900/40 rounded-3xl overflow-hidden max-w-4xl w-full flex flex-col md:flex-row shadow-2xl relative"
            >
              <button 
                onClick={() => setSelectedProduct(null)} 
                className="absolute top-4 right-4 z-10 text-white/50 hover:text-white bg-black/50 p-2 rounded-full backdrop-blur-md transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="md:w-1/2 aspect-square md:aspect-auto relative bg-[#1a0505]">
                <img 
                  src={selectedProduct.img} 
                  alt={selectedProduct.name} 
                  className="w-full h-full object-cover mix-blend-lighten" 
                  referrerPolicy="no-referrer"
                />
              </div>
              
              <div className="md:w-1/2 p-8 md:p-12 flex flex-col justify-center">
                <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-2">{selectedProduct.name}</h2>
                <p className="text-2xl text-red-200/70 mb-6">${selectedProduct.price}</p>
                <div className="w-12 h-1 bg-red-600 mb-6"></div>
                
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-red-200/70 uppercase tracking-wider mb-3">Select Size</h3>
                  <div className="flex flex-wrap gap-3">
                    {sizes.map(size => (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`px-4 py-2 rounded-full border text-sm font-medium transition-colors ${
                          selectedSize === size 
                            ? 'bg-red-600 border-red-600 text-white' 
                            : 'bg-transparent border-red-900/40 text-red-200/70 hover:border-red-500 hover:text-white'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                <p className="text-red-100/70 mb-8 leading-relaxed text-lg">
                  {selectedProduct.description}
                </p>
                <button
                  onClick={() => {
                    addToCart({ ...selectedProduct, size: selectedSize });
                    setSelectedProduct(null);
                  }}
                  className="w-full bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-500 transition-colors shadow-[0_0_20px_rgba(220,38,38,0.3)]"
                >
                  Add to Cart
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
