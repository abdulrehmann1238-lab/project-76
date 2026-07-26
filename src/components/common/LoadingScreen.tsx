import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const QUOTES = [
  "Preserving human wisdom across generations...",
  "Mapping cognitive heuristics & emotional resonance...",
  "Encrypting sovereign memory vaults in zero-knowledge...",
  "Synthesizing digital twin decision matrices...",
  "Calibrating high-fidelity voice acoustics & avatar sync..."
];

export const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [quoteIndex, setQuoteIndex] = useState(0);

  useEffect(() => {
    // Smooth progress counter reaching 100% over ~2.8 seconds
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 400);
          return 100;
        }
        const diff = Math.random() * 8 + 3;
        return Math.min(100, Math.floor(prev + diff));
      });
    }, 120);

    // Rotate quotes every 900ms
    const quoteInterval = setInterval(() => {
      setQuoteIndex((prev) => (prev + 1) % QUOTES.length);
    }, 900);

    return () => {
      clearInterval(interval);
      clearInterval(quoteInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#FAF9F5] text-[#1C1A17] p-8 select-none overflow-hidden"
    >
      {/* Floating Abstract Morphing Geometry in Background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-40">
        <div className="w-[500px] h-[500px] bg-gradient-to-tr from-[#E8E4D9] via-[#F4F2EB] to-[#E1DCD0] rounded-full filter blur-3xl animate-morph-shape opacity-60" />
      </div>

      {/* Top Brand Tag */}
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.6 }}
        className="w-full max-w-6xl flex justify-between items-center z-10"
      >
        <div className="flex items-center space-x-2">
          <div className="w-2.5 h-2.5 rounded-full bg-[#1C1A17]" />
          <span className="font-mono text-xs tracking-widest text-[#686052] uppercase">AETHERIA PLATFORM OS</span>
        </div>
        <span className="font-mono text-xs text-[#A39C8C]">v4.12.0 • INTELLECTUALTwin</span>
      </motion.div>

      {/* Center Cinematic Hero Sequence */}
      <div className="flex flex-col items-center justify-center z-10 my-auto text-center max-w-xl">
        {/* Animated Monogram Monolith Logo */}
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-20 h-20 mb-8 flex items-center justify-center"
        >
          {/* Subtle Outer Ring */}
          <div className="absolute inset-0 rounded-full border border-[#E1DCD0] animate-pulse-gently" />
          
          {/* Monogram Shape */}
          <div className="w-14 h-14 bg-[#F4F2EB] border border-[#ECE8DD] rounded-2xl flex items-center justify-center shadow-subtle backdrop-blur-md">
            <span className="font-editorial text-3xl italic text-[#1C1A17]">Æ</span>
          </div>
        </motion.div>

        {/* Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-editorial text-4xl sm:text-5xl italic font-normal tracking-tight text-[#1C1A17] mb-3"
        >
          Aetheria
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="text-xs font-mono uppercase tracking-widest text-[#686052] mb-8"
        >
          Personal Knowledge & Memory Engine
        </motion.p>

        {/* Dynamic Rotating Quotes */}
        <div className="h-10 flex items-center justify-center mb-8">
          <AnimatePresence mode="wait">
            <motion.p
              key={quoteIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="text-sm font-sans text-[#686052] font-light italic"
            >
              "{QUOTES[quoteIndex]}"
            </motion.p>
          </AnimatePresence>
        </div>

        {/* High Precision Minimalist Progress Meter */}
        <div className="w-64 space-y-2">
          <div className="w-full h-[3px] bg-[#E8E4D9] rounded-full overflow-hidden relative">
            <motion.div
              className="h-full bg-[#1C1A17] rounded-full"
              initial={{ width: '0%' }}
              animate={{ width: `${progress}%` }}
              transition={{ ease: 'easeOut', duration: 0.2 }}
            />
          </div>
          
          <div className="flex justify-between items-center font-mono text-[10px] text-[#A39C8C]">
            <span>SYSTEM BOOT</span>
            <span>{progress}%</span>
          </div>
        </div>
      </div>

      {/* Bottom Footer Note */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
        className="z-10 font-mono text-[11px] text-[#A39C8C] flex items-center space-x-4"
      >
        <span>ZERO-KNOWLEDGE ARCHITECTURE</span>
        <span>•</span>
        <span>SOVEREIGN VAULT</span>
      </motion.div>
    </motion.div>
  );
};
