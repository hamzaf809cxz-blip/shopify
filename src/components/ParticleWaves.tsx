import React, { useEffect, useRef } from 'react';

export default function ParticleWaves() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    let particles: Particle[] = [];
    let animationFrameId: number;
    
    // Mouse interaction
    let mouse = { x: -1000, y: -1000, radius: 200 };
    
    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
    };
    
    const handleMouseLeave = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    class Particle {
      x: number;
      y: number;
      baseX: number;
      baseY: number;
      size: number;
      color: string;
      angle: number;
      speed: number;
      amplitude: number;
      verticalSpeed: number;

      constructor(x: number, y: number) {
        this.x = x;
        this.y = y;
        this.baseX = x;
        this.baseY = y;
        this.size = Math.random() * 2.5 + 0.5;
        
        // Lightening white and reddish tones
        const colors = [
          'rgba(255, 255, 255, 0.9)', // Pure white
          'rgba(255, 200, 200, 0.7)', // Light pink/red
          'rgba(255, 100, 100, 0.5)', // Mid red
          'rgba(255, 50, 50, 0.3)'    // Deep red
        ];
        this.color = colors[Math.floor(Math.random() * colors.length)];
        
        // Wave parameters
        this.angle = (x / width) * Math.PI * 4 + (Math.random() * Math.PI); 
        this.speed = 0.005 + Math.random() * 0.01;
        this.amplitude = 30 + Math.random() * 50;
        this.verticalSpeed = (Math.random() - 0.5) * 0.2;
      }

      update(time: number) {
        this.angle += this.speed;
        
        // Gentle floating wave motion
        const waveY = Math.sin(this.angle) * this.amplitude;
        const waveX = Math.cos(this.angle * 0.5) * (this.amplitude * 0.5);
        
        let targetX = this.baseX + waveX;
        let targetY = this.baseY + waveY + Math.sin(time * 0.001 + this.baseX) * 20;

        // Mouse interaction (Floating touch)
        const dx = mouse.x - this.x;
        const dy = mouse.y - this.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < mouse.radius) {
          const force = (mouse.radius - distance) / mouse.radius;
          const pushFactor = 5;
          // Push away gently and smoothly
          targetX -= (dx / distance) * force * mouse.radius * 0.5;
          targetY -= (dy / distance) * force * mouse.radius * 0.5;
        }

        // Smooth interpolation towards target
        this.x += (targetX - this.x) * 0.05;
        this.y += (targetY - this.y) * 0.05;
      }

      draw() {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.fill();
        
        // Add subtle glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
      }
    }

    const init = () => {
      particles = [];
      // Create organic waves of particles
      const numParticles = window.innerWidth < 768 ? 200 : 400;
      for (let i = 0; i < numParticles; i++) {
        const x = Math.random() * width;
        // Concentrate particles in a wavy band across the middle
        const y = (height / 2) + (Math.random() - 0.5) * (height * 0.8);
        particles.push(new Particle(x, y));
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      
      // iOS style composite operation for glowing blend
      ctx.globalCompositeOperation = 'screen';
      
      particles.forEach(p => {
        p.update(time);
        p.draw();
      });
      
      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    animate(0);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      init();
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas 
      ref={canvasRef} 
      className="absolute inset-0 w-full h-full pointer-events-auto z-0 opacity-80"
      style={{ touchAction: 'none' }}
    />
  );
}
