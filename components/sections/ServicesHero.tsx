import React, { useRef, memo, useCallback } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  ArrowRight, ChevronDown, Sparkles, Play,
  Code2, TrendingUp, Zap, Shield, Globe, Palette
} from 'lucide-react';

// --- FLOATING SERVICE ICONS ---
const floatingServices = [
  { icon: Code2, label: "Development", color: "#3B82F6", x: "10%", y: "20%" },
  { icon: Globe, label: "Marketing", color: "#8B5CF6", x: "85%", y: "25%" },
  { icon: Palette, label: "Design", color: "#EC4899", x: "15%", y: "70%" },
  { icon: TrendingUp, label: "Growth", color: "#10B981", x: "80%", y: "65%" },
];

// --- STATS DATA ---
const stats = [
  { value: "500+", label: "Projects Delivered", suffix: "" },
  { value: "98", label: "Client Satisfaction", suffix: "%" },
  { value: "10", label: "Years Experience", suffix: "+" },
  { value: "50", label: "Team Experts", suffix: "+" },
];

// --- TRUST BADGES ---
const trustBadges = [
  "Google Partner",
  "Shopify Plus",
  "Meta Partner",
  "Award Winning"
];

// --- FLOATING ICON COMPONENT ---
const FloatingIcon = memo(({ 
  service, 
  delay 
}: { 
  service: typeof floatingServices[0]; 
  delay: number;
}) => (
  <motion.div
    initial={{ opacity: 0, scale: 0 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ duration: 0.5, delay }}
    className="absolute hidden lg:flex flex-col items-center gap-2 group cursor-pointer"
    style={{ left: service.x, top: service.y }}
  >
    <motion.div
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay }}
      className="relative"
    >
      {/* Glow */}
      <div 
        className="absolute inset-0 rounded-2xl blur-xl opacity-40 group-hover:opacity-60 transition-opacity"
        style={{ backgroundColor: service.color }}
      />
      
      {/* Icon Container */}
      <div 
        className="relative w-14 h-14 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/10 group-hover:border-white/20 transition-all group-hover:scale-110"
        style={{ backgroundColor: `${service.color}15` }}
      >
        <service.icon size={24} style={{ color: service.color }} />
      </div>
    </motion.div>
    
    {/* Label */}
    <span className="text-xs font-medium text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity">
      {service.label}
    </span>
  </motion.div>
));

FloatingIcon.displayName = 'FloatingIcon';

// --- STAT ITEM ---
const StatItem = memo(({ stat, index }: { stat: typeof stats[0]; index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
      className="text-center group"
    >
      <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1 tabular-nums">
        {stat.value}
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">
          {stat.suffix}
        </span>
      </div>
      <div className="text-xs sm:text-sm text-gray-500 font-medium">
        {stat.label}
      </div>
    </motion.div>
  );
});

StatItem.displayName = 'StatItem';

// --- ANIMATED GRADIENT TEXT ---
const GradientText = memo(({ children }: { children: React.ReactNode }) => (
  <span className="relative">
    <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400">
      {children}
    </span>
    {/* Animated underline */}
    <motion.span
      className="absolute -bottom-2 left-0 h-1 bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 rounded-full"
      initial={{ width: 0 }}
      animate={{ width: "100%" }}
      transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
    />
  </span>
));

GradientText.displayName = 'GradientText';

// --- CTA BUTTON ---
const CTAButton = memo(({ 
  primary = false, 
  children, 
  onClick 
}: { 
  primary?: boolean; 
  children: React.ReactNode;
  onClick?: () => void;
}) => (
  <motion.button
    onClick={onClick}
    whileHover={{ scale: 1.02 }}
    whileTap={{ scale: 0.98 }}
    className={`
      group relative px-6 sm:px-8 py-3.5 sm:py-4 rounded-full font-semibold text-sm sm:text-base
      transition-all duration-300 overflow-hidden
      ${primary 
        ? 'bg-white text-black hover:shadow-xl hover:shadow-white/20' 
        : 'bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20'
      }
    `}
  >
    <span className="relative z-10 flex items-center justify-center gap-2">
      {children}
    </span>
    
    {/* Shimmer effect */}
    {primary && (
      <motion.div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-black/10 to-transparent -translate-x-full"
        animate={{ translateX: ["−100%", "100%"] }}
        transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
      />
    )}
  </motion.button>
));

CTAButton.displayName = 'CTAButton';

// --- SCROLL INDICATOR ---
const ScrollIndicator = memo(() => {
  const handleScroll = useCallback(() => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  }, []);

  return (
    <motion.button
      onClick={handleScroll}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1.5 }}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer"
      aria-label="Scroll to explore"
    >
      <span className="text-xs text-gray-500 font-medium group-hover:text-gray-300 transition-colors">
        Scroll to explore
      </span>
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2 group-hover:border-white/40 transition-colors"
      >
        <motion.div
          animate={{ y: [0, 8, 0], opacity: [1, 0.3, 1] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-1 h-2 bg-white/50 rounded-full"
        />
      </motion.div>
    </motion.button>
  );
});

ScrollIndicator.displayName = 'ScrollIndicator';

// --- MAIN HERO COMPONENT ---
export const ServicesHero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });
  
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);

  const handleStartProject = useCallback(() => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleViewWork = useCallback(() => {
    document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-[#030303]"
      aria-label="Services Hero"
    >
      {/* === BACKGROUND === */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Primary gradient orb */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[800px] sm:h-[800px]">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-600/20 via-purple-600/15 to-cyan-600/20 rounded-full blur-[120px]" />
        </div>

        {/* Secondary accent */}
        <div className="absolute top-1/4 right-1/4 w-[300px] h-[300px]">
          <div className="absolute inset-0 bg-cyan-500/10 rounded-full blur-[100px]" />
        </div>

        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: `
              linear-gradient(90deg, #fff 1px, transparent 1px),
              linear-gradient(#fff 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />

        {/* Radial fade */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030303_70%)]" />
      </div>

      {/* === FLOATING SERVICE ICONS === */}
      {floatingServices.map((service, i) => (
        <FloatingIcon key={service.label} service={service} delay={1 + i * 0.15} />
      ))}

      {/* === MAIN CONTENT === */}
      <motion.div 
        style={{ opacity, scale }}
        className="relative z-10 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32"
      >
        <div className="text-center">
          
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6 sm:mb-8"
          >
            <Sparkles size={14} className="text-cyan-400" />
            <span className="text-xs sm:text-sm font-medium text-gray-400">
              Dubai's Premier Digital Agency
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold tracking-tight text-white mb-6 sm:mb-8"
          >
            <span className="block mb-2">We Build</span>
            <GradientText>Digital Excellence</GradientText>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-base sm:text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed"
          >
            High-performance websites, scalable e-commerce, and growth-driven 
            marketing strategies that deliver{' '}
            <span className="text-white font-medium">measurable results</span>.
          </motion.p>

          {/* Feature Pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2 sm:gap-3 mb-8 sm:mb-10"
          >
            {[
              { icon: Zap, text: "Lightning Fast" },
              { icon: Shield, text: "Enterprise Security" },
              { icon: TrendingUp, text: "Growth Focused" }
            ].map((item, i) => (
              <div
                key={item.text}
                className="flex items-center gap-2 px-3 sm:px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06]"
              >
                <item.icon size={14} className="text-cyan-400" />
                <span className="text-xs sm:text-sm text-gray-300 font-medium">{item.text}</span>
              </div>
            ))}
          </motion.div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center mb-16 sm:mb-20"
          >
            <CTAButton primary onClick={handleStartProject}>
              Start Your Project
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </CTAButton>
            
            <CTAButton onClick={handleViewWork}>
              <Play size={16} className="mr-1" />
              View Our Work
            </CTAButton>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8 max-w-3xl mx-auto"
          >
            {stats.map((stat, i) => (
              <StatItem key={stat.label} stat={stat} index={i} />
            ))}
          </motion.div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-16 sm:mt-20 pt-8 border-t border-white/[0.06]"
          >
            <p className="text-xs text-gray-600 mb-4 uppercase tracking-widest">
              Trusted Partners
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-8">
              {trustBadges.map((badge, i) => (
                <motion.span
                  key={badge}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 + i * 0.1 }}
                  className="text-sm sm:text-base text-gray-500 font-medium hover:text-gray-300 transition-colors cursor-default"
                >
                  {badge}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* === SCROLL INDICATOR === */}
      <ScrollIndicator />

      {/* === BOTTOM GRADIENT === */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030303] to-transparent pointer-events-none" />
    </section>
  );
};

export default ServicesHero;