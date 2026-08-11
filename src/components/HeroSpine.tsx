import React, { useRef } from 'react';
import { useAnimationFrame } from 'motion/react';

const items = [
  "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1434389678232-04ce6c40a583?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1550614000-4b95f272ea63?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1588099768531-a72d4a198538?q=80&w=400&auto=format&fit=crop",
];

function SpineItem({ src, index, total }: { key?: React.Key, src: string, index: number, total: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useAnimationFrame((t) => {
    if (!ref.current) return;
    
    // Animation parameters
    const speed = 0.06;
    const height = 1200; // Total height of the loop
    const spacing = height / total;
    
    // Continuous upward movement wrapping around
    let y = -((t * speed + index * spacing) % height) + height / 2;
    
    // Helix parameters (Spine bone movement)
    const frequency = 0.006; // Twists per pixel of height
    const timeRotation = t * 0.0003; // Overall spine rotation over time
    const angle = y * frequency + timeRotation;
    
    const radius = 120; // Width of the spine
    const x = Math.cos(angle) * radius;
    const z = Math.sin(angle) * radius;
    
    // 3D perspective calculations
    const scale = 1 + (z / (radius * 3));
    const opacity = 0.2 + (z + radius) / (radius * 2.5);
    
    // Add a slight tilt to make them look like they are flowing along the spine curve
    const rotateZ = Math.cos(angle) * 10;
    const rotateY = Math.sin(angle) * 20;

    ref.current.style.transform = `translate3d(${x}px, ${y}px, ${z}px) scale(${scale}) rotateY(${rotateY}deg) rotateZ(${rotateZ}deg)`;
    ref.current.style.zIndex = Math.round(z + radius).toString();
    ref.current.style.opacity = Math.min(1, Math.max(0, opacity)).toString();
  });

  return (
    <div 
      ref={ref}
      className="absolute left-1/2 top-1/2 -ml-10 -mt-24 w-24 h-36 rounded-xl overflow-hidden border border-zinc-700/50 shadow-[0_0_30px_rgba(0,0,0,0.8)] bg-zinc-900"
      style={{ transformOrigin: 'center center', willChange: 'transform, opacity' }}
    >
      <img 
        src={src}
        alt="Clothing piece"
        className="w-full h-full object-cover opacity-80 mix-blend-lighten"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}

export default function HeroSpine() {
  return (
    <div className="relative w-full h-[500px] lg:h-[700px] perspective-[1000px] flex items-center justify-center overflow-hidden">
      {/* Central glowing core of the spine */}
      <div className="absolute w-[2px] h-[150%] bg-gradient-to-b from-transparent via-white/10 to-transparent blur-[2px] transform -rotate-3"></div>
      
      {items.map((src, i) => (
        <SpineItem key={i} src={src} index={i} total={items.length} />
      ))}
    </div>
  );
}
