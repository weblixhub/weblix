import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Globe, Cpu, Zap, ShieldCheck } from 'lucide-react';

// --- THE MANIFESTO (SEO OPTIMIZED) ---
const paragraph = "We are Weblix. A digital production house born in Dubai Silicon Oasis. We reject the slow, bloated templates of the past. We believe in speed, cinematic aesthetics, and code that dominates Google rankings. Whether you are a lean startup or a luxury enterprise, we engineer digital experiences that turn visitors into revenue.";

// --- WORD COMPONENT ---
const Word = ({ children, range, progress }: any) => {
  const opacity = useTransform(progress, range, [0.1, 1]);
  const y = useTransform(progress, range, [20, 0]);
  const blur = useTransform(progress, range, ["4px", "0px"]);

  return (
    <span className="relative inline-block mr-2 lg:mr-4 leading-[1.2] lg:leading-[1.1]">
      <motion.span 
        style={{ opacity, y, filter: blur }} 
        className="inline-block transition-colors duration-300 text-white"
      >
        {children}
      </motion.span>
    </span>
  );
};

// --- MAIN COMPONENT ---
  const AgencyVision = () => {
  const element = useRef(null);
  const { scrollYProgress } = useScroll({
    target: element,
    offset: ['start 0.8', 'end 0.6']
  });

  const words = paragraph.split(" ");

  return (
    <section className="relative py-32 bg-black text-white" id="vision">
      
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />
      
      <div className="max-w-[90%] lg:max-w-7xl mx-auto px-4 lg:px-8 relative z-10">
        
        {/* Header Label */}
        <div className="flex items-center gap-4 mb-12 lg:mb-20">
           <div className="h-px w-12 bg-blue-500" />
           <span className="text-blue-500 font-mono text-xs uppercase tracking-[0.3em]">Our Vision</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* LEFT: THE MANIFESTO */}
          <div className="lg:w-2/3">
             <p 
               ref={element} 
               className="text-3xl md:text-5xl lg:text-7xl font-bold tracking-tighter flex flex-wrap"
             >
               {words.map((word, i) => {
                 const start = i / words.length;
                 const end = start + (1 / words.length);
                 return (
                   <Word key={i} range={[start, end]} progress={scrollYProgress}>
                     {word}
                   </Word>
                 );
               })}
             </p>
          </div>

          {/* RIGHT: FLOATING STATS (Trust Signals) */}
          <div className="lg:w-1/3 flex flex-col justify-end">
             <div className="bg-[#111] border border-white/10 rounded-3xl p-8 backdrop-blur-md relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent pointer-events-none" />
                
                <h4 className="text-xl font-bold text-white mb-6">Global Standards. Local Expertise.</h4>
                
                <div className="space-y-6">
                    <FeatureRow icon={Globe} title="HQ: Dubai, UAE" desc="Serving the GCC & Beyond" />
                    <FeatureRow icon={Cpu} title="No-Code Haters" desc="100% Hand-Coded React" />
                    <FeatureRow icon={ShieldCheck} title="Enterprise Grade" desc="Secure & Scalable" />
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};

// Sub-Component: Feature Row
const FeatureRow = ({ icon: Icon, title, desc }: any) => (
    <div className="flex items-center gap-4 group cursor-default">
        <div className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400 group-hover:text-blue-400 group-hover:border-blue-500/30 transition-all">
            <Icon size={20} />
        </div>
        <div>
            <div className="text-sm font-bold text-white group-hover:text-blue-200 transition-colors">{title}</div>
            <div className="text-xs text-gray-500">{desc}</div>
        </div>
    </div>
);

export default AgencyVision