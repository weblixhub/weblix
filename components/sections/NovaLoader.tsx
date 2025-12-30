// NovaLoader.tsx
import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";

export const NovaLoader = ({ onLoadingComplete }: { onLoadingComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress from 0 to 100
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Randomize speed to make it look like real processing
        const increment = Math.floor(Math.random() * 10) + 1;
        return Math.min(prev + increment, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  // Trigger completion callback when progress hits 100
  useEffect(() => {
    if (progress === 100) {
      // Small delay at 100% before lifting the curtain
      setTimeout(() => {
        onLoadingComplete();
      }, 500);
    }
  }, [progress, onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#020202] text-white"
      initial={{ y: 0 }}
      exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      {/* 1. Center Content */}
      <div className="relative flex flex-col items-center">
        {/* The Percentage Counter (Huge) */}
        <motion.div 
            className="text-[12vw] md:text-[8vw] font-black leading-none tracking-tighter tabular-nums"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
        >
          {progress}%
        </motion.div>

        {/* The Nova Logo (Small & Technical) */}
        <motion.div 
            className="mt-4 flex items-center gap-2 text-sm font-mono text-gray-500 uppercase tracking-[0.2em]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
        >
            <span className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse" />
            System Initializing
        </motion.div>
      </div>

      {/* 2. Bottom Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
        <motion.div
            className="h-full bg-indigo-500 box-shadow-[0_0_20px_rgba(99,102,241,0.5)]"
            initial={{ width: "0%" }}
            animate={{ width: `${progress}%` }}
            transition={{ ease: "linear" }}
        />
      </div>

      {/* 3. Background Noise for Texture */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </motion.div>
  );
};