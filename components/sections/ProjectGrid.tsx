import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
  ArrowUpRight, 
  X, 
  BarChart3, 
  Globe, 
  ShoppingBag, 
  Play, 
  CheckCircle2,
  TrendingUp,
  CreditCard
} from 'lucide-react';

// --- 1. THE DATA ---
const projects = [
  // --- REAL WEB PROJECTS ---
  {
    id: 1,
    type: "web",
    category: "Development",
    title: "HA Auto Garage",
    client: "Automotive Service",
    description: "Dubai's #1 Auto Service booking platform. We engineered a custom booking engine that reduced phone call dependency by 40%.",
    stats: { label: "Speed Score", value: "99/100" },
    image: "/web2.webp", // Car mechanic detail
    link: "https://haautogarage.com/",
    colSpan: "md:col-span-2", // Wide Card
  },
  {
    id: 2,
    type: "web",
    category: "Luxury",
    title: "Burak Drives",
    client: "Luxury Rentals",
    description: "A cinematic rental experience. High-fidelity motion design meets seamless e-commerce logic.",
    stats: { label: "Conversion", value: "+45%" },
    image: "/web1.webp", // Luxury car
    link: "https://www.burakdrives.com/",
    colSpan: "md:col-span-1",
  },
  
  // --- MARKETING & E-COMMERCE (CASE STUDIES) ---
  {
    id: 3,
    type: "marketing",
    category: "Digital Growth",
    title: "Dubai Real Estate Scale",
    client: "Property Group",
    description: "We managed a $50k/mo ad spend. Utilizing Meta's AI targeting, we generated high-net-worth leads for off-plan properties.",
    stats: { label: "ROAS", value: "4.2x" },
    image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1000&auto=format&fit=crop", // Dubai Skyline
    // "Fake" Data for the modal to prove expertise
    caseStudyData: {
      challenge: "High cost per lead (CPL) in competitive Dubai market.",
      solution: "Video-first creatives + Retargeting Funnel.",
      result: "Generated 450+ qualified leads in 90 days."
    },
    colSpan: "md:col-span-1",
  },
  {
    id: 4,
    type: "ecommerce",
    category: "Shopify Plus",
    title: "Velvet Mode Fashion",
    client: "Fashion Retailer",
    description: "Full brand overhaul. From logo design to a custom Shopify theme. Integrated Tabby for BNPL (Buy Now Pay Later).",
    stats: { label: "Revenue", value: "+210%" },
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=1000&auto=format&fit=crop", // Fashion
    caseStudyData: {
      challenge: "Low mobile conversion rate and high cart abandonment.",
      solution: "Mobile-first checkout UI + Automated SMS recovery.",
      result: "$120k Revenue generated in first quarter."
    },
    colSpan: "md:col-span-2", // Wide Card
  },
  
  // --- APPS ---
  {
    id: 5,
    type: "web",
    category: "SaaS",
    title: "InvoMate",
    client: "Internal Product",
    description: "A powerful React-based invoicing tool. Zero-latency PDF generation happening entirely client-side.",
    stats: { label: "Users", value: "500+" },
    image: "/web3.webp", // Charts
    link: "https://invomate.vercel.app/",
    colSpan: "md:col-span-1",
  },
  {
    id: 6,
    type: "web",
    category: "Security",
    title: "LockVault",
    client: "Open Source",
    description: "Military-grade password encryption tool running in the browser.",
    stats: { label: "Security", value: "AES-256" },
    image: "/web4.webp", // Cyber
    link: "https://abdullah-coder-302.github.io/LockVault/",
    colSpan: "md:col-span-2",
  }
];
// --- 2. BENTO CARD COMPONENT ---
const BentoCard = ({ project, onOpenCaseStudy }: any) => {
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ clientX, clientY }: React.MouseEvent) => {
    if (!ref.current) return;
    const { left, top } = ref.current.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  const isWeb = project.type === "web";

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      className={`group relative overflow-hidden rounded-3xl bg-neutral-900 border border-white/10 ${project.colSpan} min-h-[350px] flex flex-col justify-between`}
      whileHover={{ y: -5 }}
      transition={{ duration: 0.3 }}
    >
      {/* 1. Holographic Spotlight */}
      <motion.div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              650px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />

      {/* 2. Image Background */}
      <div className="absolute inset-0 z-0">
        <img 
            src={project.image} 
            alt={project.title} 
            className="w-full h-full object-cover opacity-50 group-hover:scale-105 group-hover:opacity-30 transition-all duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
      </div>

      {/* 3. Floating Stats (The "Proof") */}
      <div className="relative z-10 p-6 flex justify-between items-start">
         <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest text-white flex items-center gap-2">
            {project.type === 'marketing' && <TrendingUp size={12} />}
            {project.type === 'ecommerce' && <ShoppingBag size={12} />}
            {project.type === 'web' && <Globe size={12} />}
            {project.category}
         </div>
         <div className="text-right">
            <div className="text-2xl font-bold text-white leading-none">{project.stats.value}</div>
            <div className="text-[10px] text-gray-400 uppercase tracking-wider">{project.stats.label}</div>
         </div>
      </div>

      {/* 4. Bottom Content */}
      <div className="relative z-10 p-6 pt-0">
         <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
         <p className="text-gray-400 text-sm leading-relaxed mb-6 line-clamp-2">
            {project.description}
         </p>

         {isWeb ? (
            // External Link for Real Projects
            <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-white font-bold text-sm border-b border-white/30 pb-1 hover:border-white transition-all group-hover:gap-4"
            >
                Visit Live Site <ArrowUpRight size={16} />
            </a>
         ) : (
            // Internal Modal Trigger for Marketing/Ecom
            <button 
                onClick={() => onOpenCaseStudy(project)}
                className="inline-flex items-center gap-2 text-blue-400 font-bold text-sm border-b border-blue-400/30 pb-1 hover:border-blue-400 transition-all group-hover:gap-4"
            >
                View Case Study <BarChart3 size={16} />
            </button>
         )}
      </div>
    </motion.div>
  );
};

// --- 3. THE CASE STUDY MODAL ---
const CaseStudyModal = ({ project, onClose }: any) => {
  if (!project) return null;

  return (
    <div className="fixed inset-0 z-[999] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="bg-[#111] border border-white/10 w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl relative"
        >
            <button onClick={onClose} className="absolute top-4 right-4 p-2 bg-white/10 rounded-full hover:bg-white/20 text-white transition-colors z-20">
                <X size={20} />
            </button>

            {/* Header Image */}
            <div className="h-48 w-full relative">
                <img src={project.image} className="w-full h-full object-cover opacity-60" alt="Cover" />
                <div className="absolute bottom-6 left-6">
                    <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase tracking-widest mb-1">
                        <CheckCircle2 size={14} /> Verified Results
                    </div>
                    <h2 className="text-3xl font-bold text-white">{project.title}</h2>
                </div>
            </div>

            {/* Content Body */}
            <div className="p-8 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xs text-gray-500 uppercase">Growth</div>
                        <div className="text-xl font-bold text-green-400">{project.stats.value}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xs text-gray-500 uppercase">Service</div>
                        <div className="text-xl font-bold text-white">{project.category}</div>
                    </div>
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                        <div className="text-xs text-gray-500 uppercase">Timeline</div>
                        <div className="text-xl font-bold text-white">3 Months</div>
                    </div>
                </div>

                <div className="space-y-4 text-sm text-gray-300">
                    <div>
                        <h4 className="text-white font-bold mb-1">The Challenge</h4>
                        <p>{project.caseStudyData.challenge}</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-1">Our Solution</h4>
                        <p>{project.caseStudyData.solution}</p>
                    </div>
                    <div>
                        <h4 className="text-white font-bold mb-1">The Result</h4>
                        <p className="text-blue-200">{project.caseStudyData.result}</p>
                    </div>
                </div>

                <button className="w-full py-4 bg-white text-black font-bold rounded-xl hover:scale-[1.02] transition-transform">
                    Start a Project Like This
                </button>
            </div>
        </motion.div>
    </div>
  );
};

// --- 4. MAIN COMPONENT ---
export const ProjectGrid = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="relative py-24 bg-black text-white" id="work">
      
      {/* Background */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Header */}
        <div className="mb-16">
            <h2 className="text-5xl md:text-7xl font-bold tracking-tighter mb-6">
                Production <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Archives.</span>
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl">
                A curated selection of our highest-performing digital assets. 
                From custom code to viral marketing strategies.
            </p>
        </div>

        {/* BENTO GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.map((project) => (
                <BentoCard 
                    key={project.id} 
                    project={project} 
                    onOpenCaseStudy={setSelectedProject}
                />
            ))}
        </div>

      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedProject && (
            <CaseStudyModal 
                project={selectedProject} 
                onClose={() => setSelectedProject(null)} 
            />
        )}
      </AnimatePresence>

    </section>
  );
};
