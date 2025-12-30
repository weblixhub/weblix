import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

// --- Data Types ---
interface Project {
  id: number;
  title: string;
  category: string;
  description: string;
  url: string;
  img: string;
  color: string;
}

// --- Data ---
const projects: Project[] = [
  {
    id: 1,
    title: "Burak Drives",
    category: "Luxury Rental",
    description: "A high-octane booking platform for elite car rentals. Designed for speed, conversion, and visceral impact.",
    url: "https://www.burakdrives.com/",
    img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=1600&auto=format&fit=crop",
    color: "#F97316"
  },
  {
    id: 2,
    title: "HA Auto Garage",
    category: "Premium Care",
    description: "Digital transformation for a high-end auto service center. Trust, transparency, and technical precision.",
    url: "https://haautogarage.com/",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=1600&auto=format&fit=crop",
    color: "#EF4444"
  },
  {
    id: 3,
    title: "InvoMate",
    category: "Smart Fintech",
    description: "Next-gen invoicing dashboard. Simplifying financial complexity with clean, data-rich UI/UX.",
    url: "https://invomate.vercel.app/",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=1600&auto=format&fit=crop",
    color: "#8B5CF6"
  },
  {
    id: 4,
    title: "LockVault",
    category: "Cyber Security",
    description: "Military-grade password protection with a zero-knowledge architecture. Secure. Simple. Solid.",
    url: "https://abdullah-coder-302.github.io/LockVault/",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=1600&auto=format&fit=crop",
    color: "#06B6D4"
  }
];

// --- Sub-Components ---

const DesktopCard = ({ 
  project, 
  isActive, 
  onHover, 
  onLeave, 
  isAnyActive 
}: { 
  project: Project; 
  isActive: boolean; 
  onHover: () => void; 
  onLeave: () => void; 
  isAnyActive: boolean;
}) => {
  return (
    <motion.div
      layout
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      initial={{ flex: 1 }}
      animate={{ 
        flex: isActive ? 4 : isAnyActive ? 0.5 : 1 
      }}
      transition={{ 
        layout: { type: "spring", stiffness: 100, damping: 20 },
        flex: { type: "spring", stiffness: 100, damping: 20 }
      }}
      className="relative h-full overflow-hidden rounded-3xl cursor-pointer border border-white/5 group bg-carbon-900 will-change-[flex]"
    >
      {/* Background Image with Smooth Scale */}
      <motion.div
        className="absolute inset-0 z-0"
        animate={{ scale: isActive ? 1.05 : 1 }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className={`absolute inset-0 bg-carbon-950 transition-opacity duration-500 ease-in-out ${isActive ? 'opacity-20' : 'opacity-60'}`} />
        <img 
          src={project.img} 
          alt={project.title} 
          className="w-full h-full object-cover grayscale transition-all duration-700 ease-out group-hover:grayscale-0"
        />
      </motion.div>

      {/* Content Layer */}
      <div className="relative z-10 h-full p-8 flex flex-col justify-end">
        
        <AnimatePresence mode="popLayout">
          {isActive ? (
            <motion.div
              key="active"
              initial={{ opacity: 0, y: 20, filter: "blur(10px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: 20, filter: "blur(5px)" }}
              transition={{ duration: 0.4, ease: "easeOut", delay: 0.1 }}
              className="space-y-4 max-w-lg will-change-[transform,opacity]"
            >
              <div className="flex items-center gap-3">
                 <div className="w-2 h-2 rounded-full animate-pulse shadow-[0_0_10px_currentColor]" style={{ color: project.color, backgroundColor: project.color }} />
                 <span className="text-xs font-mono uppercase tracking-widest text-white/80">{project.category}</span>
              </div>
              
              <h3 className="text-5xl font-display font-bold text-white leading-[1.1]">
                {project.title}
              </h3>
              
              <p className="text-slate-300 font-light leading-relaxed">
                {project.description}
              </p>

              <motion.a 
                href={project.url} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-3 pt-4 group/btn"
                whileHover={{ x: 5 }}
              >
                <div className="w-12 h-12 rounded-full bg-white text-carbon-950 flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-110 shadow-lg shadow-white/10">
                   <ArrowUpRight className="w-5 h-5" />
                </div>
                <span className="text-white font-medium opacity-0 -translate-x-4 group-hover/btn:opacity-100 group-hover/btn:translate-x-0 transition-all duration-300">View Project</span>
              </motion.a>
            </motion.div>
          ) : (
            <motion.div
              key="inactive"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute bottom-8 left-8 origin-bottom-left -rotate-90 translate-x-full whitespace-nowrap"
            >
               <h3 className="text-3xl font-display font-bold text-white/40 tracking-wider uppercase group-hover:text-white transition-colors duration-500">
                 {project.title}
               </h3>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Gradient Overlay */}
      <div 
        className={`absolute inset-0 bg-gradient-to-t from-carbon-950 via-transparent to-transparent pointer-events-none transition-all duration-500 ${isActive ? 'opacity-90' : 'opacity-60'}`} 
      />
    </motion.div>
  );
};

const MobileCard = ({ project }: { project: Project }) => (
  <motion.div 
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-10%" }}
    transition={{ type: "spring", stiffness: 50, damping: 20 }}
    className="relative h-[450px] w-full rounded-2xl overflow-hidden border border-white/10"
  >
     <div className="absolute inset-0">
       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-carbon-950/20 to-carbon-950 z-10" />
       <img src={project.img} alt={project.title} className="w-full h-full object-cover" />
     </div>
     
     <div className="relative z-20 h-full p-6 flex flex-col justify-end">
        <div className="mb-3 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-carbon-900/40 backdrop-blur-md border border-white/10 w-fit">
           <div className="w-1.5 h-1.5 rounded-full" style={{ background: project.color }} />
           <span className="text-[10px] uppercase tracking-widest text-white/90">{project.category}</span>
        </div>
        <h3 className="text-3xl font-display font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-300 text-sm font-light mb-6 line-clamp-2">{project.description}</p>
        <a 
          href={project.url}
          target="_blank"
          rel="noreferrer"
          className="w-full py-4 rounded-xl bg-white text-carbon-950 font-bold text-center flex items-center justify-center gap-2 active:scale-95 transition-transform"
        >
           Visit Project <ArrowUpRight className="w-4 h-4" />
        </a>
     </div>
  </motion.div>
);

// --- Main Component ---
export const Portfolio: React.FC = () => {
  const [activeId, setActiveId] = useState<number | null>(null);

  return (
    <section id="work" className="relative w-full bg-carbon-950 py-24 md:py-32 px-4 md:px-0 overflow-hidden">
       
       {/* Background Glow */}
       <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-indigo-500/10 blur-[150px] rounded-full pointer-events-none mix-blend-screen" />

       {/* Header */}
       <div className="mb-12 md:mb-16 px-6 lg:px-12 max-w-7xl mx-auto flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="relative z-10">
            <Badge>Selected Works</Badge>
            <h2 className="mt-6 text-4xl md:text-6xl font-display font-bold text-white tracking-tight">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">Collection.</span>
            </h2>
          </div>
          <p className="text-slate-400 max-w-sm text-sm md:text-base font-light relative z-10">
             Explore our latest digital breakthroughs. Each project represents a unique challenge solved with precision engineering.
          </p>
       </div>

       {/* Desktop: Elastic Cinema Gallery */}
       <div className="hidden md:flex h-[75vh] w-full px-6 lg:px-12 gap-4 max-w-[1920px] mx-auto perspective-1000">
         {projects.map((project) => (
           <DesktopCard 
             key={project.id} 
             project={project} 
             isActive={activeId === project.id}
             onHover={() => setActiveId(project.id)}
             onLeave={() => setActiveId(null)}
             isAnyActive={activeId !== null}
           />
         ))}
       </div>

       {/* Mobile: Vertical Stack */}
       <div className="flex md:hidden flex-col gap-6 px-4">
         {projects.map((project) => (
           <MobileCard key={project.id} project={project} />
         ))}
       </div>

       {/* Bottom Decor */}
       <div className="mt-20 flex justify-center opacity-30">
          <div className="h-1 w-32 bg-gradient-to-r from-transparent via-white to-transparent rounded-full" />
       </div>
    </section>
  );
};
