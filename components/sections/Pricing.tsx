import React, { useRef } from 'react';
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion';
import { 
  Check, 
  Sparkles, 
  Zap, 
  Palette, 
  Code2, 
  ArrowRight,
  Timer,
  ShieldCheck
} from 'lucide-react';

// --- DATA: SPECIAL OFFERS ---
const plans = [
  {
    id: 1,
    title: "The Rapid Launch",
    category: "Budget Website",
    oldPrice: "800",
    price: "400",
    description: "Get a professional business presence online in record time. Perfect for startups.",
    features: [
      "1-Page Responsive Design",
      "SEO Optimized Structure",
      "WhatsApp Integration",
      "2-Day Turnaround",
      "Hosting Setup Included"
    ],
    icon: Zap,
    color: "from-emerald-400 to-cyan-500",
    glow: "group-hover:shadow-emerald-500/50",
    button: "bg-emerald-600"
  },
  {
    id: 2,
    title: "Cinematic Custom",
    category: "Code & Animation",
    oldPrice: "2,500",
    price: "1,000",
    description: "Hand-coded, high-performance website with custom animations. No templates.",
    features: [
      "React.js / Next.js Architecture",
      "Custom GSAP Animations",
      "Advanced SEO & Analytics",
      "Bilingual (Arabic/English)",
      "Interactive UI Elements"
    ],
    icon: Code2,
    color: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-500/50",
    button: "bg-violet-600",
    popular: true
  },
  {
    id: 3,
    title: "Growth & Design",
    category: "Marketing + Graphics",
    oldPrice: "700",
    price: "350",
    description: "A complete branding and marketing kickstarter pack to get you noticed.",
    features: [
      "Logo Design & Branding",
      "Social Media Posters",
      "TikTok/Meta Ad Setup",
      "Lead Generation Campaign",
      "Content Strategy"
    ],
    icon: Palette,
    color: "from-pink-500 to-rose-500",
    glow: "group-hover:shadow-pink-500/50",
    button: "bg-pink-600"
  }
];

// --- 3D TILT CARD COMPONENT ---
const PricingCard = ({ plan }: { plan: typeof plans[0] }) => {
  const ref = useRef<HTMLDivElement>(null);

  // 3D Tilt Logic
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });

  function onMouseMove({ clientX, clientY }: React.MouseEvent) {
    if (!ref.current) return;
    const { left, top, width, height } = ref.current.getBoundingClientRect();
    const xPct = (clientX - left) / width - 0.5;
    const yPct = (clientY - top) / height - 0.5;
    x.set(xPct * 20); // Rotation intensity
    y.set(yPct * -20);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{
        rotateY: mouseX,
        rotateX: mouseY,
        transformStyle: "preserve-3d",
      }}
      className="relative h-full"
    >
      <div className={`relative h-full flex flex-col p-8 rounded-3xl bg-neutral-900/80 border border-white/10 backdrop-blur-xl transition-all duration-500 group ${plan.glow} hover:shadow-2xl hover:-translate-y-2`}>
        
        {/* Shine Effect on Hover */}
        <div className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-20 bg-gradient-to-br from-white to-transparent pointer-events-none transition-opacity duration-500" />

        {/* Popular Badge */}
        {plan.popular && (
          <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 text-xs font-bold uppercase tracking-wider text-white shadow-lg z-20">
            <Sparkles size={12} fill="currentColor" /> Best Value
          </div>
        )}

        {/* Card Header */}
        <div className="text-center mb-8 relative z-10" style={{ transform: "translateZ(20px)" }}>
          <div className={`w-14 h-14 mx-auto rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center mb-4 shadow-lg`}>
            <plan.icon size={28} className="text-white" />
          </div>
          <h3 className="text-xl font-bold text-white mb-1">{plan.title}</h3>
          <span className="text-xs font-mono uppercase tracking-widest text-gray-500">{plan.category}</span>
        </div>

        {/* Pricing Area */}
        <div className="text-center mb-8 pb-8 border-b border-white/10 relative z-10" style={{ transform: "translateZ(30px)" }}>
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-gray-500 line-through text-lg decoration-red-500 decoration-2">
              AED {plan.oldPrice}
            </span>
            <span className="px-2 py-0.5 rounded bg-green-500/20 text-green-400 text-xs font-bold border border-green-500/30">
              LIMITED OFFER
            </span>
          </div>
          <div className="flex items-baseline justify-center gap-1">
            <span className="text-sm text-gray-400 font-medium">AED</span>
            <span className="text-6xl font-black text-white tracking-tighter">
              {plan.price}
            </span>
          </div>
          <p className="text-sm text-gray-400 mt-2 max-w-[200px] mx-auto leading-relaxed">
            {plan.description}
          </p>
        </div>

        {/* Features List */}
        <ul className="space-y-4 mb-8 flex-1 relative z-10" style={{ transform: "translateZ(20px)" }}>
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <div className={`mt-0.5 p-0.5 rounded-full bg-gradient-to-br ${plan.color}`}>
                <Check size={10} className="text-white" strokeWidth={4} />
              </div>
              {feature}
            </li>
          ))}
        </ul>

        {/* Button */}
        <button 
          className={`relative z-10 cursor-pointer w-full py-4 rounded-xl font-bold text-white transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] shadow-lg ${plan.button}`}
          style={{ transform: "translateZ(30px)" }}
        >
          <span className="flex items-center justify-center gap-2">
            Claim Offer <ArrowRight size={18} />
          </span>
        </button>

      </div>
    </motion.div>
  );
};

// --- MAIN SECTION ---
export const Pricing = () => {
  return (
    <section className="relative py-32 bg-black text-white overflow-hidden perspective-2000" id="pricing">
      
      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.05]" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[128px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600/20 rounded-full blur-[128px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Animated Banner */}
        <div className="flex justify-center mb-12">
            <motion.div 
                initial={{ y: -20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-red-600/10 border border-red-500/30 text-red-400"
            >
                <Timer size={16} className="animate-pulse" />
                <span className="text-xs font-bold tracking-widest uppercase">
                    Season Premiere Offers Ending Soon
                </span>
            </motion.div>
        </div>

        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
            Production <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-pink-400">Budgets.</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Transparent pricing for the UAE market. No hidden fees.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 px-4">
          {plans.map((plan) => (
            <PricingCard  plan={plan} />
          ))}
        </div>

        {/* Trust Footer */}
        <div className="mt-24 flex flex-col items-center justify-center gap-4 text-center">
            <div className="flex items-center gap-2 text-gray-500 text-sm uppercase tracking-widest">
                <ShieldCheck size={16} />
                <span>100% Satisfaction Guarantee</span>
            </div>
            <p className="text-gray-600 text-xs">
                Prices shown are exclusive of 5% VAT. Terms & Conditions Apply.
            </p>
        </div>

      </div>
    </section>
  );
};