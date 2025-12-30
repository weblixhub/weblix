import React, { useRef, useState } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
  Zap, 
  Code, 
  TrendingUp, 
  Wallet, 
  ShieldCheck, 
  MessageCircle,
  BarChart3,
  Globe2
} from 'lucide-react';

// --- SEO OPTIMIZED DATA ---
const features = [
  {
    title: "100/100 Google Speed Score",
    description: "We don't use slow WordPress templates. We code in Next.js (used by Netflix & TikTok) to ensure your site loads instantly, boosting your SEO ranking.",
    icon: Zap,
    color: "bg-yellow-500",
    className: "md:col-span-2" // Wide card
  },
  {
    title: "Unbeatable Pricing",
    description: "Dubai's most accessible agency. Websites start from just 400 AED. We believe premium digital presence shouldn't cost a fortune.",
    icon: Wallet,
    color: "bg-emerald-500",
    className: "md:col-span-1" // Square card
  },
  {
    title: "Data-Driven ROI Marketing",
    description: "We don't guess; we track. Our marketing strategies are built on real-time analytics, ensuring every Dirham spent on Ads brings measurable returns.",
    icon: BarChart3,
    color: "bg-blue-500",
    className: "md:col-span-1"
  },
  {
    title: "Custom Code, No Bloat",
    description: "Clean, semantic code that search engines love. Scalable architecture that grows with your business without breaking.",
    icon: Code,
    color: "bg-purple-500",
    className: "md:col-span-2"
  },
  {
    title: "24/7 Dubai Support",
    description: "We are local. Need an urgent change? WhatsApp us directly. No tickets, no waiting. Real humans, real time.",
    icon: MessageCircle,
    color: "bg-green-500",
    className: "md:col-span-3" // Full width card
  }
];

// --- INTERACTIVE SPOTLIGHT CARD ---
const FeatureCard = ({ feature }: { feature: typeof features[0] }) => {
  const divRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ currentTarget, clientX, clientY }: React.MouseEvent) => {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  };

  return (
    <div
      ref={divRef}
      onMouseMove={handleMouseMove}
      className={`relative group border border-white/10 bg-neutral-900/50 rounded-3xl overflow-hidden p-8 ${feature.className}`}
    >
      {/* 1. The Moving Spotlight Gradient */}
      <motion.div
        className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100"
        style={{
          background: useMotionTemplate`
            radial-gradient(
              600px circle at ${mouseX}px ${mouseY}px,
              rgba(255,255,255,0.1),
              transparent 80%
            )
          `,
        }}
      />
      
      {/* 2. Content */}
      <div className="relative z-10 flex flex-col h-full justify-between gap-6">
        <div>
            <div className={`w-12 h-12 rounded-xl ${feature.color} bg-opacity-20 flex items-center justify-center mb-4 border border-white/10`}>
                <feature.icon size={24} className="text-white" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                {feature.description}
            </p>
        </div>
        
        {/* Subtle Decorative Icon in background */}
        <feature.icon 
            size={120} 
            className="absolute -bottom-6 -right-6 text-white/5 transform rotate-12 group-hover:scale-110 group-hover:text-white/10 transition-all duration-500" 
        />
      </div>
    </div>
  );
};

// --- MAIN COMPONENT ---
export const WhyChooseUs = () => {
  return (
    <section className="relative py-32 bg-black text-white" id="why-us">
      
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-blue-900/20 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-blue-400 text-xs font-bold uppercase tracking-widest mb-6"
          >
            <ShieldCheck size={14} /> The Competitive Edge
          </motion.div>
          
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            Why Leading Brands <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
              Cast Weblix.
            </span>
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto text-lg">
            In a city full of agencies, we stand out by combining Hollywood-level visuals with Silicon Valley-level code.
          </p>
        </div>

        {/* The Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {features.map((feature, i) => (
                <FeatureCard   feature={feature} />
            ))}
        </div>

        {/* Bottom Trust Indicators */}
        <div className="mt-20 flex flex-wrap justify-center gap-8 md:gap-16 border-t border-white/10 pt-10">
            <Stat number="99%" label="Client Retention" />
            <Stat number="3x" label="Faster Loading" />
            <Stat number="24/7" label="Local Support" />
            <Stat number="400+" label="Projects Launched" />
        </div>

      </div>
    </section>
  );
};

// --- Simple Stat Component ---
const Stat = ({ number, label }: { number: string, label: string }) => (
    <div className="text-center">
        <div className="text-3xl font-bold text-white mb-1">{number}</div>
        <div className="text-xs text-gray-500 uppercase tracking-wider">{label}</div>
    </div>
);