import React from 'react';
import { motion } from 'motion/react';
import { Droplets, Leaf, ShieldCheck, ArrowRight, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSpine from '../components/HeroSpine';
import ParticleWaves from '../components/ParticleWaves';
import Marquee from '../components/Marquee';
import MagneticButton from '../components/MagneticButton';

const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.1 }
  }
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="relative pt-24 pb-16 lg:pt-32 lg:pb-24 overflow-hidden min-h-screen flex items-center">
        {/* iOS 27 Style Background Gradients & Particles */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0505] via-[#0a0202] to-[#2a0808] z-0"></div>
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-red-600/10 blur-[120px] rounded-full mix-blend-screen pointer-events-none z-0"></div>
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-white/5 blur-[100px] rounded-full mix-blend-screen pointer-events-none z-0"></div>
        
        <ParticleWaves />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pointer-events-none">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
            <motion.div 
              initial="hidden"
              animate="show"
              variants={staggerContainer}
              className="max-w-md pointer-events-auto"
            >
              {/* iOS 27 Glassmorphic Container */}
              <div className="bg-white/[0.03] backdrop-blur-2xl border border-white/[0.08] p-8 sm:p-10 rounded-[2.5rem] shadow-[0_8px_32px_rgba(0,0,0,0.4)] relative overflow-hidden">
                {/* Subtle inner glow */}
                <div className="absolute inset-0 bg-gradient-to-br from-white/[0.05] to-transparent pointer-events-none"></div>
                
                <motion.div variants={fadeUp} className="flex items-center gap-3 mb-6 relative z-10">
                  <div className="h-[1px] w-8 bg-red-400/50"></div>
                  <span className="text-xs font-medium tracking-widest uppercase text-red-200/80">The Evolution</span>
                </motion.div>
                <motion.h1 variants={fadeUp} className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold tracking-tight leading-[1.15] mb-6 text-white relative z-10">
                  Apparel, <br/>
                  <span className="text-red-400/80 italic font-light drop-shadow-[0_0_15px_rgba(248,113,113,0.3)]">Redefined.</span>
                </motion.h1>
                <motion.p variants={fadeUp} className="text-sm text-red-100/60 mb-8 max-w-sm leading-relaxed relative z-10 font-light">
                  Experience the perfect balance of minimalist design and maximum performance. Auraz keeps your style perfectly elevated all day in a form factor that moves with you.
                </motion.p>
                <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 relative z-10">
                  <MagneticButton>
                    <Link to="/collection" className="bg-white/90 backdrop-blur-md text-red-950 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-white transition-all flex items-center justify-center gap-2 group shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)]">
                      Explore Collection
                      <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </MagneticButton>
                  <MagneticButton strength={20}>
                    <Link to="/about" className="bg-red-950/30 backdrop-blur-md border border-red-500/20 text-red-100 px-8 py-4 rounded-full text-xs font-bold uppercase tracking-wide hover:bg-red-900/40 transition-colors flex items-center justify-center gap-2 group">
                      <Play size={14} className="fill-red-100 group-hover:scale-110 transition-transform" />
                      Our Story
                    </Link>
                  </MagneticButton>
                </motion.div>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 2 }}
              className="relative flex items-center justify-center h-[500px] lg:h-[700px] pointer-events-none"
            >
              <HeroSpine />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Dynamic Marquee Section */}
      <section className="py-12 bg-red-600 overflow-hidden relative rotate-1 scale-110 shadow-2xl z-20">
        <Marquee speed={30} className="text-white">
          <div className="flex items-center gap-8 mx-4">
            <span className="text-4xl font-serif italic font-bold">REDEFINE APPAREL</span>
            <span className="w-4 h-4 bg-black rounded-full"></span>
            <span className="text-4xl font-serif italic font-bold">MINIMALIST AESTHETIC</span>
            <span className="w-4 h-4 bg-black rounded-full"></span>
            <span className="text-4xl font-serif italic font-bold">ENGINEERED FOR LIFE</span>
            <span className="w-4 h-4 bg-black rounded-full"></span>
            <span className="text-4xl font-serif italic font-bold">ZERO COMPROMISE</span>
            <span className="w-4 h-4 bg-black rounded-full"></span>
          </div>
        </Marquee>
      </section>

      {/* Lookbook Gallery / Asymmetric Grid */}
      <section className="py-32 bg-[#0a0202] relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="mb-16 md:mb-24 flex flex-col md:flex-row justify-between items-end gap-8"
          >
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white leading-tight">
              A Study in <br/><span className="text-red-600 italic">Contrast.</span>
            </h2>
            <p className="max-w-sm text-red-100/60 leading-relaxed">
              Every garment is a careful balance of structure and flow. Explore the campaign that started it all.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5 h-[60vh] md:h-[80vh] relative group overflow-hidden rounded-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1617137968427-85924c800a22?q=80&w=1200&auto=format&fit=crop"
                alt="Lookbook 1"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 mix-blend-lighten"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a0202] via-transparent to-transparent opacity-80" />
            </motion.div>

            <div className="md:col-span-7 flex flex-col gap-8">
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="h-[40vh] relative group overflow-hidden rounded-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
                  alt="Lookbook 2"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 mix-blend-lighten"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0202] via-transparent to-transparent opacity-80" />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="h-[40vh] md:w-3/4 ml-auto relative group overflow-hidden rounded-2xl"
              >
                <img
                  src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop"
                  alt="Lookbook 3"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-80 mix-blend-lighten"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0202] via-transparent to-transparent opacity-80" />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-black relative border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <h2 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white">Engineered for Life</h2>
            <p className="text-zinc-400 text-sm">Every detail of an Auraz piece is meticulously crafted.</p>
          </motion.div>
          
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6 lg:gap-8"
          >
            {[
              {
                icon: <Droplets className="w-6 h-6 mb-4 text-white" />,
                title: "All-Day Comfort",
                desc: "Breathable, high-quality fabrics that regulate temperature."
              },
              {
                icon: <ShieldCheck className="w-6 h-6 mb-4 text-white" />,
                title: "Premium Materials",
                desc: "Crafted from ethically sourced, sustainable textiles."
              },
              {
                icon: <Leaf className="w-6 h-6 mb-4 text-white" />,
                title: "Eco-Conscious",
                desc: "Designed to last a lifetime, replacing fast fashion alternatives."
              }
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                variants={fadeUp}
                className="p-6 rounded-2xl bg-zinc-900/40 border border-zinc-800/50 hover:bg-zinc-800/60 transition-colors group"
              >
                <div className="transform group-hover:scale-110 transition-transform duration-300 origin-left">
                  {feature.icon}
                </div>
                <h3 className="text-sm font-bold mb-2 text-zinc-100">{feature.title}</h3>
                <p className="text-xs text-zinc-400 leading-relaxed">{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Collection Preview */}
      <section className="py-20 bg-zinc-950 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="flex flex-col md:flex-row justify-between items-end mb-10"
          >
            <div className="max-w-xl">
              <h2 className="text-2xl md:text-3xl font-serif font-bold mb-3 text-white">The Minimalist Collection</h2>
              <p className="text-zinc-400 text-sm">Available in three signature dark tones.</p>
            </div>
            <Link to="/collection" className="hidden md:flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-white hover:text-zinc-300 transition-colors border-b border-white/30 hover:border-white pb-1">
              View All <ArrowRight size={14} />
            </Link>
          </motion.div>

          <motion.div 
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-6"
          >
            {[
              { name: "Oversized Tee", price: "$45", img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop" },
              { name: "Essential Hoodie", price: "$85", img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop" },
              { name: "Cargo Pants", price: "$95", img: "https://images.unsplash.com/photo-1517433641491-6ceacb14e6d4?q=80&w=800&auto=format&fit=crop" }
            ].map((product, idx) => (
              <motion.div 
                key={idx}
                variants={fadeUp}
                whileHover={{ y: -5 }}
                className="group cursor-pointer"
              >
                <div className="aspect-[4/5] bg-zinc-900 rounded-xl overflow-hidden mb-4 relative border border-zinc-800/50">
                  <img 
                    src={product.img} 
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-70 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                    <button className="bg-white text-zinc-950 px-5 py-2.5 rounded-full text-xs font-bold uppercase tracking-wide transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 shadow-lg">
                      Quick Add
                    </button>
                  </div>
                </div>
                <div className="flex justify-between items-center px-1">
                  <h3 className="text-sm font-bold text-zinc-100">{product.name}</h3>
                  <span className="text-xs text-zinc-400">{product.price}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Sustainability / Config Details */}
      <section className="py-20 bg-zinc-900 border-y border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="order-2 lg:order-1 relative max-w-md mx-auto lg:mx-0"
            >
              <div className="aspect-square rounded-full overflow-hidden border border-zinc-800/50">
                <img 
                  src="https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=1000&auto=format&fit=crop" 
                  alt="Textile making" 
                  className="w-full h-full object-cover opacity-70"
                  referrerPolicy="no-referrer"
                />
              </div>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="absolute -bottom-4 -right-4 bg-zinc-950 border border-zinc-800 p-5 rounded-xl shadow-2xl max-w-[200px]"
              >
                <div className="text-2xl font-serif font-bold text-white mb-1">1M+</div>
                <p className="text-xs text-zinc-400 font-medium leading-tight">Yards of sustainable fabric used.</p>
              </motion.div>
            </motion.div>
            
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={staggerContainer}
              className="order-1 lg:order-2"
            >
              <motion.h2 variants={fadeUp} className="text-2xl md:text-3xl font-serif font-bold mb-4 text-white">Designed for you.<br/>Built for the planet.</motion.h2>
              <motion.p variants={fadeUp} className="text-sm text-zinc-400 mb-8 leading-relaxed max-w-md">
                Auraz isn't just clothing. It's a commitment to reducing waste without compromising on aesthetics or functionality. We use 100% organic cotton and recycled textiles.
              </motion.p>
              
              <div className="space-y-4 max-w-md">
                {[
                  { label: "Material", value: "100% Organic Heavyweight Cotton" },
                  { label: "Fit", value: "Modern relaxed fit" },
                  { label: "Weight", value: "320 GSM" },
                  { label: "Care", value: "Machine wash cold" }
                ].map((spec, idx) => (
                  <motion.div variants={fadeUp} key={idx} className="flex border-b border-zinc-800/50 pb-3">
                    <span className="w-1/3 text-xs text-zinc-500 font-medium uppercase tracking-wider">{spec.label}</span>
                    <span className="w-2/3 text-xs text-zinc-100 font-medium">{spec.value}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
}
