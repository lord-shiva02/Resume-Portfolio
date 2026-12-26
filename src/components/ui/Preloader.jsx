import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            onComplete();
          }, 350);
          return 100;
        }
        const diff = Math.floor(Math.random() * 15) + 8;
        return Math.min(prev + diff, 100);
      });
    }, 80);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -40, transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#050505] text-white overflow-hidden"
    >
      {/* Background ambient gold aura */}
      <div className="absolute w-[500px] h-[500px] bg-gradient-to-r from-[#D4AF37]/15 to-[#F5A623]/10 rounded-full blur-[100px] pointer-events-none" />

      {/* Monogram emblem */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative flex items-center justify-center w-24 h-24 mb-8 rounded-2xl border border-[#D4AF37]/30 bg-[#101010]/80 shadow-[0_0_30px_rgba(212,175,55,0.2)] backdrop-blur-md"
      >
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#D4AF37]/10 to-transparent pointer-events-none" />
        <span className="font-display font-bold text-4xl tracking-wider text-transparent bg-clip-text bg-gradient-to-br from-[#FFF] via-[#D4AF37] to-[#F5A623]">
          SY
        </span>
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="text-sm font-mono tracking-[0.3em] uppercase text-[#A0A0A0] mb-6 text-center"
      >
        S.M. Yuvaraj &bull; Portfolio
      </motion.h2>

      {/* Progress bar container */}
      <div className="w-56 h-[2px] bg-[#1a1a1a] rounded-full overflow-hidden relative">
        <motion.div
          className="h-full bg-gradient-to-r from-[#D4AF37] to-[#F5A623] shadow-[0_0_12px_#D4AF37]"
          style={{ width: `${progress}%` }}
          transition={{ ease: 'linear' }}
        />
      </div>

      {/* Percentage */}
      <div className="mt-4 font-mono text-xs text-[#D4AF37] tracking-widest">
        {progress}%
      </div>
    </motion.div>
  );
}
