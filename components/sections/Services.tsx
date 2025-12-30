import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'framer-motion';
import { 
  Code2,       // For Custom Web
  Rocket,      // For Budget/Fast Web
  ShoppingBag, // For E-Commerce
  Megaphone,   // For Marketing
  CheckCircle2,
  ArrowRight,
  PlayCircle
} from 'lucide-react';

// --- DATA: WEBLIX SERVICES (SEO OPTIMIZED) ---
const services = [
  {
    id: 1,
    title: "Custom Cinematic Web",
    category: "Premium Development",
    description: "Dominate your niche with bespoke, hand-coded websites. We use React & Next.js to create high-performance, animated experiences that Google loves. No templates, just pure SEO dominance.",
    features: ["Custom Animations (GSAP/Framer)", "99+ Google Speed Score", "Advanced SEO Architecture"],
    color: "bg-blue-600",
    gradient: "from-blue-600 to-indigo-900",
    icon: Code2,
    image: "/ser1.webp"
  },
  {
    id: 2,
    title: "Rapid Launch Websites",
    category: "Budget Friendly",
    description: "Get a professional, mobile-responsive website starting at just 400 AED. Perfect for startups and small businesses who need a premium look without the agency price tag.",
    features: ["Starts from 400 AED", "SEO-Ready Structure", "48-Hour Turnaround"],
    color: "bg-emerald-600",
    gradient: "from-emerald-600 to-teal-900",
    icon: Rocket,
    image: "/ser2.webp"
  },
  {
    id: 3,
    title: "Global E-Commerce",
    category: "Shopify & Retail",
    description: "Scale your store on Shopify, Amazon, and Etsy. We build high-converting storefronts, optimize product listings, and set up automated sales funnels to maximize your ROI.",
    features: ["Shopify Store Design", "Amazon FBA Setup", "Payment Gateway Integration"],
    color: "bg-pink-600",
    gradient: "from-pink-600 to-rose-900",
    icon: ShoppingBag,
    image: "/ser3.webp"
  },
  {
    id: 4,
    title: "Viral Performance Ads",
    category: "Digital Marketing",
    description: "Stop burning money on ads that don't convert. We run targeted campaigns on TikTok, Facebook, and Instagram designed to lower your CPC and explode your leads.",
    features: ["TikTok & Reels Creatives", "Facebook/Meta Ads Manager", "Lead Gen & Retargeting"],
    color: "bg-violet-600",
    gradient: "from-violet-600 to-purple-900",
    icon: Megaphone,
    image: "/ser4.webp"
  }
];

// --- CARD COMPONENT ---
const Card = ({ 
  i, 
  service, 
  progress, 
  range, 
  targetScale 
}: { 
  i: number; 
  service: typeof services[0]; 
  progress: MotionValue<number>; 
  range: number[]; 
  targetScale: number;
}) => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start end', 'start start']
  });

  // Animation logic
  const imageScale = useTransform(scrollYProgress, [0, 1], [2, 1]);
  const scale = useTransform(progress, range, [1, targetScale]);
  
  return (
    <div ref={container} className="h-screen flex items-center justify-center sticky top-0 px-4">
      <motion.div 
        style={{ 
          scale, 
          top: `calc(-5vh + ${i * 25}px)` // Creates the "Stacking" effect
        }} 
        className="flex flex-col md:flex-row relative w-full max-w-5xl h-[70vh] md:h-[500px] bg-neutral-900 border border-white/10 rounded-3xl overflow-hidden shadow-2xl origin-top transform-gpu"
      >
          
          {/* Left: Content Side */}
          <div className="w-full md:w-1/2 p-6 md:p-12 flex flex-col justify-between relative z-20">
            <div>
              <div className="flex items-center gap-3 mb-6">
                 <div className={`p-2 rounded-lg ${service.color} bg-opacity-20`}>
                    <service.icon size={20} className="text-white" />
                 </div>
                 <span className="text-xs md:text-sm font-mono uppercase tracking-widest text-gray-400">
                   Episode 0{i + 1} • {service.category}
                 </span>
              </div>
              
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-4 leading-tight">
                {service.title}
              </h2>
              <p className="text-gray-400 leading-relaxed text-sm md:text-base line-clamp-4 md:line-clamp-none">
                {service.description}
              </p>

              {/* Feature List */}
              <div className="mt-6 md:mt-8 space-y-2 md:space-y-3">
                {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs md:text-sm text-gray-300">
                        <CheckCircle2 size={16} className="text-emerald-500 shrink-0" />
                        {feature}
                    </div>
                ))}
              </div>
            </div>

            <button className="group mt-8 flex items-center gap-2 text-white font-semibold text-sm md:text-base w-fit">
              <span className="border-b border-transparent group-hover:border-white transition-all">
                View Details
              </span>
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          {/* Right: Visual Side (The Interactive Part) */}
          <div className="w-full md:w-1/2 relative h-[250px] md:h-full overflow-hidden bg-black">
              <motion.div
                className="w-full h-full relative cursor-pointer"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              >
                {/* 1. Dynamic Gradient Overlay (Using Service Color) */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-60 z-10 mix-blend-overlay`} />
                
                {/* 2. Image */}
                <motion.img
                  style={{ scale: imageScale }}
                  src={service.image}
                  alt={service.title}
                  loading="lazy"
                  className="w-full h-full object-cover grayscale opacity-80"
                />

                {/* 3. Play Button Interaction */}
                <motion.div
                  className="absolute inset-0 z-20 flex items-center justify-center"
                  initial={{ opacity: 0.8 }}
                  whileHover={{ opacity: 1, scale: 1.1 }}
                >
                  <div className="relative group">
                    <div className="bg-white/10 backdrop-blur-md border border-white/20 p-5 rounded-full shadow-lg group-hover:bg-white/20 transition-all">
                       <PlayCircle size={48} className="text-white" />
                    </div>
                    {/* Ripple Ring */}
                    <div className="absolute inset-0 border border-white/30 rounded-full animate-ping opacity-50" />
                  </div>
                </motion.div>
              </motion.div>
          </div>

      </motion.div>
    </div>
  );
};

// --- MAIN COMPONENT ---
export const Services = () => {
  const container = useRef(null);
  const { scrollYProgress } = useScroll({
    target: container,
    offset: ['start start', 'end end']
  });

  return (
    <section ref={container} className="bg-black relative font-sans" id="services">
      
      {/* Intro Header */}
      <div className="h-[40vh] md:h-[50vh] flex flex-col items-center justify-center text-center px-4">
         <div className="inline-block px-3 py-1 mb-4 border border-blue-500/30 rounded-full bg-blue-500/10 backdrop-blur-sm">
            <span className="text-blue-400 font-mono text-xs uppercase tracking-[0.2em] animate-pulse">
                Now Streaming
            </span>
         </div>
         <h1 className="text-4xl md:text-7xl font-bold text-white mb-6 tracking-tight">
            Our Services
         </h1>
         <p className="text-gray-400 max-w-lg text-sm md:text-base">
            Scroll down to explore the episodes of digital transformation.
         </p>
         <div className="mt-8 w-px h-24 bg-gradient-to-b from-blue-500 to-transparent opacity-50" />
      </div>

      {/* The Stack */}
      <div className="relative pb-[10vh]"> 
        {services.map((service, i) => {
          // Calculate scale for the stacking effect
          const targetScale = 1 - ((services.length - i) * 0.05);
          return (
            <Card
               i={i}
              service={service}
              progress={scrollYProgress}
              range={[i * 0.25, 1]}
              targetScale={targetScale}
            />
          );
        })}
      </div>

      {/* Outro */}
      <div className="h-[20vh] bg-black flex items-center justify-center">
         <p className="text-neutral-700 text-sm font-mono uppercase tracking-widest">End of Season 1</p>
      </div>

    </section>
  );
};