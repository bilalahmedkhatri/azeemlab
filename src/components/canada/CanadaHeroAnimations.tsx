'use client';

import React from 'react';
import { motion } from 'framer-motion';

const floatingBoxes = [
  { w: 72, h: 72, x: '8%', y: '12%', delay: 0, duration: 14 },
  { w: 48, h: 48, x: '82%', y: '20%', delay: 1.5, duration: 11 },
  { w: 96, h: 96, x: '72%', y: '60%', delay: 0.8, duration: 16 },
  { w: 36, h: 36, x: '20%', y: '70%', delay: 2.2, duration: 12 },
  { w: 60, h: 60, x: '50%', y: '8%', delay: 0.4, duration: 18 },
  { w: 32, h: 32, x: '90%', y: '78%', delay: 3, duration: 13 },
  { w: 80, h: 24, x: '35%', y: '82%', delay: 1.2, duration: 15 },
  { w: 24, h: 80, x: '62%', y: '38%', delay: 2.8, duration: 10 },
];

export function CanadaHeroAnimations() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden>
      {floatingBoxes.map((box, i) => (
        <motion.div
          key={i}
          className="absolute rounded-[4px] border border-[#111318]/[0.07] bg-[#111318]/[0.03]"
          style={{
            width: box.w,
            height: box.h,
            left: box.x,
            top: box.y,
            willChange: 'transform',
          }}
          animate={{
            y: [0, -18, 6, -10, 0],
            x: [0, 8, -5, 10, 0],
            rotate: [0, 3, -2, 4, 0],
          }}
          transition={{
            duration: box.duration,
            delay: box.delay,
            repeat: Infinity,
            ease: 'easeInOut',
            times: [0, 0.25, 0.5, 0.75, 1],
          }}
        />
      ))}
      {/* Subtle dot-grid overlay */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(circle, #111318 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.03,
        }}
      />
    </div>
  );
}
