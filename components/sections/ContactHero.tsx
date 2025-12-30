import React, { useState, useRef, useCallback, memo, useEffect } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Mail, Phone, MessageSquare, ArrowDown, 
  MapPin, Clock, Sparkles, Send, Zap,
  CheckCircle, ArrowRight
} from 'lucide-react';

// ============================================
// DATA
// ============================================
const contactInfo = [
  {
    icon: Phone,
    label: "Call Us",
    value: "+966 57 878 9448",
    href: "tel:+966 57 878 9448",
    color: "#10B981"
  },
  {
    icon: Mail,
    label: "Email Us",
    value: "weblixhub@gmail.com",
    href: "mailto:weblixhub@gmail.com",
    color: "#3B82F6"
  },
  {
    icon: MapPin,
    label: "Visit Us",
    value: "Dubai, UAE",
    href: "#map",
    color: "#8B5CF6"
  },
  {
    icon: Clock,
    label: "Working Hours",
    value: "Sun-Fri: 9AM-6PM",
    href: null,
    color: "#F59E0B"
  }
];

const trustIndicators = [
  "Free Consultation",
  "24hr Response",
  "No Commitments"
];

// ============================================
// ANIMATED HEADLINE
// ============================================
const AnimatedHeadline = memo(() => {
  const words = ["Amazing", "Powerful", "Stunning", "Incredible"];
  const [currentWord, setCurrentWord] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentWord(prev => (prev + 1) % words.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
      <span className="text-white">Let's Build</span>
      <br />
      <span className="text-white">Something </span>
      <span className="relative inline-block">
        <span 
          key={words[currentWord]}
          className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 inline-block animate-fadeIn"
        >
          {words[currentWord]}
        </span>
      </span>
      <br />
      <span className="text-white">Together</span>
    </h1>
  );
});

AnimatedHeadline.displayName = 'AnimatedHeadline';

// ============================================
// CONTACT CARD
// ============================================
const ContactCard = memo(({ 
  item, 
  index 
}: { 
  item: typeof contactInfo[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const content = (
    <div className="flex items-center gap-4">
      <div 
        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
        style={{ backgroundColor: `${item.color}15` }}
      >
        <item.icon size={22} style={{ color: item.color }} />
      </div>
      <div className="min-w-0">
        <div className="text-xs text-gray-500 mb-0.5">{item.label}</div>
        <div className="text-white font-medium text-sm sm:text-base truncate">
          {item.value}
        </div>
      </div>
    </div>
  );

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.3 + index * 0.1 }}
    >
      {item.href ? (
        <a
          href={item.href}
          className="group block p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.05] hover:border-white/[0.1] transition-colors duration-300"
          aria-label={`${item.label}: ${item.value}`}
        >
          {content}
        </a>
      ) : (
        <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06]">
          {content}
        </div>
      )}
    </motion.div>
  );
});

ContactCard.displayName = 'ContactCard';

// ============================================
// SCROLL INDICATOR
// ============================================
const ScrollIndicator = memo(() => {
  const handleClick = useCallback(() => {
    document.getElementById('contact-form')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  }, []);

  return (
    <button
      onClick={handleClick}
      className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group cursor-pointer"
      aria-label="Scroll to contact form"
    >
      <span className="text-xs text-gray-500 uppercase tracking-widest group-hover:text-gray-300 transition-colors">
        Get in Touch
      </span>
      <div className="w-6 h-10 rounded-full border-2 border-white/20 flex justify-center pt-2 group-hover:border-white/40 transition-colors">
        <div className="w-1 h-2 bg-white/50 rounded-full animate-bounce-slow" />
      </div>
    </button>
  );
});

ScrollIndicator.displayName = 'ScrollIndicator';

// ============================================
// DECORATIVE ILLUSTRATION
// ============================================
const HeroIllustration = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative hidden lg:flex items-center justify-center"
    >
      {/* Main Card */}
      <div className="relative w-80 xl:w-96">
        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-500/10 to-violet-500/20 rounded-3xl blur-3xl" />
        
        {/* Card */}
        <div className="relative p-8 rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-sm">
          {/* Header */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <MessageSquare size={24} className="text-white" />
            </div>
            <div>
              <div className="text-white font-semibold">New Message</div>
              <div className="text-xs text-gray-500">From potential client</div>
            </div>
          </div>

          {/* Fake Form Preview */}
          <div className="space-y-4">
            <div className="h-10 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
            <div className="h-10 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
            <div className="h-24 rounded-xl bg-white/[0.03] border border-white/[0.06]" />
            
            <div className="flex items-center gap-3">
              <div className="flex-1 h-12 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 flex items-center justify-center">
                <Send size={18} className="text-white mr-2" />
                <span className="text-white font-medium text-sm">Send Message</span>
              </div>
            </div>
          </div>

          {/* Decorative Elements */}
          <motion.div
            className="absolute -top-4 -right-4 w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center"
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Zap size={14} className="text-white" />
          </motion.div>

          <motion.div
            className="absolute -bottom-3 -left-3 px-3 py-2 rounded-xl bg-white/10 border border-white/20 backdrop-blur-sm"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
          >
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-white font-medium">Online Now</span>
            </div>
          </motion.div>
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 -left-12 w-10 h-10 rounded-xl bg-violet-500/20 border border-violet-500/30 flex items-center justify-center"
          animate={{ y: [0, -10, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        >
          <Mail size={18} className="text-violet-400" />
        </motion.div>

        <motion.div
          className="absolute bottom-1/4 -right-10 w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center"
          animate={{ y: [0, 10, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
        >
          <Phone size={18} className="text-cyan-400" />
        </motion.div>
      </div>
    </motion.div>
  );
});

HeroIllustration.displayName = 'HeroIllustration';

// ============================================
// CTA BUTTONS
// ============================================
const CTAButtons = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  const scrollToForm = useCallback(() => {
    document.getElementById('contact-form')?.scrollIntoView({ 
      behavior: 'smooth' 
    });
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: 0.25 }}
      className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8"
    >
      {/* Primary CTA */}
      <button
        onClick={scrollToForm}
        className="group flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-base shadow-lg shadow-cyan-500/25 hover:shadow-xl hover:shadow-cyan-500/30 transition-shadow"
        aria-label="Send us a message"
      >
        <Send size={18} />
        <span>Send a Message</span>
        <ArrowRight 
          size={18} 
          className="transition-transform duration-300 group-hover:translate-x-1" 
        />
      </button>

      {/* Secondary CTA */}
      <a
        href="tel:+971501234567"
        className="group flex items-center justify-center gap-2 px-6 py-4 rounded-full bg-white/5 border border-white/10 text-white font-semibold text-base hover:bg-white/10 hover:border-white/20 transition-colors"
        aria-label="Call us now at +971 50 123 4567"
      >
        <Phone size={18} />
        <span>Call Us Now</span>
      </a>
    </motion.div>
  );
});

CTAButtons.displayName = 'CTAButtons';

// ============================================
// TRUST BADGES
// ============================================
const TrustBadges = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 0.4, delay: 0.35 }}
      className="flex flex-wrap items-center gap-4 sm:gap-6 mb-10"
    >
      {trustIndicators.map((item, i) => (
        <div 
          key={item}
          className="flex items-center gap-2 text-sm text-gray-400"
        >
          <CheckCircle size={14} className="text-emerald-400" />
          <span>{item}</span>
        </div>
      ))}
    </motion.div>
  );
});

TrustBadges.displayName = 'TrustBadges';

// ============================================
// MAIN HERO COMPONENT
// ============================================
export const ContactHero = () => {
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { once: true });

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen flex items-center bg-[#030303] overflow-hidden"
      aria-labelledby="contact-hero-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-cyan-500/[0.07] rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-violet-500/[0.05] rounded-full blur-[100px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/[0.04] rounded-full blur-[130px]" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />

        {/* Top Border */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - Content */}
          <div className="text-center lg:text-left">
            
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
                Available for Projects
              </span>
            </motion.div>

            {/* Headline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <AnimatedHeadline />
            </motion.div>

            {/* Subheading */}
            <motion.h2
              id="contact-hero-heading"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.15 }}
              className="text-gray-400 text-base sm:text-lg lg:text-xl max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed"
            >
              Contact Weblix Digital Agency in Dubai, UAE for web development, 
              e-commerce, and marketing solutions that drive real results.
            </motion.h2>

            {/* CTAs */}
            <CTAButtons />

            {/* Trust Badges */}
            <TrustBadges />

            {/* Contact Cards - Mobile/Tablet */}
            <div className="grid grid-cols-2 gap-3 lg:hidden">
              {contactInfo.map((item, i) => (
                <ContactCard key={item.label} item={item} index={i} />
              ))}
            </div>
          </div>

          {/* Right Column - Illustration & Contact Info */}
          <div className="hidden lg:block">
            <HeroIllustration />
            
            {/* Contact Cards - Desktop */}
            <div className="grid grid-cols-2 gap-3 mt-8">
              {contactInfo.map((item, i) => (
                <ContactCard key={item.label} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <ScrollIndicator />

      {/* Animation Styles */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes bounce-slow {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(6px);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
        
        .animate-bounce-slow {
          animation: bounce-slow 1.5s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default ContactHero;