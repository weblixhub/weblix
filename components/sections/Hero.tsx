import React, { useState, useEffect, useRef } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowRight, Globe, Code, TrendingUp, Play, Pause, Zap, MousePointer2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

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

export const WeblixHero = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);

  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  // --- 1. TILT LOGIC (Optimized with Framer Motion) ---
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  // Smooth spring physics for the tilt - prevents jitter
  const mouseX = useSpring(x, { stiffness: 50, damping: 20 });
  const mouseY = useSpring(y, { stiffness: 50, damping: 20 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    const xPos = (e.clientX - left - width / 2) / 25; // Divide by higher number to reduce tilt intensity
    const yPos = (e.clientY - top - height / 2) / 25;
    x.set(xPos);
    y.set(yPos);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  // --- 2. VIDEO CONTROLS ---
  const toggleVideo = () => {
    if (videoRef.current) {
      if (isVideoPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsVideoPlaying(!isVideoPlaying);
    }
  };



  return (
    <>

      {isLoading && (
        <WeblixLoader onLoadingComplete={() => setIsLoading(false)} />
      )}

           {!isLoading && ( <div
        className="relative w-full min-h-screen bg-black text-white overflow-hidden font-sans selection:bg-indigo-500/30 perspective-1000"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >

        {/* --- LAYER 1: VIDEO BACKGROUND --- */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/60 z-10" /> {/* Dimmer */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/40 z-10" />

          <motion.div
            className="w-full h-full"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 1.5 }}
          >
            <video
              ref={videoRef}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover "
              // IMPORTANT: Replace this with your actual video file in the public folder
              src="https://ik.imagekit.io/x5j8nruxr/hero-weblix.mp4"
            />
          </motion.div>
        </div>

        {/* --- LAYER 2: PARTICLES CANVAS --- */}
        <canvas ref={canvasRef} className="absolute inset-0 z-10 pointer-events-none opacity-60" />

        {/* --- LAYER 3: MAIN CONTENT (TILT ENABLED) --- */}
        <div className="relative z-20 w-full min-h-screen flex items-center justify-center px-4">
          <motion.div
            style={{
              rotateX: mouseY, // Tilt X
              rotateY: mouseX, // Tilt Y
            }}
            className="w-full max-w-7xl flex flex-col items-center text-center space-y-10"
          >

            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-xl shadow-[0_0_15px_rgba(255,255,255,0.05)]"
            >
              <Zap className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-xs font-bold tracking-[0.2em] text-gray-300 uppercase">
                Hyper-Modern Agency
              </span>
            </motion.div>

            {/* HERO TITLE */}
            <div className="relative">
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8, ease: "easeOut", delay: 0.3 }}
                className="text-[13vw] md:text-[10vw] font-black tracking-tighter leading-[0.85] text-white mix-blend-overlay opacity-90 select-none"
              >
                WEBLIX
              </motion.h1>
              {/* Glow Layer */}
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
                className="absolute inset-0 text-[13vw] md:text-[10vw] font-black tracking-tighter leading-[0.85] text-transparent bg-clip-text bg-gradient-to-b from-white via-white/50 to-transparent pointer-events-none"
              >
                WEBLIX
              </motion.h1>
            </div>

            {/* Subtext */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="max-w-2xl text-lg md:text-xl text-gray-400 font-light"
            >
              Transforming brands with <span className="text-white font-semibold">cinematic web design</span> and data-driven marketing.
            </motion.p>

            {/* Services Grid (Glass Cards) */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
              className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-3xl mt-4"
            >
              <GlassCard icon={<Code />} title="Development" />
              <GlassCard icon={<Globe />} title="Marketing" />
              <GlassCard icon={<TrendingUp />} title="Scaling" />
            </motion.div>

{/* Buttons */}
<motion.div
  initial={{ opacity: 0, y: 16 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ delay: 0.8, duration: 0.4, ease: 'easeOut' }}
  className="flex flex-col sm:flex-row items-center gap-4 mt-8"
>
  {/* Primary CTA */}
  <button
    onClick={() => navigate('/contact')}
    className="
      group relative inline-flex items-center justify-center
      px-8 py-4 rounded-full
      bg-white text-black font-semibold text-lg
      overflow-hidden
      will-change-transform
      transition-transform duration-200 ease-out
      hover:scale-[1.04]
      active:scale-[0.97]
    "
  >
    {/* Text */}
    <span className="relative z-10 flex items-center gap-2">
      Start Project
      <ArrowRight
        className="
          w-5 h-5
          transition-transform duration-200 ease-out
          group-hover:translate-x-1
        "
      />
    </span>

    {/* Hover background (single layer – GPU safe) */}
    <span
      className="
        absolute inset-0
        bg-indigo-500
        transform scale-x-0
        origin-left
        transition-transform duration-300 ease-out
        group-hover:scale-x-100
      "
      aria-hidden="true"
    />
  </button>

  {/* Secondary Button */}
  <button
    onClick={toggleVideo}
    className="
      inline-flex items-center gap-2
      px-7 py-4 rounded-full
      text-white font-medium
      border border-white/20
      bg-white/0
      backdrop-blur-sm
      transition-colors duration-200 ease-out
      hover:bg-white/10
      active:bg-white/15
    "
  >
    {isVideoPlaying ? <Pause size={16} /> : <Play size={16} />}
    <span>Showreel</span>
  </button>
</motion.div>

          </motion.div>
        </div>

        {/* Decorative Bottom Fade */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent pointer-events-none z-20" />
      </div> )}
    </>
  );
};

// --- SUB-COMPONENT: Glass Card ---
const GlassCard = ({ icon, title }: { icon: any; title: string }) => (
  <motion.div
    whileHover={{ y: -5, backgroundColor: "rgba(255,255,255,0.1)" }}
    className="flex items-center gap-4 px-6 py-4 rounded-xl border border-white/5 bg-white/5 backdrop-blur-md cursor-default group transition-colors"
  >
    <div className="p-2 rounded-lg bg-white/5 text-gray-400 group-hover:text-white group-hover:bg-indigo-500/20 transition-all">
      {React.cloneElement(icon, { size: 20 })}
    </div>
    <span className="font-medium text-gray-300 group-hover:text-white">{title}</span>
  </motion.div>
);
