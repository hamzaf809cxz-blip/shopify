import React from 'react';
import { motion } from 'motion/react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function About() {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-24">
          <motion.div 
            initial="hidden"
            animate="show"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { staggerChildren: 0.2 } }
            }}
          >
            <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">
              Our Story
            </motion.h1>
            <motion.p variants={fadeUp} className="text-lg text-red-200/70 mb-6 leading-relaxed">
              Founded in 2024, Auraz was born from a simple observation: premium clothing shouldn't come at the cost of our planet, nor should it compromise on design.
            </motion.p>
            <motion.p variants={fadeUp} className="text-lg text-red-200/70 leading-relaxed">
              We set out to create the last apparel you'll ever need to buy. By combining structural tailoring with minimalist, architectural design principles, we've created a piece that looks as good on a boardroom table as it does on a city street.
            </motion.p>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="aspect-[4/3] rounded-3xl overflow-hidden border border-red-900/40"
          >
            <img 
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1000&auto=format&fit=crop" 
              alt="Our journey" 
              className="w-full h-full object-cover opacity-80 mix-blend-lighten"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={fadeUp}
          className="bg-[#1a0505] border border-red-900/40 rounded-3xl p-12 text-center max-w-4xl mx-auto"
        >
          <h2 className="text-3xl font-serif font-bold mb-6 text-white">Our Mission</h2>
          <p className="text-xl text-red-200/70 leading-relaxed">
            To eliminate single-use plastics by creating reusable products so beautiful and functional that you'll never want to leave home without them.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
