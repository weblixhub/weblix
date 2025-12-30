import React, { useRef, useEffect, useState } from 'react';
import { motion, useSpring, useMotionValue, useTransform, useMotionTemplate, AnimatePresence } from 'framer-motion';
import { ArrowRight, Play, Globe, Code2, Zap, Layers, Sparkles, Target, Rocket, TrendingUp } from 'lucide-react';

// --- 1. GPU-OPTIMIZED MAGNETIC BUTTON ---
const MagneticButton = ({ children, className = "", onClick }: any) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  // Stiff spring for snappy, high-performance feel
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouse = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    x.set((e.clientX - centerX) * 0.2); // Reduced movement factor for smoothness
    y.set((e.clientY - centerY) * 0.2);
  };

  const reset = () => { x.set(0); y.set(0); };

  return (
    <motion.button
      style={{ x: springX, y: springY }}
      onMouseMove={handleMouse}
      onMouseLeave={reset}
      onClick={onClick}
      className={`relative overflow-hidden ${className}`}
      whileTap={{ scale: 0.95 }}
    >
      {children}
    </motion.button>
  );
};

// --- 2. WEBLIX LOADER ---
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
// --- 3. PERFORMANCE BACKGROUND (No Video, CSS Only) ---
const PerformanceBackground = () => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Parallax effect
  const parallaxX = useTransform(mouseX, [0, typeof window !== 'undefined' ? window.innerWidth : 1000], [-15, 15]);
  const parallaxY = useTransform(mouseY, [0, typeof window !== 'undefined' ? window.innerHeight : 1000], [-15, 15]);

  useEffect(() => {
    // Disable listener on mobile to save battery
    if (window.innerWidth < 768) return;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-[#030303]">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-950/20 via-black to-black" />
      
      {/* Moving Grid */}
      <motion.div 
        className="absolute inset-[-10%] opacity-[0.05]"
        style={{
            x: parallaxX,
            y: parallaxY,
            backgroundImage: `linear-gradient(90deg, #fff 1px, transparent 1px), linear-gradient(180deg, #fff 1px, transparent 1px)`,
            backgroundSize: '50px 50px',
        }}
      />
      
      {/* Ambient Glows */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
    </div>
  );
};

// --- 4. SPOTLIGHT TEXT ---
const SpotlightText = ({ text }: { text: string }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  const maskImage = useMotionTemplate`radial-gradient(300px circle at ${mouseX}px ${mouseY}px, black, transparent)`;

  return (
    <div className="relative group cursor-default">
      {/* Dimmed Base */}
      <h1 className="text-[13vw] md:text-[8rem] font-black leading-[0.85] tracking-tighter text-white/10 select-none">
        {text}
      </h1>
      
      {/* Lit Overlay */}
      <motion.h1
        className="absolute top-0 left-0 text-[13vw] md:text-[8rem] font-black leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-100 via-white to-purple-100 hidden md:block"
        style={{ maskImage, WebkitMaskImage: maskImage }}
      >
        {text}
      </motion.h1>

      {/* Mobile Fallback (Always visible) */}
      <h1 className="absolute top-0 left-0 md:hidden text-[13vw] font-black leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400 opacity-80">
        {text}
      </h1>
    </div>
  );
};

// --- 5. STATS ---
const FloatingStats = () => {
  const stats = [
    { icon: Code2, label: "Clean Code", value: "100%", delay: 0 },
    { icon: Zap, label: "Performance", value: "<1s", delay: 0.1 },
    { icon: Globe, label: "Global Reach", value: "Edge", delay: 0.2 },
    { icon: Layers, label: "Scalability", value: "Next.js", delay: 0.3 },
  ];

  return (
    <div className="hidden md:flex gap-3 absolute bottom-8 right-8 z-10">
      {stats.map((stat) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 + stat.delay }}
          whileHover={{ y: -5 }}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-all cursor-default"
        >
          <stat.icon className="w-4 h-4 text-blue-400" />
          <div>
            <div className="text-sm font-bold text-white">{stat.value}</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-widest">{stat.label}</div>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// --- MAIN HERO COMPONENT ---
export const PortfolioHero = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && <WeblixLoader onLoadingComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <section className="relative min-h-screen w-full flex flex-col justify-center overflow-hidden bg-black selection:bg-blue-500/30">
        
        {/* Optimized Background */}
        <PerformanceBackground />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-8">
          
          {/* Status Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={!isLoading ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="mb-8 md:mb-12 flex justify-center md:justify-start"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-md border border-white/10 hover:bg-white/10 transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-xs font-mono uppercase tracking-widest text-gray-300">
                Accepting New Projects
              </span>
            </div>
          </motion.div>

          {/* Headlines */}
          <div className="mb-12">
             <SpotlightText text="DIGITAL" />
             <SpotlightText text="BLOCKBUSTER" />
          </div>

          {/* Subheading */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={!isLoading ? { opacity: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="text-lg md:text-xl text-gray-400 max-w-xl mb-12 leading-relaxed"
          >
            We don't just build websites. We produce <span className="text-white font-medium">cinematic digital experiences</span> that convert visitors into fans.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={!isLoading ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <MagneticButton
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-white text-black font-bold rounded-full overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start Production <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-blue-300 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
            </MagneticButton>

            <MagneticButton
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="group px-8 py-4 text-white font-medium rounded-full border border-white/10 bg-white/5 hover:bg-white/10 backdrop-blur-md flex items-center justify-center gap-2"
            >
              <Play className="w-4 h-4 group-hover:scale-110 transition-transform fill-white" />
              <span>Watch Reel</span>
            </MagneticButton>
          </motion.div>

          {/* Mobile Stats Grid */}
          {isMobile && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={!isLoading ? { opacity: 1 } : {}}
              transition={{ delay: 0.7 }}
              className="grid grid-cols-2 gap-3 mt-12"
            >
              {[
                { icon: Target, value: "100%", label: "Strategy" },
                { icon: Rocket, value: "3x", label: "Growth" },
                { icon: TrendingUp, value: "99%", label: "Satisfaction" },
                { icon: Zap, value: "<1s", label: "Speed" },
              ].map((stat) => (
                <div key={stat.label} className="p-3 rounded-xl bg-white/5 border border-white/10 text-center">
                  <stat.icon className="w-5 h-5 text-blue-400 mx-auto mb-2" />
                  <div className="text-lg font-bold text-white">{stat.value}</div>
                  <div className="text-xs text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          )}

        </div>

        {/* Desktop Stats */}
        <FloatingStats />

        {/* Scroll Indicator */}
        <motion.div
            initial={{ opacity: 0 }}
            animate={!isLoading ? { opacity: 1 } : {}}
            transition={{ delay: 1 }}
            className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
        >
            <span className="text-[10px] uppercase tracking-widest text-gray-600">Explore</span>
            <div className="w-[1px] h-12 bg-gradient-to-b from-gray-600 to-transparent" />
        </motion.div>

      </section>
      
      {/* Global CSS for performance */}
      <style>{`
        .will-change-transform { will-change: transform; }
      `}</style>
    </>
  );
};