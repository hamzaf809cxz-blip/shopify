import React from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Contact() {
  return (
    <main className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial="hidden"
          animate="show"
          variants={{
            hidden: { opacity: 0 },
            show: { opacity: 1, transition: { staggerChildren: 0.15 } }
          }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <motion.h1 variants={fadeUp} className="text-5xl md:text-6xl font-serif font-bold mb-6 text-white">
            Get in Touch
          </motion.h1>
          <motion.p variants={fadeUp} className="text-xl text-red-200/70">
            Have a question about our products, your order, or just want to say hello? We'd love to hear from you.
          </motion.p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-8"
          >
            <div className="flex items-start gap-4">
              <div className="bg-[#1a0505] p-4 rounded-full border border-red-900/40">
                <Mail className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Email Us</h3>
                <p className="text-red-200/70">hello@auraz.com</p>
                <p className="text-red-400/60 text-sm mt-1">We aim to respond within 24 hours.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="bg-[#1a0505] p-4 rounded-full border border-red-900/40">
                <Phone className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Call Us</h3>
                <p className="text-red-200/70">+1 (555) 123-4567</p>
                <p className="text-red-400/60 text-sm mt-1">Mon-Fri, 9am-5pm EST</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="bg-[#1a0505] p-4 rounded-full border border-red-900/40">
                <MapPin className="w-6 h-6 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-1">Visit Us</h3>
                <p className="text-red-200/70">123 Minimalist Way<br/>Design District, NY 10001</p>
              </div>
            </div>
          </motion.div>

          <motion.form 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="bg-[#1a0505]/50 border border-red-900/40 p-8 rounded-3xl space-y-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-red-200">First Name</label>
                <input type="text" className="w-full bg-[#0a0202] border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-red-200">Last Name</label>
                <input type="text" className="w-full bg-[#0a0202] border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-red-200">Email</label>
              <input type="email" className="w-full bg-[#0a0202] border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-red-200">Message</label>
              <textarea rows={4} className="w-full bg-[#0a0202] border border-red-900/40 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-red-500 transition-colors resize-none"></textarea>
            </div>
            <button className="w-full bg-red-600 text-white font-bold py-4 rounded-xl hover:bg-red-500 transition-colors shadow-[0_0_15px_rgba(220,38,38,0.3)]">
              Send Message
            </button>
          </motion.form>
        </div>
      </div>
    </main>
  );
}
