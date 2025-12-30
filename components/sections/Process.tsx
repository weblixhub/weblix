import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { 
  FileText,     // Scripting
  Clapperboard, // Design
  Cpu,          // Code
  Rocket,       // Launch
  CheckCircle2
} from 'lucide-react';

const steps = [
  {
    id: 1,
    title: "Phase 1: The Script",
    subtitle: "Strategy & Research",
    description: "Every blockbuster starts with a script. We analyze your Dubai competitors, define your target audience, and map out a user journey that guarantees engagement.",
    icon: FileText,
    color: "text-blue-500",
    bg: "bg-blue-500",
    gradient: "from-blue-600 to-indigo-900"
  },
  {
    id: 2,
    title: "Phase 2: Visual VFX",
    subtitle: "UI/UX Design",
    description: "We design high-fidelity prototypes in Figma. We focus on 'Cinematic UX'—creating dark-mode aesthetics, micro-interactions, and motion that feels expensive.",
    icon: Clapperboard,
    color: "text-purple-500",
    bg: "bg-purple-500",
    gradient: "from-purple-600 to-fuchsia-900"
  },
  {
    id: 3,
    title: "Phase 3: Production",
    subtitle: "Full-Stack Development",
    description: "The cameras roll. We hand-code your site using React & Next.js. No drag-and-drop builders. Just pure, clean code optimized for Google's 100/100 Speed Score.",
    icon: Cpu,
    color: "text-emerald-500",
    bg: "bg-emerald-500",
    gradient: "from-emerald-600 to-teal-900"
  },
  {
    id: 4,
    title: "Phase 4: World Premiere",
    subtitle: "Launch & Growth",
    description: "We deploy your site to a global CDN (Vercel/AWS), set up your SEO indexing, and launch your marketing campaigns. Your brand is now live.",
    icon: Rocket,
    color: "text-orange-500",
    bg: "bg-orange-500",
    gradient: "from-orange-600 to-red-900"
  }
];

export const Process = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ["start start", "end end"]
  });

  return (
    <section ref={container} className="relative bg-[#050505] text-white" id="process">
      
      {/* Cinematic Background Grain */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
      
      {/* Ambient Glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-32 relative z-10">
        
        {/* Header */}
        <div className="mb-24 md:pl-12">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3 mb-6"
            >
               <div className="h-px w-12 bg-blue-500" />
               <span className="text-blue-500 font-mono text-sm uppercase tracking-[0.2em]">The Workflow</span>
            </motion.div>
            
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mb-6">
                From Script to <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-white">
                    Screen.
                </span>
            </h2>
        </div>

        <div className="flex flex-col lg:flex-row gap-20">
          
          {/* LEFT: Timeline & Text */}
          <div className="w-full lg:w-1/2 flex flex-col gap-[30vh] pb-[20vh] relative">
            
            {/* The Vertical Line */}
            <div className="absolute left-6 top-4 bottom-0 w-px bg-white/10 hidden md:block" />

            {steps.map((step, i) => (
               <StepCard   step={step} i={i} />
            ))}
          </div>

          {/* RIGHT: Sticky Monitor */}
          <div className="hidden lg:flex w-1/2 h-[80vh] sticky top-20 items-center justify-center">
             <div className="relative w-full aspect-square max-w-[500px]">
                
                {/* Dynamic Content */}
                {steps.map((step, i) => {
                   // Logic: Show card when scroll is in range
                   const start = i * 0.25;
                   const end = start + 0.25;
                   
                   return (
                     <VisualMonitor 
                        key={step.id} 
                        step={step} 
                        scrollYProgress={scrollYProgress}
                        range={[start, end]}
                     />
                   );
                })}

             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// --- Sub-Component: Text Card (Left) ---
const StepCard = ({ step, i }: { step: typeof steps[0], i: number }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ margin: "-20% 0px -20% 0px" }}
            transition={{ duration: 0.6 }}
            className="group relative pl-0 md:pl-20"
        >
            {/* Timeline Dot */}
            <div className={`absolute left-4 top-2 w-5 h-5 rounded-full border-4 border-[#050505] ${step.bg} hidden md:block z-10 group-hover:scale-125 transition-transform duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)]`} />

            <div className="flex items-center gap-4 mb-4">
                <div className={`p-2 rounded-lg bg-white/5 border border-white/10 ${step.color}`}>
                    <step.icon size={20} />
                </div>
                <span className={`font-mono text-sm uppercase tracking-widest ${step.color}`}>
                    {step.subtitle}
                </span>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-white">
                {step.title}
            </h3>
            <p className="text-lg text-gray-400 leading-relaxed border-l-2 border-white/5 pl-6">
                {step.description}
            </p>

            {/* Mobile Only Visual */}
            <div className="lg:hidden mt-6 w-full h-40 rounded-xl bg-white/5 border border-white/10 relative overflow-hidden flex items-center justify-center">
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-20`} />
                <step.icon size={40} className="text-white relative z-10" />
            </div>
        </motion.div>
    );
};

// --- Sub-Component: Sticky Monitor (Right) ---
const VisualMonitor = ({ step, scrollYProgress, range }: any) => {
    const opacity = useTransform(scrollYProgress, range, [0, 1]);
    const scale = useTransform(scrollYProgress, range, [0.8, 1]);
    const blur = useTransform(scrollYProgress, range, [10, 0]);

    // Active State Logic
    const activeRange = useTransform(scrollYProgress, [range[0], range[1]], [1, 0]);

    return (
        <motion.div 
            style={{ opacity: activeRange }} 
            className="absolute inset-0 flex items-center justify-center"
        >
            <motion.div 
                style={{ scale }}
                className="relative w-full h-full bg-neutral-900/50 backdrop-blur-xl rounded-[2rem] border border-white/10 overflow-hidden flex flex-col items-center justify-center text-center p-10 shadow-2xl"
            >
                {/* Glow Background */}
                <div className={`absolute inset-0 bg-gradient-to-br ${step.gradient} opacity-20 blur-2xl`} />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10" />

                {/* Animated Icon */}
                <div className={`relative w-32 h-32 rounded-3xl ${step.bg} bg-opacity-20 flex items-center justify-center mb-8 border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)]`}>
                    <step.icon size={64} className="text-white" />
                    {/* Ring Animation */}
                    <div className={`absolute inset-0 rounded-3xl border ${step.color} opacity-30 animate-ping`} />
                </div>

                <h4 className="text-3xl font-bold text-white mb-2 relative z-10">{step.subtitle}</h4>
                
                <div className="flex gap-2 mt-6">
                    <div className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white/50" />
                    <div className="h-1.5 w-1.5 rounded-full bg-white/50" />
                </div>

                {/* Corner UI Elements to look like a camera screen */}
                <div className="absolute top-6 left-6 w-2 h-2 border-l border-t border-white/50" />
                <div className="absolute top-6 right-6 w-2 h-2 border-r border-t border-white/50" />
                <div className="absolute bottom-6 left-6 w-2 h-2 border-l border-b border-white/50" />
                <div className="absolute bottom-6 right-6 w-2 h-2 border-r border-b border-white/50" />
                
                <div className="absolute top-6 right-10 text-[10px] font-mono text-red-500 animate-pulse">
                    REC ●
                </div>

            </motion.div>
        </motion.div>
    );
};