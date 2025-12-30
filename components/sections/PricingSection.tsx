 import React, { useRef } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

// --- Data for the pricing plans ---
const plans = [
  {
    id: 1,
    title: "Launch",
    subtitle: "For Startups & Visionaries",
    price: "$5k+",
    description: "Perfect for launching your MVP or a stunning new marketing site.",
    features: ["Up to 5 Pages", "Responsive Design", "Basic SEO Setup", "CMS Integration"],
    highlight: false
  },
  {
    id: 2,
    title: "Growth",
    subtitle: "For Scaling Businesses",
    price: "$15k+",
    description: "A comprehensive package for businesses ready to dominate their market.",
    features: ["Unlimited Pages", "Advanced Animations", "Custom CMS", "In-depth Analytics", "Priority Support"],
    highlight: true // This will be the featured plan
  },

  {
    id: 3,
    title: "Enterprise",
    subtitle: "For Industry Leaders",
    price: "Custom",
    description: "Bespoke solutions for complex challenges and digital transformation.",
    features: ["SaaS Development", "3D/WebGL Experiences", "API Integrations", "Dedicated Team", "24/7 SLA"],
    highlight: false
  }
];

// --- Sub-Component: The Interactive Pricing Card ---
const PricingCard = ({ plan, index }: { plan: typeof plans[0], index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);

  // 3D Tilt Effect Logic
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
    cardRef.current.style.setProperty('--mouse-x', `${e.clientX - left}px`);
    cardRef.current.style.setProperty('--mouse-y', `${e.clientY - top}px`);
  };

  const handleMouseLeave = () => { mouseX.set(0); mouseY.set(0); };

  const springConfig = { stiffness: 150, damping: 20 };
  const rotateX = useSpring(useTransform(mouseY, [0, 300], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 400], [-10, 10]), springConfig);

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
      variants={{
        hidden: { opacity: 0, y: 50 },
        visible: { opacity: 1, y: 0 },
      }}
      transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
      className={`relative h-full p-8 rounded-3xl border ${plan.highlight ? 'border-cyan-400/50' : 'border-white/10'} 
                 bg-gray-900/60 backdrop-blur-xl shadow-2xl shadow-black/30 group`}
    >
      {/* Interactive Spotlight Glow */}
      <div 
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ background: 'radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), rgba(0, 255, 255, 0.1), transparent)' }}
      />

      <div className="relative z-10 flex flex-col h-full">
        {plan.highlight && (
          <div className="absolute -top-4 right-8 px-3 py-1 text-xs font-semibold text-black bg-cyan-400 rounded-full">
            Most Popular
          </div>
        )}
        <h3 className="text-xl font-semibold text-white">{plan.title}</h3>
        <p className={`mt-2 text-sm ${plan.highlight ? 'text-cyan-300' : 'text-gray-400'}`}>{plan.subtitle}</p>

        <div className="mt-6">
          <span className="text-4xl font-bold text-white">{plan.price}</span>
          <p className="mt-2 text-gray-400 text-sm">{plan.description}</p>
        </div>

        <ul className="mt-8 space-y-4 text-gray-300 flex-grow">
          {plan.features.map((feature, i) => (
            <li key={i} className="flex items-center gap-3">
              <Check className={`w-5 h-5 ${plan.highlight ? 'text-cyan-400' : 'text-green-500'}`} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-10">
          <motion.button 
            className={`w-full py-3 font-semibold rounded-lg transition-all duration-300
                      ${plan.highlight ? 'bg-cyan-500 text-black hover:bg-cyan-400' : 'bg-white/10 text-white hover:bg-white/20'}`}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Get Started
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};


// --- Main Section Component ---
const PricingSection = () => {
  return (
    <section className="relative py-24 md:py-32 bg-black text-white overflow-hidden">
      {/* Background Ambience */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 to-black" />
        {/* Floating particles */}
        {Array.from({ length: 7 }).map((_, i) => (
          <motion.div 
            key={i}
            className="absolute w-1.5 h-1.5 bg-cyan-500 rounded-full"
            initial={{ opacity: 0, x: Math.random() * 100 + 'vw', y: Math.random() * 100 + 'vh' }}
            animate={{ opacity: [0, 0.2, 0], scale: [1, 1.5, 1] }}
            transition={{ duration: 15 + Math.random() * 10, repeat: Infinity, delay: i * 1.5 }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
            <Sparkles className="w-5 h-5 text-purple-300" />
            <span className="text-sm font-medium text-purple-300 uppercase tracking-wider">
              Transparent Pricing
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Find the Perfect Plan
          </h2>
          <p className="text-lg md:text-xl text-gray-400">
            Choose the package that aligns with your vision and budget. Let's build something extraordinary together.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ staggerChildren: 0.1 }}
        >
          {plans.map((plan, index) => (
            <PricingCard key={plan.id} plan={plan} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;