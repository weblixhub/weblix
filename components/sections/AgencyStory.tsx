import React, { useState, useRef, useEffect, memo, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Rocket, Target, Globe, Award, 
  ChevronLeft, ChevronRight, Play, Pause, 
  CheckCircle2, Users, TrendingUp, Zap
} from 'lucide-react';

// ============================================
// DATA
// ============================================
const chapters = [
  {
    id: "01",
    year: "2020",
    title: "The Inception",
    tagline: "Coding in the Dark",
    description: "Weblix was born in a small apartment in Dubai Silicon Oasis. Frustrated by slow, template-based agencies, we set out to build a new standard. No drag-and-drop. Just pure, high-performance React code.",
    stats: { team: "2 Founders", projects: "5 Delivered", growth: "100%" },
    image: "story1.webp",
    icon: Rocket,
    color: "#3B82F6" // Blue
  },
  {
    id: "02",
    year: "2022",
    title: "The Expansion",
    tagline: "E-Commerce & Scale",
    description: "We scaled our operations to support Retail. Integrating Shopify Plus and Amazon FBA, we helped local UAE brands go global. Our team grew from 2 founders to 10 specialists.",
    stats: { team: "10 Specialists", projects: "50+ Stores", growth: "400%" },
    image: "/story2.webp",
    icon: Target,
    color: "#EC4899" // Pink
  },
  {
    id: "03",
    year: "2023",
    title: "Viral Dominance",
    tagline: "Marketing & Growth",
    description: "We launched our Digital Marketing division. Utilizing AI-driven targeting on TikTok and Meta, we cracked the code for lowering Cost Per Acquisition (CPA) in the competitive GCC market.",
    stats: { team: "20 Experts", projects: "150+ Campaigns", growth: "200%" },
    image: "/story3.webp",
    icon: Globe,
    color: "#8B5CF6" // Violet
  },
  {
    id: "04",
    year: "2024",
    title: "The Standard",
    tagline: "Market Leaders",
    description: "Today, Weblix is Dubai's premier digital production house. We don't just build websites; we engineer digital ecosystems for the region's most ambitious brands.",
    stats: { team: "35+ Team", projects: "300+ Clients", growth: "150%" },
    image: "/story4.webp",
    icon: Award,
    color: "#10B981" // Emerald
  }
];

// ============================================
// DESKTOP: TIMELINE NAVIGATION
// ============================================
const TimelineNav = memo(({ active, onSelect, isPaused, togglePause }: any) => (
  <div className="relative mb-12 hidden lg:block">
    <div className="flex items-center justify-between relative z-10">
      
      {/* Track Line */}
      <div className="absolute left-0 right-0 top-1/2 h-0.5 bg-white/10 -z-10" />
      <motion.div 
        className="absolute left-0 top-1/2 h-0.5 bg-white -z-10 origin-left"
        initial={{ width: 0 }}
        animate={{ width: `${(active / (chapters.length - 1)) * 100}%` }}
        transition={{ duration: 0.5 }}
      />

      {/* Dots */}
      {chapters.map((c, i) => {
        const isActive = i === active;
        return (
          <button 
            key={i}
            onClick={() => onSelect(i)}
            className="group flex flex-col items-center gap-3 focus:outline-none"
          >
            <motion.div 
              animate={{ 
                scale: isActive ? 1.3 : 1,
                borderColor: isActive ? c.color : 'rgba(255,255,255,0.2)',
                backgroundColor: isActive ? '#000' : '#000'
              }}
              className="w-4 h-4 rounded-full border-2 relative z-10"
            >
              {isActive && (
                <motion.div 
                  layoutId="activeGlow"
                  className="absolute inset-0 rounded-full"
                  style={{ backgroundColor: c.color }}
                />
              )}
            </motion.div>
            <span className={`text-sm font-bold transition-colors ${isActive ? 'text-white' : 'text-gray-500 group-hover:text-gray-300'}`}>
              {c.year}
            </span>
          </button>
        )
      })}
    </div>

    {/* Play/Pause Control */}
    <button 
      onClick={togglePause}
      className="absolute right-0 -top-12 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors"
    >
      {isPaused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
      {isPaused ? "Resume Timeline" : "Auto-Playing"}
    </button>
  </div>
));

// ============================================
// DESKTOP: CONTENT DISPLAY
// ============================================
const ChapterContent = memo(({ chapter, direction }: { chapter: typeof chapters[0], direction: number }) => (
  <div className="hidden lg:grid grid-cols-2 gap-16 items-center">
    
    {/* LEFT: TEXT */}
    <div className="order-2 lg:order-1">
      <motion.div
        key={`text-${chapter.id}`}
        initial={{ opacity: 0, x: direction > 0 ? 50 : -50 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: direction > 0 ? -50 : 50 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
      >
        <div className="flex items-center gap-3 mb-6">
           <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <chapter.icon size={24} style={{ color: chapter.color }} />
           </div>
           <span className="text-sm font-mono uppercase tracking-widest text-gray-500">{chapter.tagline}</span>
        </div>

        <h3 className="text-5xl font-bold text-white mb-6 leading-tight">{chapter.title}</h3>
        <p className="text-xl text-gray-400 leading-relaxed mb-8 border-l-2 pl-6" style={{ borderColor: chapter.color }}>
           {chapter.description}
        </p>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4">
           {Object.entries(chapter.stats).map(([key, value]) => (
              <div key={key} className="bg-white/5 rounded-xl p-4 border border-white/5">
                 <div className="text-lg font-bold text-white mb-1">{value}</div>
                 <div className="text-[10px] text-gray-500 uppercase tracking-wider">{key}</div>
              </div>
           ))}
        </div>
      </motion.div>
    </div>

    {/* RIGHT: VISUAL */}
    <div className="order-1 lg:order-2 relative aspect-[4/3] rounded-3xl overflow-hidden border border-white/10 bg-neutral-900">
      <motion.div
        key={`img-${chapter.id}`}
        initial={{ opacity: 0, scale: 1.1 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.6 }}
        className="absolute inset-0"
      >
         <img src={chapter.image} alt={chapter.title} className="w-full h-full object-cover opacity-80" />
         <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
      </motion.div>
      
      {/* Background Glow */}
      <div className="absolute inset-0 pointer-events-none z-[-1]" style={{ background: `radial-gradient(circle at center, ${chapter.color}40, transparent 70%)` }} />
    </div>

  </div>
));

// ============================================
// MOBILE: VERTICAL TIMELINE
// ============================================
const MobileTimeline = () => (
  <div className="lg:hidden flex flex-col gap-12 relative px-4">
     <div className="absolute left-8 top-0 bottom-0 w-px bg-white/10" />
     
     {chapters.map((item, i) => (
        <motion.div 
           key={i}
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true, margin: "-50px" }}
           transition={{ duration: 0.5 }}
           className="relative pl-16"
        >
           {/* Dot */}
           <div className="absolute left-6 top-0 w-4 h-4 rounded-full bg-black border-2 flex items-center justify-center z-10" style={{ borderColor: item.color }}>
              <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: item.color }} />
           </div>

           <span className="text-sm font-bold mb-2 block" style={{ color: item.color }}>{item.year}</span>
           
           <div className="relative aspect-video rounded-xl overflow-hidden mb-4 border border-white/10">
              <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-black/20" />
           </div>

           <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
           <p className="text-sm text-gray-400 leading-relaxed mb-4">{item.description}</p>
           
           {/* Mini Stats Mobile */}
           <div className="flex gap-4 overflow-x-auto pb-2">
              {Object.entries(item.stats).map(([key, val]) => (
                 <div key={key} className="shrink-0">
                    <div className="text-white font-bold">{val}</div>
                    <div className="text-[10px] text-gray-500 uppercase">{key}</div>
                 </div>
              ))}
           </div>
        </motion.div>
     ))}
  </div>
);

// ============================================
// MAIN COMPONENT
// ============================================
export const AgencyStory = () => {
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState(1);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play Logic
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setDirection(1);
      setActive(prev => (prev + 1) % chapters.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleSelect = (index: number) => {
    setDirection(index > active ? 1 : -1);
    setActive(index);
    setIsPaused(true); // Pause on manual interaction
  };

  return (
    <section className="relative py-24 bg-black text-white overflow-hidden" id="story">
      
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-900/10 rounded-full blur-[150px]" />
         <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[150px]" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16 lg:mb-24">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
              <CheckCircle2 size={12} className="text-green-500" /> Proven Track Record
           </div>
           <h2 className="text-4xl md:text-7xl font-black tracking-tighter">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Journey.</span>
           </h2>
        </div>

        {/* DESKTOP CONTENT */}
        <div className="hidden lg:block">
           <TimelineNav 
              active={active} 
              onSelect={handleSelect} 
              isPaused={isPaused} 
              togglePause={() => setIsPaused(!isPaused)} 
           />
           <div className="min-h-[500px]">
              <AnimatePresence mode="wait" custom={direction}>
                 <ChapterContent 
                    key={active} 
                    chapter={chapters[active]} 
                    direction={direction} 
                 />
              </AnimatePresence>
           </div>
           
           {/* Navigation Arrows */}
           <div className="flex justify-end gap-4 mt-8">
              <button 
                 onClick={() => { setDirection(-1); setActive(prev => Math.max(0, prev - 1)); }}
                 disabled={active === 0}
                 className="p-4 rounded-full border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                 <ChevronLeft size={20} />
              </button>
              <button 
                 onClick={() => { setDirection(1); setActive(prev => Math.min(chapters.length - 1, prev + 1)); }}
                 disabled={active === chapters.length - 1}
                 className="p-4 rounded-full border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
              >
                 <ChevronRight size={20} />
              </button>
           </div>
        </div>

        {/* MOBILE CONTENT */}
        <MobileTimeline />

      </div>
    </section>
  );
};

export default AgencyStory;