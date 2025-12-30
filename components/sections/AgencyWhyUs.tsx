import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionTemplate, useMotionValue } from 'framer-motion';
import { 
  Zap, 
  Wallet, 
  MessageCircle, 
  Code,
  ShieldCheck,
  TrendingUp 
} from 'lucide-react';

const features = [
  {
    title: "100/100 Google Speed",
    desc: "We code in Next.js (used by Netflix). No slow WordPress templates. Your site loads instantly.",
    icon: Zap,
    color: "text-yellow-400",
    className: "lg:col-span-2"
  },
  {
    title: "Start at 400 AED",
    desc: "Premium quality shouldn't bankrupt you. We offer the best entry prices in Dubai.",
    icon: Wallet,
    color: "text-green-400",
    className: "lg:col-span-1"
  },
  {
    title: "24/7 Local Support",
    desc: "We are in Dubai Silicon Oasis. Real humans, real time. No ticket queues.",
    icon: MessageCircle,
    color: "text-blue-400",
    className: "lg:col-span-1"
  },
  {
    title: "Custom Code Only",
    desc: "Scalable, secure, and hack-proof. We build assets you actually own.",
    icon: Code,
    color: "text-purple-400",
    className: "lg:col-span-2"
  }
];

const FeatureCard = ({ feature }: { feature: typeof features[0] }) => {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  function handleMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
    const { left, top } = currentTarget.getBoundingClientRect();
    mouseX.set(clientX - left);
    mouseY.set(clientY - top);
  }

  return (
    <div
      className={`group relative border border-white/10 bg-neutral-900/50 overflow-hidden rounded-3xl p-8 ${feature.className}`}
      onMouseMove={handleMouseMove}
    >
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
      <div className="relative flex flex-col h-full justify-between">
        <div className={`w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 ${feature.color}`}>
            <feature.icon size={24} />
        </div>
        <div>
            <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
        </div>
      </div>
    </div>
  );
};

export const AgencyWhyUs = () => {
  return (
    <section className="relative py-24 bg-black text-white" id="why-us">
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="mb-16 text-center lg:text-left">
            <h2 className="text-4xl md:text-6xl font-black tracking-tighter">
                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Advantage.</span>
            </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
                <FeatureCard   feature={feature} />
            ))}
        </div>
      </div>
    </section>
  );
};