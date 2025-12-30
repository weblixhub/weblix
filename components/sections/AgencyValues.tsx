import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, useInView, useSpring, useTransform, useMotionValue } from 'framer-motion';
import {
  Target, Rocket, Cpu, Shield,
  Zap, Sparkles, Code, Globe,
  ArrowRight, CheckCircle, Layers, Cpu as CpuIcon
} from 'lucide-react';
import { useNavigate } from "react-router-dom";


// --- PERFORMANCE OPTIMIZED GRADIENT BACKGROUND ---
const GradientBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Main gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950" />

      {/* Animated gradient orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(to right, #888 1px, transparent 1px),
                           linear-gradient(to bottom, #888 1px, transparent 1px)`,
          backgroundSize: '50px 50px',
        }}
      />
    </div>
  );
};

// --- FLOATING ELEMENTS FOR INTERACTIVITY ---
const FloatingElements = () => {
  const elements = [
    { icon: Code, color: 'text-blue-400', size: 'w-6 h-6', delay: 0 },
    { icon: Globe, color: 'text-green-400', size: 'w-5 h-5', delay: 1 },
    { icon: Layers, color: 'text-purple-400', size: 'w-7 h-7', delay: 2 },
    { icon: CpuIcon, color: 'text-cyan-400', size: 'w-6 h-6', delay: 3 },
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {elements.map((Element, index) => (
        <motion.div
          key={index}
          className={`absolute ${Element.color}`}
          style={{
            left: `${20 + (index * 20)}%`,
            top: `${30 + (index * 15)}%`,
          }}
          animate={{
            y: [0, -20, 0],
            x: [0, 10, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 8 + index * 2,
            repeat: Infinity,
            ease: "easeInOut",
            delay: index * 0.5,
          }}
        >
          <Element.icon className={`${Element.size} opacity-30`} />
        </motion.div>
      ))}
    </div>
  );
};

// --- INTERACTIVE CARD COMPONENT ---
const FeatureCard = ({
  title,
  description,
  icon: Icon,
  index,
  color
}: {
  title: string;
  description: string;
  icon: any;
  index: number;
  color: string;
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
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
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="relative"
    >
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
        }}
        whileHover={{ scale: 1.02 }}
        className="relative bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 
                  cursor-pointer overflow-hidden group transition-all duration-300 
                  hover:border-white/20 shadow-lg hover:shadow-xl"
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent"
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />

        {/* Glow effect */}
        <div
          className="absolute -inset-4 opacity-0 group-hover:opacity-30 blur-xl transition-opacity duration-500 pointer-events-none"
          style={{ background: `radial-gradient(circle at 50% 50%, ${color}40, transparent 70%)` }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Icon */}
          <div className="mb-4">
            <div className={`inline-flex p-3 rounded-xl bg-white/5 border border-white/10 
                           group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300`}>
              <Icon className="w-6 h-6" style={{ color }} />
            </div>
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-3">
            {title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm leading-relaxed mb-4">
            {description}
          </p>

          {/* Animated indicator */}
          <div className="flex items-center gap-2 mt-4">
            <motion.div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: color }}
              animate={{ scale: isHovered ? [1, 1.5, 1] : 1 }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-xs text-gray-500">Active</span>
          </div>
        </div>

        {/* Corner accent */}
        <div
          className="absolute top-0 right-0 w-12 h-12 rounded-bl-full"
          style={{ backgroundColor: `${color}20` }}
        />
      </motion.div>
    </motion.div>
  );
};

// --- MAIN COMPONENT ---
const AgencyValues = () => {
  const navigate = useNavigate();
  const [activeIndex, setActiveIndex] = useState(0);


  const features = [
    {
      title: "Pixel Perfect Design",
      description: "Every pixel meticulously placed, every interaction thoughtfully designed for maximum impact and usability.",
      icon: Target,
      color: "#3B82F6", // Blue
      stats: "99.9% Accuracy"
    },
    {
      title: "Lightning Fast",
      description: "Optimized for speed. Our solutions load instantly and perform flawlessly under any conditions.",
      icon: Zap,
      color: "#EC4899", // Pink
      stats: "<100ms Response"
    },
    {
      title: "Future Ready",
      description: "Built with tomorrow in mind. Scalable architecture that grows with your business needs.",
      icon: Rocket,
      color: "#8B5CF6", // Purple
      stats: "Infinite Scale"
    },
    {
      title: "Rock Solid Security",
      description: "Enterprise-grade security protocols to protect your data and ensure complete privacy.",
      icon: Shield,
      color: "#10B981", // Emerald
      stats: "Zero Breaches"
    },
  ];

  return (
    <section className="relative min-h-screen py-20 md:py-32 overflow-hidden">
      {/* Background */}
      <GradientBackground />
      <FloatingElements />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm 
                     border border-white/10 mb-6"
          >
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span className="text-sm text-white/80 font-medium">Our Philosophy</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
          >
            Engineering{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              Excellence
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
            className="text-lg md:text-xl text-white/60 max-w-3xl mx-auto leading-relaxed"
          >
            We combine cutting-edge technology with proven methodologies to deliver
            digital solutions that perform, scale, and inspire.
          </motion.p>
        </div>

        {/* Interactive Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {features.map((feature, index) => (
            <div
              key={index}
              onClick={() => setActiveIndex(index)}
              className="cursor-pointer"
            >
              <FeatureCard
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
                index={index}
                color={feature.color}
              />

              {/* Stats badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{
                  opacity: activeIndex === index ? 1 : 0.5,
                  scale: activeIndex === index ? 1 : 0.9
                }}
                transition={{ duration: 0.3 }}
                className="mt-4 text-center"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                  <CheckCircle className="w-3 h-3" style={{ color: feature.color }} />
                  <span className="text-xs text-white/70">{feature.stats}</span>
                </div>
              </motion.div>
            </div>
          ))}
        </div>

        {/* Interactive Stats Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 md:p-8 mb-16"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: "500+", label: "Projects Delivered", icon: Layers },
              { value: "100%", label: "Client Satisfaction", icon: CheckCircle },
              { value: "99.9%", label: "Uptime", icon: Cpu },
              { value: "24/7", label: "Support", icon: Shield },
            ].map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex p-3 rounded-xl bg-white/5 border border-white/10 
                               group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300 mb-4">
                  <stat.icon className="w-6 h-6 text-cyan-400" />
                </div>
                <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="max-w-2xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
              Ready to Build Something Amazing?
            </h3>

            <p className="text-white/60 mb-8">
              Let's discuss how we can transform your vision into a high-performance digital reality.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 
                         text-white font-medium shadow-lg hover:shadow-xl transition-shadow duration-300
                         flex items-center justify-center gap-3"
                onClick={() => {
                  navigate("/contact")

                }}
              >
                Start Your Project
                <ArrowRight className="w-5 h-5" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 
                         text-white font-medium hover:bg-white/10 transition-colors duration-300"
                onClick={() => {
                  navigate("/work")
                }}
              >
                View Our Work
              </motion.button>
            </div>

            {/* Trust indicators */}
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              {[
                { label: "No upfront costs", icon: CheckCircle },
                { label: "14-day delivery", icon: Zap },
                { label: "Money-back guarantee", icon: Shield },
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-2 text-white/60">
                  <item.icon className="w-4 h-4 text-green-400" />
                  <span className="text-sm">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AgencyValues;