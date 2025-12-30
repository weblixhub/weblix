import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileText, Clapperboard, Cpu, Rocket, 
  ArrowDown, Check, Zap 
} from 'lucide-react';

// --- DATA ---
const steps = [
  {
    id: 1,
    title: "The Script",
    subtitle: "Strategy & Discovery",
    description: "We analyze your Dubai competitors and define a roadmap. We don't start until we have a data-backed plan to dominate your niche.",
    icon: FileText,
    color: "bg-blue-500",
    text: "text-blue-400",
    glow: "shadow-[0_0_30px_rgba(59,130,246,0.3)]"
  },
  {
    id: 2,
    title: "Visual Storyboard",
    subtitle: "UI/UX Design",
    description: "We design high-fidelity Figma prototypes. We focus on 'Cinematic UX'—interfaces that feel expensive, engaging, and premium.",
    icon: Clapperboard,
    color: "bg-pink-500",
    text: "text-pink-400",
    glow: "shadow-[0_0_30px_rgba(236,72,153,0.3)]"
  },
  {
    id: 3,
    title: "Production",
    subtitle: "Development",
    description: "The cameras roll. We hand-code your site using Next.js & React. No slow templates—just pure, high-performance code (100% Speed Score).",
    icon: Cpu,
    color: "bg-violet-500",
    text: "text-violet-400",
    glow: "shadow-[0_0_30px_rgba(139,92,246,0.3)]"
  },
  {
    id: 4,
    title: "World Premiere",
    subtitle: "Launch & Scale",
    description: "We deploy to a global CDN (Edge Network), set up your SEO indexing, and hand over the keys. Your digital blockbuster is live.",
    icon: Rocket,
    color: "bg-emerald-500",
    text: "text-emerald-400",
    glow: "shadow-[0_0_30px_rgba(16,185,129,0.3)]"
  }
];

// --- CARD COMPONENT ---
const HologramCard = ({ step, index }: { step: typeof steps[0], index: number }) => {
  const isEven = index % 2 === 0;

  return (
    <motion.div 
      initial={{ opacity: 0, x: isEven ? -50 : 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className={`relative flex items-center justify-between md:justify-center w-full mb-24 last:mb-0 ${isEven ? 'flex-row-reverse' : ''}`}
    >
      
      {/* 1. GLASS CARD */}
      <div className={`
        relative w-full md:w-[45%] p-8 rounded-3xl border border-white/10 
        bg-white/[0.02] backdrop-blur-xl group hover:border-white/20 transition-all duration-500
        ${step.glow}
      `}>
         {/* Inner Glow */}
         <div className={`absolute top-0 right-0 w-32 h-32 rounded-full blur-[80px] opacity-20 ${step.color}`} />

         <div className="relative z-10">
            <div className="flex items-center justify-between mb-6">
                <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 text-white`}>
                    <step.icon size={24} />
                </div>
                <div className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-white/5 bg-white/5 ${step.text}`}>
                    Phase 0{step.id}
                </div>
            </div>

            <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
            <p className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-4">{step.subtitle}</p>
            
            <p className="text-gray-300 text-sm leading-relaxed border-t border-white/10 pt-4">
               {step.description}
            </p>
         </div>
      </div>

      {/* 2. CENTER NODE (Animated) */}
      <div className="absolute left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center justify-center z-20">
         <div className={`w-6 h-6 rounded-full border-4 border-black ${step.color} shadow-[0_0_20px_currentColor]`} />
      </div>

      {/* 3. SPACER */}
      <div className="hidden md:block w-[45%]" />

    </motion.div>
  );
};

// --- MAIN COMPONENT ---
  const ProcessSection = () => {
  return (
    <section className="relative py-32 bg-[#030303] text-white overflow-hidden" id="process">
      
      {/* --- BACKGROUND NEBULA --- */}
      <div className="absolute inset-0 overflow-hidden">
         <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow" />
         <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[120px] mix-blend-screen animate-pulse-slow delay-1000" />
         <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
      </div>

      {/* --- CENTER BEAM --- */}
      <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent md:-translate-x-1/2 z-0">
         <motion.div 
            animate={{ top: ["0%", "100%"] }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-[200px] bg-gradient-to-b from-transparent via-blue-500 to-transparent blur-[2px]"
         />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-32 relative z-20">
            <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-6">
                Script to <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Screen.</span>
            </h2>
            <p className="text-gray-400 max-w-lg mx-auto text-lg">
                Our 4-step production workflow.
            </p>
        </div>

        {/* TIMELINE */}
        <div className="pl-12 md:pl-0">
            {steps.map((step, index) => (
                <HologramCard   step={step} index={index} />
            ))}
        </div>

      </div>
    </section>
  );
};
export default ProcessSection