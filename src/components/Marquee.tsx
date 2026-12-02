import React, { ReactNode } from 'react';
import { motion } from 'motion/react';

interface MarqueeProps {
  children: ReactNode;
  speed?: number;
  direction?: 'left' | 'right';
  className?: string;
}

export default function Marquee({
  children,
  speed = 20,
  direction = 'left',
  className = ""
}: MarqueeProps) {

  return (
    <div className={`overflow-hidden whitespace-nowrap flex w-full relative ${className}`}>
      {/* Absolute duplicate to ensure infinite loop feels seamless */}
      <motion.div
        className="flex whitespace-nowrap will-change-transform"
        animate={{
          x: direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'],
        }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: speed,
        }}
      >
        <div className="flex px-4">{children}</div>
        <div className="flex px-4">{children}</div>
        <div className="flex px-4">{children}</div>
        <div className="flex px-4">{children}</div>
      </motion.div>
    </div>
  );
}
