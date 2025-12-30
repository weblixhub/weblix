import React, { useState, useRef, useEffect } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Globe, Cpu, Database } from 'lucide-react';
import { Badge } from '../ui/Badge';

// --- Types & Interfaces ---

type Category = 'All' | 'Websites' | 'SaaS Tools' | 'Platforms';

interface Project {
  id: number;
  title: string;
  tag: string; // Display Tag
  type: Category | 'Mixed'; // Logic Tag for Filtering
  url: string;
  img: string;
  color: string; // Brand Color
}

// --- Data Configuration ---
const projects: Project[] = [
  {
    id: 1,
    title: "Burak Drives",
    tag: "Luxury Rental Platform",
    type: "Platforms",
    url: "https://www.burakdrives.com/",
    img: "https://images.unsplash.com/photo-1617788138017-80ad40651399?q=80&w=800&auto=format&fit=crop",
    color: "#F97316" // Orange
  },
  {
    id: 2,
    title: "HA Auto Garage",
    tag: "Service Brand Website",
    type: "Websites",
    url: "https://haautogarage.com/",
    img: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?q=80&w=800&auto=format&fit=crop",
    color: "#EF4444" // Red
  },
  {
    id: 3,
    title: "InvoMate",
    tag: "SaaS Invoicing Tool",
    type: "SaaS Tools",
    url: "https://invomate.vercel.app/",
    img: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop",
    color: "#8B5CF6" // Violet
  },
  {
    id: 4,
    title: "LockVault",
    tag: "Cybersecurity Manager",
    type: "SaaS Tools",
    url: "https://abdullah-coder-302.github.io/LockVault/",
    img: "https://images.unsplash.com/photo-1563986768609-322da13575f3?q=80&w=800&auto=format&fit=crop",
    color: "#06B6D4" // Cyan
  }
];

// --- Components ---

export const ProjectGallery: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  // --- Filter Logic ---
  const filteredProjects = projects.filter(
    (p) => activeCategory === 'All' || p.type === activeCategory
  );

  // --- Portal Physics (Cursor Tracking) ---
  const cursorX = useMotionValue(0);
  const cursorY = useMotionValue(0);
  
  // Smooth springs for fluid lag
  const springConfig = { damping: 20, stiffness: 150, mass: 0.5 };
  const springX = useSpring(cursorX, springConfig);
  const springY = useSpring(cursorY, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    cursorX.set(e.clientX);
    cursorY.set(e.clientY);
  };

  // --- Render ---
  return (
    <section 
      id="work" 
      className="relative bg-carbon-950 py-24 md:py-32 px-6 lg:px-12 w-full overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      
      {/* 1. Header & Capability Control Panel */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
          
          {/* Headline */}
          <div className="space-y-4">
             <Badge>Selected Work</Badge>
             <h2 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tight">
               Ecosystems & <br/>
               <span className="text-transparent bg-clip-text bg-gradient-to-r from-mint-400 to-indigo-400">
                 Digital Platforms.
               </span>
             </h2>
          </div>

          {/* Sub-text Capability Badge */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
             <Layers className="w-4 h-4 text-mint-400" />
             <span className="text-xs font-mono text-slate-300 uppercase tracking-wide">
               Building Tools, Apps & Sites
             </span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-wrap gap-2 md:gap-4 p-1.5 rounded-xl bg-white/5 border border-white/10 w-fit backdrop-blur-md">
           {(['All', 'Websites', 'SaaS Tools', 'Platforms'] as Category[]).map((category) => (
             <button
               key={category}
               onClick={() => setActiveCategory(category)}
               className={`relative px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-300 ${
                 activeCategory === category ? 'text-carbon-950' : 'text-slate-400 hover:text-white'
               }`}
             >
               {activeCategory === category && (
                 <motion.div
                   layoutId="activeFilter"
                   className="absolute inset-0 bg-white rounded-lg shadow-lg"
                   transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                 />
               )}
               <span className="relative z-10">{category}</span>
             </button>
           ))}
        </div>
      </div>

      {/* 2. The Dimensional Project List (Desktop) */}
      <div className="hidden md:flex flex-col max-w-7xl mx-auto relative z-10">
         <AnimatePresence mode='popLayout'>
            {filteredProjects.map((project) => (
               <ProjectRow 
                  key={project.id} 
                  project={project}
                  isHovered={hoveredProject === project.id}
                  isAnyHovered={hoveredProject !== null}
                  onHover={() => setHoveredProject(project.id)}
                  onLeave={() => setHoveredProject(null)}
               />
            ))}
         </AnimatePresence>
      </div>

      {/* 3. The Wow Interaction (The Hover Portal) */}
      <motion.div
        className="fixed top-0 left-0 w-[400px] h-[280px] rounded-2xl overflow-hidden pointer-events-none z-50 hidden md:block border border-white/20 shadow-2xl"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%", // Center on cursor
          translateY: "-50%" 
        }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ 
          scale: hoveredProject ? 1 : 0,
          opacity: hoveredProject ? 1 : 0
        }}
        transition={{ type: "spring", stiffness: 150, damping: 20, mass: 0.8 }}
      >
        <AnimatePresence mode='wait'>
          {hoveredProject && (
             <motion.div
               key={hoveredProject}
               initial={{ opacity: 0, scale: 1.1 }}
               animate={{ opacity: 1, scale: 1 }}
               exit={{ opacity: 0 }}
               transition={{ duration: 0.2 }}
               className="w-full h-full bg-carbon-900 relative"
             >
                {/* Find the image for the hovered project */}
                <img 
                   src={projects.find(p => p.id === hoveredProject)?.img}
                   alt="Project Preview"
                   className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-carbon-950/60 to-transparent" />
                
                {/* Floating Meta Data in Portal */}
                <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
                   <div className="px-2 py-1 bg-white/10 backdrop-blur-md rounded border border-white/10 text-[10px] text-white font-mono uppercase">
                      Live Preview
                   </div>
                </div>
             </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* 4. Mobile View (Stackable Cards) */}
      <div className="md:hidden flex flex-col gap-6">
         <AnimatePresence>
            {filteredProjects.map((project) => (
               <MobileProjectCard key={project.id} project={project} />
            ))}
         </AnimatePresence>
      </div>

    </section>
  );
};

// --- Sub-Component: Desktop Row ---
const ProjectRow = ({ 
  project, 
  isHovered, 
  onHover, 
  onLeave, 
  isAnyHovered 
}: { 
  project: Project;
  isHovered: boolean;
  onHover: () => void;
  onLeave: () => void;
  isAnyHovered: boolean;
}) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ 
        opacity: isAnyHovered ? (isHovered ? 1 : 0.4) : 1,
        y: 0
      }}
      exit={{ opacity: 0, scale: 0.95 }}
      onMouseEnter={onHover}
      onMouseLeave={onLeave}
      className="group relative flex items-center justify-between py-12 border-b border-white/10 cursor-pointer transition-all duration-300"
    >
       <div className="flex items-center gap-8">
          {/* Title */}
          <h3 
            className="text-6xl lg:text-7xl font-display font-bold text-white transition-colors duration-300"
            style={{ color: isHovered ? project.color : '#ffffff' }}
          >
            {project.title}
          </h3>
       </div>

       <div className="flex items-center gap-12">
          {/* Tag Pill */}
          <div className="px-4 py-1.5 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm group-hover:bg-white/10 transition-colors">
             <span className="text-sm font-mono text-slate-300 uppercase tracking-wider">
               {project.tag}
             </span>
          </div>

          {/* Arrow Interaction */}
          <div className="relative w-12 h-12 flex items-center justify-center">
             <ArrowUpRight 
                className="w-8 h-8 text-white transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110" 
             />
          </div>
       </div>
    </motion.div>
  );
};

// --- Sub-Component: Mobile Card ---
const MobileProjectCard = ({ project }: { project: Project }) => {
  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      layout
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="relative block aspect-[4/5] rounded-3xl overflow-hidden group"
    >
       {/* Image Background */}
       <div className="absolute inset-0">
          <img 
            src={project.img} 
            alt={project.title} 
            className="w-full h-full object-cover grayscale-[20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-carbon-950/20 to-carbon-950 opacity-90" />
       </div>

       {/* Content */}
       <div className="absolute inset-0 p-6 flex flex-col justify-end z-10">
          <div className="flex items-center gap-2 mb-3">
             <div className="w-2 h-2 rounded-full" style={{ backgroundColor: project.color }} />
             <span className="text-xs font-mono text-white/80 uppercase tracking-widest border border-white/10 px-2 py-1 rounded bg-black/20 backdrop-blur-md">
               {project.tag}
             </span>
          </div>
          
          <h3 className="text-3xl font-display font-bold text-white mb-4">
             {project.title}
          </h3>

          <div className="flex items-center gap-2 text-sm font-medium text-white">
             <span>View Project</span>
             <ArrowUpRight className="w-4 h-4" />
          </div>
       </div>
    </motion.a>
  );
};
