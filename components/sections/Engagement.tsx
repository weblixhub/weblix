import React, { useState, useRef, useEffect, memo } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Code2, ShoppingBag, Globe, Palette, 
  ArrowRight, Check, ArrowUpRight,
  Zap, TrendingUp, Shield, Layers
} from 'lucide-react';

// --- SERVICE DATA ---
const services = [
  {
    id: 1,
    title: "Web Engineering",
    subtitle: "Next.js & React Development",
    category: "Development",
    desc: "We engineer bespoke digital platforms using the same technology stack powering Netflix, TikTok, and Uber. Lightning-fast, SEO-optimized, and completely secure.",
    longDesc: "No templates. No page builders. Just clean, performant code that ranks higher and converts better.",
    features: [
      { text: "99/100 Speed Score", icon: Zap },
      { text: "SEO Optimized", icon: TrendingUp },
      { text: "Secure & Scalable", icon: Shield },
      { text: "Modern Stack", icon: Layers }
    ],
    stats: [
      { value: "150+", label: "Projects Delivered" },
      { value: "<1s", label: "Load Time" },
      { value: "99%", label: "Client Satisfaction" }
    ],
    icon: Code2,
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-400",
    image: "💻"
  },
  {
    id: 2,
    title: "E-Commerce",
    subtitle: "Shopify Plus & Custom Stores",
    category: "Commerce",
    desc: "Transform your online store into a revenue-generating machine. Every pixel optimized for conversion with seamless payment and logistics integration.",
    longDesc: "From startup stores to enterprise platforms processing millions in revenue.",
    features: [
      { text: "High Conversion", icon: TrendingUp },
      { text: "Cart Recovery", icon: Zap },
      { text: "Payment Gateway", icon: Shield },
      { text: "Logistics Ready", icon: Layers }
    ],
    stats: [
      { value: "$50M+", label: "Revenue Generated" },
      { value: "200+", label: "Stores Built" },
      { value: "340%", label: "Avg. Growth" }
    ],
    icon: ShoppingBag,
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-400",
    image: "🛒"
  },
  {
    id: 3,
    title: "Growth Marketing",
    subtitle: "Performance & Viral Campaigns",
    category: "Marketing",
    desc: "AI-driven targeting on TikTok and Meta to identify your ideal customers. Viral content strategies that lower CPA and fill your sales pipeline.",
    longDesc: "Stop burning budget on ads that don't convert. Start scaling with data.",
    features: [
      { text: "Viral Content", icon: Zap },
      { text: "AI Targeting", icon: TrendingUp },
      { text: "Multi-Platform", icon: Layers },
      { text: "ROI Tracking", icon: Shield }
    ],
    stats: [
      { value: "10K+", label: "Leads Generated" },
      { value: "8.5x", label: "Avg. ROAS" },
      { value: "50M+", label: "People Reached" }
    ],
    icon: Globe,
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-400",
    image: "📈"
  },
  {
    id: 4,
    title: "Brand Identity",
    subtitle: "Visual Design & UI/UX",
    category: "Design",
    desc: "Craft your story visually. Logos, design systems, and cinematic interfaces that build instant trust and make you stand out.",
    longDesc: "Look like a Fortune 500 company. Build credibility before the first conversation.",
    features: [
      { text: "Logo Design", icon: Zap },
      { text: "Brand Guidelines", icon: Layers },
      { text: "UI/UX Design", icon: TrendingUp },
      { text: "Motion Graphics", icon: Shield }
    ],
    stats: [
      { value: "300+", label: "Brands Created" },
      { value: "12", label: "Design Awards" },
      { value: "8+", label: "Years Experience" }
    ],
    icon: Palette,
    color: "#10B981",
    gradient: "from-emerald-500 to-teal-400",
    image: "🎨"
  }
];

// --- ANIMATED TAB INDICATOR ---
const TabIndicator = memo(({ activeIndex }: { activeIndex: number }) => (
  <motion.div
    className="absolute bottom-0 left-0 h-0.5 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full"
    layoutId="tab-indicator"
    initial={false}
    transition={{ type: "spring", stiffness: 400, damping: 30 }}
    style={{ width: `${100 / services.length}%`, left: `${(100 / services.length) * activeIndex}%` }}
  />
));

TabIndicator.displayName = 'TabIndicator';

// --- SERVICE TAB ---
const ServiceTab = memo(({ 
  service, 
  isActive, 
  onClick,
  index
}: { 
  service: typeof services[0];
  isActive: boolean;
  onClick: () => void;
  index: number;
}) => (
  <motion.button
    onClick={onClick}
    className={`
      relative flex-1 flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-3 
      py-4 sm:py-5 px-3 sm:px-6 transition-all duration-300
      ${isActive ? 'text-white' : 'text-gray-500 hover:text-gray-300'}
    `}
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.98 }}
  >
    {/* Icon */}
    <motion.div
      className="relative"
      animate={{ 
        scale: isActive ? 1.1 : 1,
        rotate: isActive ? [0, -10, 10, 0] : 0
      }}
      transition={{ duration: 0.4 }}
    >
      <service.icon 
        size={20} 
        style={{ color: isActive ? service.color : undefined }}
      />
      
      {/* Glow */}
      {isActive && (
        <motion.div
          className="absolute inset-0 blur-lg opacity-50"
          style={{ backgroundColor: service.color }}
          initial={{ scale: 0 }}
          animate={{ scale: 2 }}
          transition={{ duration: 0.3 }}
        />
      )}
    </motion.div>

    {/* Label */}
    <span className="text-xs sm:text-sm font-medium whitespace-nowrap">
      {service.category}
    </span>

    {/* Active Dot - Mobile */}
    <motion.div
      className="sm:hidden absolute -bottom-1 left-1/2 w-1 h-1 rounded-full"
      style={{ backgroundColor: service.color }}
      initial={{ scale: 0, x: '-50%' }}
      animate={{ scale: isActive ? 1 : 0, x: '-50%' }}
      transition={{ duration: 0.2 }}
    />
  </motion.button>
));

ServiceTab.displayName = 'ServiceTab';

// --- STAT CARD ---
const StatCard = memo(({ stat, color, delay }: { 
  stat: { value: string; label: string }; 
  color: string;
  delay: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.5, delay }}
      className="relative group"
    >
      <div 
        className="absolute inset-0 rounded-2xl opacity-20 blur-xl transition-opacity duration-300 group-hover:opacity-40"
        style={{ backgroundColor: color }}
      />
      <div className="relative bg-white/[0.03] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-5 sm:p-6 text-center hover:border-white/[0.12] transition-colors duration-300">
        <motion.div 
          className="text-2xl sm:text-3xl md:text-4xl font-bold mb-1"
          style={{ color }}
          initial={{ scale: 0.5 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 200, delay: delay + 0.1 }}
        >
          {stat.value}
        </motion.div>
        <div className="text-xs sm:text-sm text-gray-500">{stat.label}</div>
      </div>
    </motion.div>
  );
});

StatCard.displayName = 'StatCard';

// --- FEATURE PILL ---
const FeaturePill = memo(({ feature, color, delay }: { 
  feature: { text: string; icon: React.ElementType };
  color: string;
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    animate={{ opacity: 1, x: 0 }}
    exit={{ opacity: 0, x: 20 }}
    transition={{ duration: 0.4, delay }}
    className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/[0.03] border border-white/[0.06] hover:border-white/[0.12] hover:bg-white/[0.05] transition-all duration-300 group"
  >
    <feature.icon 
      size={14} 
      style={{ color }} 
      className="transition-transform duration-300 group-hover:scale-110"
    />
    <span className="text-sm text-gray-300 font-medium">{feature.text}</span>
  </motion.div>
));

FeaturePill.displayName = 'FeaturePill';

// --- SERVICE CONTENT ---
const ServiceContent = memo(({ service }: { service: typeof services[0] }) => (
  <motion.div
    key={service.id}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.3 }}
    className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center"
  >
    {/* Left - Info */}
    <div className="order-2 lg:order-1">
      {/* Category */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-4"
        style={{ 
          backgroundColor: `${service.color}15`,
          border: `1px solid ${service.color}30`
        }}
      >
        <motion.div
          className="w-1.5 h-1.5 rounded-full"
          style={{ backgroundColor: service.color }}
          animate={{ scale: [1, 1.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />
        <span style={{ color: service.color }} className="text-xs font-semibold uppercase tracking-wider">
          {service.category}
        </span>
      </motion.div>

      {/* Title */}
      <motion.h3
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.05 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-2 tracking-tight"
      >
        {service.title}
      </motion.h3>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="text-lg sm:text-xl text-gray-400 mb-6"
      >
        {service.subtitle}
      </motion.p>

      {/* Description */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="text-gray-500 text-base sm:text-lg leading-relaxed mb-4"
      >
        {service.desc}
      </motion.p>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="text-white/80 text-sm sm:text-base font-medium mb-8"
      >
        {service.longDesc}
      </motion.p>

      {/* Features */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.25 }}
        className="flex flex-wrap gap-2 sm:gap-3 mb-8"
      >
        {service.features.map((feat, i) => (
          <FeaturePill 
            key={feat.text} 
            feature={feat} 
            color={service.color}
            delay={0.3 + i * 0.05}
          />
        ))}
      </motion.div>

      {/* CTA */}
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.4 }}
        onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
        className="group flex items-center gap-3 px-6 py-3 rounded-full font-semibold text-white transition-all duration-300 hover:gap-4"
        style={{ 
          background: `linear-gradient(135deg, ${service.color}, ${service.color}CC)`,
          boxShadow: `0 10px 40px -10px ${service.color}50`
        }}
      >
        <span>Start Your Project</span>
        <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" />
      </motion.button>
    </div>

    {/* Right - Visual */}
    <div className="order-1 lg:order-2 relative">
      {/* Main Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="relative"
      >
        {/* Background Glow */}
        <div 
          className="absolute inset-0 rounded-3xl blur-3xl opacity-20"
          style={{ backgroundColor: service.color }}
        />

        {/* Card */}
        <div className="relative bg-gradient-to-br from-white/[0.08] to-white/[0.02] backdrop-blur-xl border border-white/[0.1] rounded-3xl p-6 sm:p-8 overflow-hidden">
          
          {/* Decorative gradient */}
          <div 
            className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-br ${service.gradient} opacity-10 blur-3xl -translate-y-1/2 translate-x-1/2`}
          />

          {/* Large Icon/Emoji */}
          <motion.div
            className="text-6xl sm:text-8xl mb-6 relative z-10"
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {service.image}
          </motion.div>

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3 relative z-10">
            {service.stats.map((stat, i) => (
              <StatCard 
                key={stat.label}
                stat={stat}
                color={service.color}
                delay={0.3 + i * 0.1}
              />
            ))}
          </div>

          {/* Floating Elements */}
          <motion.div
            className="absolute top-4 right-4 w-3 h-3 rounded-full"
            style={{ backgroundColor: service.color }}
            animate={{ 
              scale: [1, 1.5, 1],
              opacity: [0.5, 1, 0.5]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.div
            className="absolute bottom-4 left-4 w-2 h-2 rounded-full"
            style={{ backgroundColor: service.color }}
            animate={{ 
              scale: [1, 1.3, 1],
              opacity: [0.3, 0.7, 0.3]
            }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 0.5 }}
          />
        </div>
      </motion.div>

      {/* Floating Badge */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="absolute -left-4 top-1/4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 hidden lg:flex items-center gap-3"
      >
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${service.color}20` }}
        >
          <Check size={18} style={{ color: service.color }} />
        </div>
        <div>
          <div className="text-white font-semibold text-sm">Premium Quality</div>
          <div className="text-gray-500 text-xs">Enterprise-grade</div>
        </div>
      </motion.div>

      {/* Floating Badge 2 */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.6 }}
        className="absolute -right-4 bottom-1/4 bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl px-4 py-3 hidden lg:flex items-center gap-3"
      >
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${service.color}20` }}
        >
          <Zap size={18} style={{ color: service.color }} />
        </div>
        <div>
          <div className="text-white font-semibold text-sm">Fast Delivery</div>
          <div className="text-gray-500 text-xs">2-4 weeks</div>
        </div>
      </motion.div>
    </div>
  </motion.div>
));

ServiceContent.displayName = 'ServiceContent';

// --- MAIN COMPONENT ---
export const ServiceBreakdown = () => {
  const [activeService, setActiveService] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  // Auto-rotate services
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveService(prev => (prev + 1) % services.length);
    }, 8000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      ref={sectionRef}
      id="services" 
      className="relative py-20 sm:py-28 lg:py-36 bg-[#030303] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <motion.div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full opacity-30 blur-[120px]"
          style={{ backgroundColor: services[activeService].color }}
          animate={{ 
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        />
        <motion.div 
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-purple-500/20 blur-[100px]"
          animate={{ 
            x: [0, -40, 0],
            y: [0, 40, 0]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
        />

        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, white 1px, transparent 1px)`,
            backgroundSize: '40px 40px'
          }}
        />

        {/* Top & Bottom Lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6"
          >
            <div className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 animate-pulse" />
            <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
              Our Expertise
            </span>
          </motion.div>

          {/* Title */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-4"
          >
            <span className="text-white">What We </span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-violet-400 to-pink-400">
              Build
            </span>
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-gray-500 text-base sm:text-lg max-w-2xl mx-auto"
          >
            End-to-end digital solutions that transform ambitious brands into market leaders
          </motion.p>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="relative mb-12 sm:mb-16"
        >
          <div className="flex bg-white/[0.02] backdrop-blur-sm border border-white/[0.06] rounded-2xl p-1 sm:p-1.5 overflow-x-auto">
            {services.map((service, index) => (
              <ServiceTab
                key={service.id}
                service={service}
                isActive={activeService === index}
                onClick={() => setActiveService(index)}
                index={index}
              />
            ))}
          </div>
          
          {/* Progress Bar */}
          <div className="absolute -bottom-4 left-0 right-0 h-1 bg-white/[0.03] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ 
                background: `linear-gradient(90deg, ${services[activeService].color}, ${services[activeService].color}50)`
              }}
              initial={{ width: '0%' }}
              animate={{ width: '100%' }}
              transition={{ duration: 8, ease: "linear" }}
              key={activeService}
            />
          </div>
        </motion.div>

        {/* Content Area */}
        <AnimatePresence mode="wait">
          <ServiceContent 
            key={activeService}
            service={services[activeService]} 
          />
        </AnimatePresence>

        {/* Bottom Navigation Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.6 }}
          className="flex justify-center gap-2 mt-12 sm:mt-16"
        >
          {services.map((service, index) => (
            <button
              key={service.id}
              onClick={() => setActiveService(index)}
              className="group relative p-2"
            >
              <motion.div
                className="w-2 h-2 rounded-full transition-colors duration-300"
                style={{ 
                  backgroundColor: activeService === index ? service.color : 'rgba(255,255,255,0.2)'
                }}
                whileHover={{ scale: 1.5 }}
              />
              {activeService === index && (
                <motion.div
                  layoutId="active-dot"
                  className="absolute inset-0 rounded-full border-2"
                  style={{ borderColor: service.color }}
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
            </button>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="text-center mt-16 sm:mt-20"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors duration-300"
          >
            <span className="text-sm font-medium">Explore all our capabilities</span>
            <ArrowUpRight size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default ServiceBreakdown;