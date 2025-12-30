import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

export const AbstractDashboard: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse rotation logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-15, 15]), { stiffness: 150, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[450px] sm:h-[500px] lg:h-[600px] flex items-center justify-center perspective-2000 cursor-default"
    >
      {/* Floating 3D Prism Container - Scaled down on mobile */}
      <motion.div
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative w-[280px] sm:w-[340px] h-[360px] sm:h-[440px] scale-90 sm:scale-100"
      >
        
        {/* -- Internal Floating Element (Hologram Core) -- */}
        <motion.div 
           className="absolute inset-0 m-auto w-[180px] sm:w-[200px] h-[250px] sm:h-[300px] rounded-2xl bg-gradient-to-br from-mint-500/20 to-transparent border border-mint-500/30 backdrop-blur-sm"
           style={{ transform: "translateZ(40px)" }}
           animate={{ 
             y: [-10, 10, -10],
             rotateZ: [0, 2, 0]
           }}
           transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Internal Grid Lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-30 rounded-2xl" />
        </motion.div>

        {/* -- Front Glass Panel -- */}
        <div 
          className="absolute inset-0 rounded-3xl border border-glass-border bg-gradient-to-br from-glass-100 to-glass-200 backdrop-blur-xl shadow-2xl"
          style={{ transform: "translateZ(80px)" }}
        >
          {/* UI Content Mockup */}
          <div className="h-full flex flex-col p-6">
            <div className="flex justify-between items-center mb-8">
               <div className="w-8 h-8 rounded-full bg-glass-highlight border border-white/10 flex items-center justify-center">
                 <div className="w-2 h-2 rounded-full bg-mint-500" />
               </div>
               <div className="px-2 py-1 rounded-full bg-white/5 border border-white/5 text-[10px] text-white/60 tracking-wider">PREVIEW</div>
            </div>
            
            <div className="space-y-4">
               <div className="h-24 rounded-2xl bg-gradient-to-br from-white/10 to-transparent border border-white/5 p-4 relative overflow-hidden group">
                  <div className="absolute inset-0 bg-mint-500/10 translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
                  <div className="h-2 w-12 bg-white/20 rounded-full mb-2" />
                  <div className="h-2 w-20 bg-white/10 rounded-full" />
               </div>
               
               <div className="h-24 rounded-2xl bg-carbon-800/50 border border-white/5 p-4 flex items-center justify-center relative">
                  <div className="w-10 h-10 rounded-full border border-mint-500/50 flex items-center justify-center">
                     <div className="w-1 h-3 bg-mint-500 rounded-full" />
                  </div>
               </div>
            </div>

            <div className="mt-auto">
               <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                 <motion.div 
                   className="h-full bg-mint-500"
                   animate={{ width: ["0%", "100%"] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                 />
               </div>
               <div className="flex justify-between mt-2 text-[10px] text-white/40 font-mono">
                 <span>LOADING ASSETS</span>
                 <span>98%</span>
               </div>
            </div>
          </div>
          
          {/* Reflection Glint */}
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-transparent via-white/10 to-transparent pointer-events-none" />
        </div>

        {/* -- Back/Floating Elements for Depth -- */}
        <motion.div 
          className="absolute -right-8 sm:-right-12 top-20 w-20 sm:w-24 h-20 sm:h-24 rounded-2xl bg-carbon-800/80 border border-white/10 backdrop-blur-md shadow-xl flex items-center justify-center"
          style={{ transform: "translateZ(120px)" }}
          animate={{ y: [0, -15, 0] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        >
           <div className="text-xl sm:text-2xl font-display font-bold text-white">4.0</div>
        </motion.div>

        <motion.div 
          className="absolute -left-4 sm:-left-8 bottom-32 w-12 sm:w-16 h-12 sm:h-16 rounded-xl bg-mint-500/10 border border-mint-500/20 backdrop-blur-sm"
          style={{ transform: "translateZ(60px) rotate(-10deg)" }}
          animate={{ y: [0, 20, 0], rotate: [-10, -5, -10] }}
          transition={{ duration: 7, repeat: Infinity }}
        />

        <motion.div 
          className="absolute -right-4 -bottom-4 w-32 h-32 rounded-full border border-white/5 bg-gradient-to-br from-white/5 to-transparent blur-md"
          style={{ transform: "translateZ(-20px)" }}
        />

      </motion.div>
    </div>
  );
};