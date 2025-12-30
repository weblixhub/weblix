import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowDown, Zap } from 'lucide-react';

const VIDEO_URL = "https://ik.imagekit.io/x5j8nruxr/herovid4.mp4";

// ==============================================
// 1. THE LOADER COMPONENT (Optimized)
// ==============================================
const WeblixLoader = ({ onLoadingComplete }: { onLoadingComplete: () => void }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        const increment = Math.random() < 0.2 ? 10 : 2;
        return Math.min(prev + increment, 100);
      });
    }, 30);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (progress === 100) {
      // Small delay before unmounting to ensure 100% is seen
      setTimeout(() => {
        onLoadingComplete();
      }, 500);
    }
  }, [progress, onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-black text-white"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      <div className="relative flex flex-col items-center">
        <motion.div
          className="text-[15vw] md:text-[8vw] font-black leading-none tracking-tighter tabular-nums"
        >
          {progress}%
        </motion.div>
        <motion.div
          className="mt-4 flex items-center gap-2 text-sm font-mono text-gray-500 uppercase tracking-[0.2em]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse" />
          System Initializing
        </motion.div>
      </div>
      <div className="absolute bottom-0 left-0 w-full h-1 bg-white/10">
        <motion.div
          className="h-full bg-blue-500 shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
        />
      </div>
    </motion.div>
  );
};
// ==============================================
// 2. THE MATRIX GRID (Lightweight CSS)
// ==============================================
const MatrixGrid = () => {
  return (
    <div className="absolute inset-0 z-20 w-full h-full pointer-events-auto flex flex-wrap">
      {Array.from({ length: 40 }).map((_, i) => (
        <div 
          key={i} 
          className="w-[10%] h-[25%] border border-white/5 bg-transparent hover:bg-white/5 hover:backdrop-blur-sm transition-all duration-300"
        />
      ))}
    </div>
  );
};

// ==============================================
// 3. MAIN COMPONENT
// ==============================================
const AgencyHero = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <WeblixLoader onLoadingComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <section className="relative h-screen w-full bg-black overflow-hidden">
        
        {/* --- LAYER 1: VIDEO BACKGROUND --- */}
        <div className="absolute inset-0 z-0">
          <video 
            src={VIDEO_URL}
            autoPlay 
            muted 
            loop 
            playsInline
            className="w-full h-full object-cover opacity-50"
            poster="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=1000&auto=format&fit=crop"
          />
          <div className="absolute inset-0 bg-black/60" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000_100%)] opacity-80" />
        </div>

        {/* --- LAYER 2: INTERACTIVE GRID (Desktop Only) --- */}
        {!isLoading && !isMobile && <MatrixGrid />}

        {/* --- LAYER 3: CONTENT --- */}
        <div className="absolute inset-0 z-30 flex flex-col items-center justify-center pointer-events-none">
          {!isLoading && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
              animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
              transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
                 <Zap size={12} className="text-yellow-400" /> Digital Architecture
              </div>
              
              <h1 className="text-7xl md:text-[12vw] font-black text-white leading-[0.85] tracking-tighter mix-blend-overlay">
                WE ARE<br />
                WEBLIX
              </h1>
              
              <p className="text-white/60 mt-6 max-w-lg mx-auto text-sm md:text-lg">
                 Building the digital infrastructure of tomorrow.
              </p>
            </motion.div>
          )}
        </div>

        {/* --- FOOTER UI --- */}
        {!isLoading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="absolute bottom-10 left-0 w-full px-8 flex justify-between items-end z-40 pointer-events-none"
            >
              <div className="flex flex-col gap-2 text-white/40">
                  <div className="w-12 h-px bg-white/20" />
                  <span className="text-xs font-mono">EST. 2024</span>
              </div>

              <div className="flex flex-col items-center gap-2 animate-bounce text-white/40">
                  <span className="text-[10px] uppercase tracking-widest">Explore</span>
                  <ArrowDown size={16} />
              </div>
            </motion.div>
        )}

      </section>
    </>
  ); 
};

export default AgencyHero;