import React, { useState } from "react";
import { ArrowUpRight, Globe, Shield, Zap, Layers, ChevronRight } from "lucide-react";

// --- DATA ---
const projects = [
  {
    id: 1,
    title: "Burak Drives",
    category: "Luxury Platform",
    image: "/web1.webp",
    desc: "A high-performance rental platform increasing bookings by 200%.",
    link: "https://www.burakdrives.com/",
    color: "#F97316", // Orange
    icon: Zap
  },
  {
    id: 2,
    title: "HA Auto Garage",
    category: "Service Brand",
    image: "/web2.webp",
    desc: "Premium digital presence for elite automotive care.",
    link: "https://haautogarage.com/",
    color: "#EF4444", // Red
    icon: Layers
  },
  {
    id: 3,
    title: "InvoMate",
    category: "Fintech SaaS",
    image: "/web3.webp",
    desc: "Next-gen invoicing tool handling 10k+ transactions.",
    link: "https://invomate.vercel.app/",
    color: "#8B5CF6", // Violet
    icon: Globe
  },
  {
    id: 4,
    title: "LockVault",
    category: "Cyber Security",
    image: "/web4.webp",
    desc: "Zero-knowledge encryption architecture for total security.",
    link: "https://abdullah-coder-302.github.io/LockVault/",
    color: "#06B6D4", // Cyan
    icon: Shield
  },
];
const CinematicPortfolio = () => {
  const [activeId, setActiveId] = useState(1);

  return (
    <section className="relative py-24 bg-[#050505] overflow-hidden" id="work">
      
      {/* HEADER */}
      <div className="container mx-auto px-4 mb-12 flex flex-col md:flex-row items-end justify-between gap-6">
        <div>
           <span className="text-indigo-500 font-mono text-xs uppercase tracking-widest mb-2 block">
              // Selected Works
           </span>
           <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
              Our <span className="text-gray-500">Creations.</span>
           </h2>
        </div>
        <div className="hidden md:block h-px flex-1 bg-white/10 mx-8 mb-4"></div>
        <p className="text-gray-400 text-sm md:text-base max-w-xs mb-1">
           Explore our recent high-impact deployments.
        </p>
      </div>

      {/* 🚀 HIGH PERFORMANCE ACCORDION */}
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row h-[800px] md:h-[600px] w-full gap-2 md:gap-4">
          
          {projects.map((project) => {
            const isActive = activeId === project.id;
            
            return (
              <div
                key={project.id}
                onMouseEnter={() => setActiveId(project.id)}
                onClick={() => setActiveId(project.id)} // For mobile tap
                className={`
                  relative overflow-hidden rounded-2xl cursor-pointer
                  transition-[flex] duration-700 ease-[cubic-bezier(0.25,0.1,0.25,1)] will-change-[flex]
                  ${isActive ? "flex-[4]" : "flex-[1]"}
                  group border border-white/5
                `}
              >
                
                {/* BACKGROUND IMAGE (GPU ACCELERATED) */}
                <div className="absolute inset-0 w-full h-full">
                  <div className={`absolute inset-0 bg-[#0a0a0a] z-0`} /> {/* Placeholder */}
                  <img
                    src={project.image}
                    alt={project.title}
                    className={`
                      absolute inset-0 w-full h-full object-cover
                      transition-all duration-1000 ease-out will-change-transform
                      ${isActive ? "opacity-100 scale-100 grayscale-0" : "opacity-60 scale-110 grayscale-[100%]"}
                    `}
                  />
                  {/* Overlay Gradient */}
                  <div className={`
                    absolute inset-0 transition-opacity duration-500
                    bg-gradient-to-b from-black/0 via-black/20 to-black/90
                    ${isActive ? "opacity-90" : "opacity-60 hover:opacity-80"}
                  `} />
                </div>

                {/* CONTENT WRAPPER */}
                <div className="absolute inset-0 p-6 md:p-10 flex flex-col justify-end z-20">
                  
                  {/* INACTIVE STATE (Vertical Text) */}
                  <div className={`
                    absolute bottom-10 left-1/2 -translate-x-1/2 md:translate-x-0 md:left-8 
                    transition-all duration-500 delay-100
                    ${isActive ? "opacity-0 translate-y-10 pointer-events-none" : "opacity-100 translate-y-0"}
                  `}>
                    <h3 className="text-xl font-bold text-white/70 whitespace-nowrap md:-rotate-90 tracking-widest uppercase">
                      {project.title}
                    </h3>
                  </div>

                  {/* ACTIVE STATE (Full Details) */}
                  <div className={`
                    w-full transition-all duration-500 delay-100
                    ${isActive ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8 absolute bottom-0 pointer-events-none"}
                  `}>
                    
                    {/* Badge */}
                    <div 
                      className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/10 mb-4"
                      style={{ borderColor: `${project.color}40` }}
                    >
                      <project.icon size={14} style={{ color: project.color }} />
                      <span className="text-xs font-bold uppercase tracking-wider text-white">
                        {project.category}
                      </span>
                    </div>

                    {/* Title & Desc */}
                    <h3 className="text-3xl md:text-5xl font-bold text-white mb-2 leading-tight">
                      {project.title}
                    </h3>
                    <p className="text-gray-300 text-sm md:text-lg max-w-md mb-8 leading-relaxed">
                      {project.desc}
                    </p>

                    {/* Button */}
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 group/btn"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="h-12 w-12 rounded-full bg-white flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-110 group-active/btn:scale-95">
                        <ArrowUpRight className="text-black w-5 h-5" />
                      </div>
                      <span className="text-white font-medium text-sm group-hover/btn:translate-x-2 transition-transform">
                        Visit Live Site
                      </span>
                    </a>

                  </div>
                </div>

                {/* COLOR GLOW BAR (Bottom Accent) */}
                <div 
                  className={`absolute bottom-0 left-0 h-1 transition-all duration-700 ease-out`}
                  style={{ 
                    width: isActive ? "100%" : "0%", 
                    backgroundColor: project.color 
                  }} 
                />

              </div>
            );
          })}
          
        </div>
      </div>
    </section>
  );
};

export default CinematicPortfolio;
