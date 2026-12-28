import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.65, 0, 0.35, 1];

// Outer and inner arch, plus the doorstep line
const PATHS = [
  { d: 'M20 258 V110 a90 90 0 0 1 180 0 V258', delay: 0, width: 1.5 },
  { d: 'M32 258 V110 a78 78 0 0 1 156 0 V258', delay: 0.15, width: 0.75 },
  { d: 'M0 258 H220', delay: 0.3, width: 1.5 },
];

const Preloader = () => {
  const still = useReducedMotion();

  return (
    <motion.div
      role="status"
      aria-label="Loading Swastik Properties"
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#FDFDFD] select-none"
      exit={{ opacity: 0, scale: still ? 1 : 1.04 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      <div className="relative w-52 md:w-60">
        <svg viewBox="0 0 220 260" fill="none" className="w-full text-primary" aria-hidden="true">
          {PATHS.map((p) => (
            <motion.path
              key={p.d}
              d={p.d}
              stroke="currentColor"
              strokeWidth={p.width}
              initial={{ pathLength: still ? 1 : 0, opacity: still ? 1 : 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.1, delay: p.delay, ease: EASE }}
            />
          ))}
        </svg>

        <motion.img
          src="/logo.png"
          alt=""
          className="absolute inset-0 m-auto w-1/2 max-h-[50%] object-contain"
          initial={{ opacity: 0, y: still ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45, ease: 'easeOut' }}
        />
      </div>

      <motion.p
        className="mt-7 px-6 text-center text-3xl md:text-4xl font-semibold text-secondary"
        style={{ fontFamily: '"Cormorant Garamond", Georgia, serif' }}
        initial={{ opacity: 0, y: still ? 0 : 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: 'easeOut' }}
      >
        Swastik Properties
      </motion.p>
    </motion.div>
  );
};

export default Preloader;