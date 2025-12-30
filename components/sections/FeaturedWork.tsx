import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, ArrowUpRight } from 'lucide-react';
import { Badge } from '../ui/Badge';

// --- Project Data ---
const projects = [
  {
    id: 1,
    title: "HAA Auto Garage",
    category: "Automotive & Service",
    description: "A premium digital presence for a high-end auto service center, focusing on trust, luxury, and service clarity.",
    url: "https://haautogarage.com/",
    // Using a high-end garage aesthetic image to represent the site
    image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Burak Drives",
    category: "Professional Coaching",
    description: "Personal brand and booking platform for a professional driving instructor, optimized for conversion and scheduling.",
    url: "https://www.burakdrives.com/",
    // Using a modern driving/cockpit aesthetic
    image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Invomate",
    category: "Fintech SaaS Platform",
    description: "A sleek, dashboard-centric interface for a modern invoicing and financial management tool.",
    url: "https://invomate.vercel.app/",
    // Using a clean dashboard/tech aesthetic
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"
  }
];

// --- 3D Project Card Component ---
const ProjectCard = ({ project, index }: { project: typeof projects[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);

  // Mouse tilt logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 150, damping: 20 });
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 150, damping: 20 });
  const scale = useSpring(useTransform(y, [-0.5, 0.5], [1, 1.03]), { stiffness: 150, damping: 20 });
  
  // Glare effect
  const glareX = useTransform(x, [-0.5, 0.5], ["0%", "100%"]);
  const glareY = useTransform(y, [-0.5, 0.5], ["0%", "100%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
      style={{
        rotateX,
        rotateY,
        scale,
        transformStyle: "preserve-3d",
      }}
      className="group relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-[4/5] perspective-1000 cursor-pointer"
    >
      {/* Card Container */}
      <div className="absolute inset-0 rounded-3xl overflow-hidden bg-carbon-900 border border-white/10 shadow-2xl transition-all duration-500 group-hover:border-mint-500/50 group-hover:shadow-[0_0_30px_rgba(0,224,165,0.1)]">
        
        {/* Image Background */}
        <div className="absolute inset-0 z-0">
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale-[30%] group-hover:grayscale-0 will-change-transform"
            loading="lazy"
          />
          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-carbon-950 via-carbon-950/60 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-80" />
        </div>

        {/* Content Layer (Floating) */}
        <div 
          className="absolute inset-0 z-20 p-8 flex flex-col justify-end"
          style={{ transform: "translateZ(30px)" }}
        >
          {/* Top Badge (Hidden initially, shown on hover/default) */}
          <div className="absolute top-8 left-8">
            <div className="px-3 py-1 rounded-full bg-black/50 border border-white/10 backdrop-blur-md flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-mint-500 animate-pulse" />
              <span className="text-[10px] uppercase tracking-widest text-white/80 font-medium">Live Project</span>
            </div>
          </div>

          <motion.div 
            className="space-y-4"
            style={{ transform: "translateZ(20px)" }}
          >
             <div>
               <p className="text-mint-400 text-xs font-bold tracking-widest uppercase mb-2">{project.category}</p>
               <h3 className="text-3xl font-display font-bold text-white leading-tight group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-slate-300 transition-all">
                 {project.title}
               </h3>
             </div>
             
             <p className="text-slate-300 text-sm leading-relaxed line-clamp-3 opacity-80 group-hover:opacity-100 transition-opacity">
               {project.description}
             </p>

             <div className="pt-4">
               <a 
                 href={project.url} 
                 target="_blank" 
                 rel="noopener noreferrer"
                 className="inline-flex items-center gap-2 text-sm font-medium text-white group-hover:text-mint-400 transition-colors"
               >
                 <span>View Experience</span>
                 <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-mint-500/20 transition-all duration-300">
                    <ArrowUpRight className="w-4 h-4" />
                 </div>
               </a>
             </div>
          </motion.div>
        </div>

        {/* Glare Effect Overlay */}
        <motion.div 
          className="absolute inset-0 z-30 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 mix-blend-overlay"
          style={{
             background: useMotionTemplate`radial-gradient(
               circle at ${glareX} ${glareY}, 
               rgba(255,255,255,0.15), 
               transparent 80%
             )`
          }}
        />
      </div>
    </motion.div>
  );
};

// --- Helper for Template Literals in Framer Motion ---
import { useMotionTemplate } from 'framer-motion';

export const FeaturedWork: React.FC = () => {
  return (
    <section id="work" className="relative py-32 px-6 lg:px-8 max-w-7xl mx-auto">
      
      {/* Section Background Ambient Light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-mint-500/5 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Header */}
      <div className="relative z-10 flex flex-col items-center text-center mb-20">
        <Badge>Selected Projects</Badge>
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          viewport={{ once: true }}
          className="mt-6 text-4xl md:text-5xl lg:text-6xl font-display font-semibold text-white tracking-tight"
        >
          Crafted for the <span className="text-mint-400">Real World.</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-4 text-slate-400 text-lg max-w-2xl font-light"
        >
          A curated selection of our recently deployed digital experiences.
        </motion.p>
      </div>

      {/* Projects Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12 perspective-2000">
        {projects.map((project, index) => (
          <div key={project.id} className={index === 1 ? "lg:mt-16" : ""}>
             <ProjectCard project={project} index={index} />
          </div>
        ))}
      </div>

      {/* Bottom Decoration */}
      <div className="mt-32 w-full h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

    </section>
  );
};
