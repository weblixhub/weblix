import React, { useState, useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring, AnimatePresence } from 'framer-motion';
import { 
  Code2, Palette, TrendingUp, ShoppingBag, 
  ArrowUpRight, Star, Zap, Award, 
  Linkedin, Twitter, Globe, Sparkles
} from 'lucide-react';

// --- DATA ---
const team = [
  {
    id: 1,
    role: "Lead Architect",
    name: "Abdullah & Co.",
    tagline: "System Design & Scalability",
    description: "Architecting high-performance Next.js applications that handle millions of requests without breaking a sweat.",
    skills: ["Next.js", "AWS", "TypeScript"],
    stats: { projects: "150+", exp: "8 Yrs" },
    icon: Code2,
    color: "#3B82F6",
    gradient: "from-blue-600 to-cyan-500",
    avatar: "A"
  },
  {
    id: 2,
    role: "Creative Director",
    name: "Design Unit",
    tagline: "UI/UX & Motion",
    description: "Crafting pixel-perfect interfaces that blend aesthetic beauty with behavioral psychology.",
    skills: ["Figma", "Spline", "Motion"],
    stats: { projects: "200+", exp: "6 Yrs" },
    icon: Palette,
    color: "#EC4899",
    gradient: "from-pink-600 to-rose-500",
    avatar: "D"
  },
  {
    id: 3,
    role: "Growth Lead",
    name: "Marketing Ops",
    tagline: "Viral Strategy & ROI",
    description: "Data-driven marketing that lowers CPA and scales revenue through viral creative strategies.",
    skills: ["TikTok Ads", "Meta", "SEO"],
    stats: { projects: "300+", exp: "7 Yrs" },
    icon: TrendingUp,
    color: "#8B5CF6",
    gradient: "from-violet-600 to-purple-500",
    avatar: "M"
  },
  {
    id: 4,
    role: "E-Com Specialist",
    name: "Retail Division",
    tagline: "Shopify Scaling",
    description: "Building automated e-commerce empires with optimized checkout flows and global logistics.",
    skills: ["Shopify", "CRO", "Logistics"],
    stats: { projects: "100+", exp: "5 Yrs" },
    icon: ShoppingBag,
    color: "#10B981",
    gradient: "from-emerald-600 to-teal-500",
    avatar: "R"
  }
];

// --- 3D TILT CARD COMPONENT ---
const NexusCard = ({ member }: { member: typeof team[0] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse Physics
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = ref.current!.getBoundingClientRect();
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
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateY: useMotionTemplate`${mouseX}deg`,
        rotateX: useMotionTemplate`${mouseY}deg`, // Inverted in css if needed
        transformStyle: "preserve-3d",
      }}
      className="group relative h-full w-full perspective-1000"
    >
      <div className={`relative h-full flex flex-col p-8 rounded-[2.5rem] bg-[#0A0A0A] border border-white/10 overflow-hidden transition-all duration-500 hover:shadow-2xl hover:border-white/20`}>
        
        {/* 1. Dynamic Background Glow */}
        <div className={`absolute inset-0 bg-gradient-to-br ${member.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500 pointer-events-none`} />
        
        {/* 2. Avatar & Header */}
        <div className="flex justify-between items-start mb-6 relative z-10" style={{ transform: "translateZ(20px)" }}>
           <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-3xl font-bold text-white bg-gradient-to-br ${member.gradient} shadow-lg shadow-${member.color}/20 group-hover:scale-110 transition-transform duration-500`}>
              {member.avatar}
           </div>
           
           <div className="flex gap-2">
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer">
                 <Linkedin size={16} />
              </div>
              <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-colors cursor-pointer">
                 <Twitter size={16} />
              </div>
           </div>
        </div>

        {/* 3. Role & Name */}
        <div className="relative z-10 mb-6" style={{ transform: "translateZ(30px)" }}>
           <h3 className="text-2xl font-bold text-white mb-1 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-400 transition-all">
              {member.role}
           </h3>
           <p className={`text-xs font-bold uppercase tracking-widest text-transparent bg-clip-text bg-gradient-to-r ${member.gradient}`}>
              {member.tagline}
           </p>
        </div>

        {/* 4. Description */}
        <p className="text-gray-400 text-sm leading-relaxed mb-8 h-[60px]" style={{ transform: "translateZ(20px)" }}>
           {member.description}
        </p>

        {/* 5. Expanding Stats (The "Interactive" Part) */}
        <div className="mt-auto relative z-10" style={{ transform: "translateZ(40px)" }}>
           <div className="flex items-center justify-between p-4 rounded-2xl bg-white/5 border border-white/5 group-hover:bg-white/10 transition-colors">
              <div className="text-center">
                 <div className="text-xl font-bold text-white">{member.stats.projects}</div>
                 <div className="text-[10px] text-gray-500 uppercase">Projects</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="text-center">
                 <div className="text-xl font-bold text-white">{member.stats.exp}</div>
                 <div className="text-[10px] text-gray-500 uppercase">Experience</div>
              </div>
              <div className="w-px h-8 bg-white/10" />
              <div className="flex items-center gap-1 text-yellow-500">
                 <Star size={16} fill="currentColor" />
                 <span className="font-bold text-white">5.0</span>
              </div>
           </div>
        </div>

      </div>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
export const Team = () => {
  return (
    <section className="relative py-24 bg-black text-white overflow-hidden" id="team">
      
      {/* Background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
              <Sparkles size={12} className="text-yellow-400" /> Talent Network
           </div>
           <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-4">
              The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Producers.</span>
           </h2>
           <p className="text-gray-400 max-w-xl mx-auto">
              A collective of senior architects and creatives. No juniors, no outsourcing.
           </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
           {team.map((member) => (
              <div key={member.id} className="h-[450px]">
                 <NexusCard member={member} />
              </div>
           ))}
        </div>

        {/* TRUST BADGE FOOTER */}
        <div className="mt-20 flex justify-center gap-12 opacity-40 grayscale hover:grayscale-0 transition-all duration-500">
           <div className="flex items-center gap-2 text-xl font-bold"><Award /> Awwwards</div>
           <div className="flex items-center gap-2 text-xl font-bold"><Zap /> Clutch Leader</div>
           <div className="flex items-center gap-2 text-xl font-bold"><Globe /> Google Partner</div>
        </div>

      </div>
    </section>
  );
};

export default Team;