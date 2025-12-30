import React, { useState, useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Zap, Code2, Video, ShoppingBag, CheckCircle2, ArrowRight,
  Sparkles, CreditCard, Star, Clock, Shield, TrendingUp,
  Users, Headphones, Settings, Rocket, BarChart, Target,
  Globe, Smartphone, MessageSquare, Gift, Award, ThumbsUp,
  ChevronRight, ChevronLeft, Play, Pause, ExternalLink
} from 'lucide-react';

// ==========================================
// 1. PERFORMANCE OPTIMIZED PRICING DATA
// ==========================================
const pricingPlans = [
  {
    id: 1,
    title: "The Rapid Launch",
    category: "Budget Website",
    oldPrice: "800",
    price: "400",
    period: "one-time",
    description: "Get a professional business presence online in record time. Perfect for startups and small businesses in Dubai.",
    features: [
      "1-Page Responsive Design",
      "SEO Optimized Structure",
      "WhatsApp Business Integration",
      "2-Day Turnaround Guarantee",
      "Free Hosting Setup Included",
      "Mobile-First Design",
      "Basic Contact Form",
      "Google Analytics Setup",
      "Social Media Integration",
      "Free SSL Certificate"
    ],
    icon: Zap,
    color: "#10B981",
    gradient: "from-emerald-400 to-cyan-500",
    glow: "group-hover:shadow-emerald-500/30",
    button: "bg-emerald-600 hover:bg-emerald-700",
    stats: [
      { label: "Delivery", value: "2 Days", icon: Clock },
      { label: "Support", value: "30 Days", icon: Headphones },
      { label: "Satisfaction", value: "95%", icon: ThumbsUp }
    ],
    bestFor: "Startups • Small Businesses • Personal Brands",
    highlight: "Fastest Launch in Dubai"
  },
  {
    id: 2,
    title: "Cinematic Custom",
    category: "Code & Animation",
    oldPrice: "2,500",
    price: "1,000",
    period: "one-time",
    description: "Hand-coded, high-performance website with custom animations. No templates, pure custom development for Dubai businesses.",
    features: [
      "React.js / Next.js Architecture",
      "Custom GSAP Animations",
      "Advanced SEO & Analytics",
      "Bilingual (Arabic/English)",
      "Interactive UI Elements",
      "Performance Optimization",
      "E-commerce Ready",
      "CMS Integration",
      "6 Months Priority Support",
      "Custom Domain Setup"
    ],
    icon: Code2,
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-600",
    glow: "group-hover:shadow-violet-500/30",
    button: "bg-violet-600 hover:bg-violet-700",
    stats: [
      { label: "Performance", value: "99%", icon: TrendingUp },
      { label: "SEO Score", value: "95+", icon: BarChart },
      { label: "Support", value: "6 Months", icon: Shield }
    ],
    popular: true,
    bestFor: "E-commerce • Agencies • Growing Businesses",
    highlight: "Most Popular Choice"
  },
  {
    id: 3,
    title: "TikTok Growth Engine",
    category: "Marketing Package",
    oldPrice: "700",
    price: "350",
    period: "monthly",
    description: "Complete TikTok marketing package to grow your brand virally. Perfect for Dubai businesses targeting Gen Z.",
    features: [
      "TikTok Ad Campaign Setup",
      "Content Strategy & Planning",
      "Ad Creative Development",
      "Audience Targeting",
      "Performance Analytics",
      "Lead Generation Funnels",
      "Monthly Strategy Calls",
      "Competitor Analysis",
      "Trend Research",
      "Performance Reports"
    ],
    icon: Video,
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-500",
    glow: "group-hover:shadow-pink-500/30",
    button: "bg-pink-600 hover:bg-pink-700",
    stats: [
      { label: "ROI", value: "300%+", icon: Rocket },
      { label: "Leads", value: "3x", icon: Users },
      { label: "Engagement", value: "+70%", icon: TrendingUp }
    ],
    bestFor: "Content Creators • Gen Z Brands • Local Businesses",
    highlight: "Viral Growth Strategy"
  },
  {
    id: 4,
    title: "E-Commerce Pro",
    category: "Complete Store Setup",
    oldPrice: "3,500",
    price: "2,500",
    period: "one-time",
    description: "Full e-commerce solution with virtual assistant and automation. Perfect for Dubai online stores.",
    features: [
      "Shopify/WooCommerce Setup",
      "Virtual Assistant Integration",
      "Payment Gateway Setup",
      "Inventory Management System",
      "Automated Order Processing",
      "Customer Support System",
      "Email Marketing Automation",
      "Multi-channel Selling",
      "Analytics Dashboard",
      "1 Year Premium Support"
    ],
    icon: ShoppingBag,
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-500",
    glow: "group-hover:shadow-blue-500/30",
    button: "bg-blue-600 hover:bg-blue-700",
    stats: [
      { label: "Sales", value: "2.5x", icon: TrendingUp },
      { label: "Automation", value: "90%", icon: Settings },
      { label: "Support", value: "1 Year", icon: Shield }
    ],
    bestFor: "Online Stores • Product Businesses • Retailers",
    highlight: "Complete Automation"
  }
];

// ==========================================
// 2. BIG CARD COMPONENT (PERFORMANCE OPTIMIZED)
// ==========================================
const PricingCard = ({ plan, isActive, onHover }: any) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Ultra-light hover effect using CSS only
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => {
        setIsHovered(true);
        onHover && onHover(plan.id);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className={`relative group cursor-pointer ${isActive ? 'z-10' : 'z-0'}`}
      whileHover={{ y: -10 }}
    >
      {/* Popular Badge */}
      {plan.popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 z-20">
          <div className="px-4 py-1.5 rounded-full bg-gradient-to-r from-violet-500 to-purple-600 text-white text-xs font-bold flex items-center gap-2 shadow-lg">
            <Star className="w-3 h-3" />
            <span>MOST POPULAR</span>
          </div>
        </div>
      )}

      {/* The Big Card */}
      <div className={`relative h-full rounded-3xl overflow-hidden border-2 transition-all duration-300 ${
        plan.popular 
          ? `border-violet-500/50 bg-gradient-to-br from-gray-900 to-black ${plan.glow}`
          : 'border-white/10 bg-gradient-to-br from-gray-900/50 to-black/50'
      } ${isHovered ? 'scale-[1.02] shadow-2xl' : ''}`}>
        
        {/* Gradient Overlay */}
        <div className={`absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300 bg-gradient-to-br ${plan.gradient}`} />
        
        {/* Card Content */}
        <div className="relative p-8">
          {/* Header */}
          <div className="flex items-start justify-between mb-6">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className={`p-3 rounded-xl bg-gradient-to-br ${plan.gradient} bg-opacity-20`}>
                  <plan.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <span className="text-sm font-medium text-gray-400">{plan.category}</span>
                  <h3 className="text-2xl font-bold text-white mt-1">{plan.title}</h3>
                </div>
              </div>
              
              {/* Highlight */}
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10">
                <Sparkles className="w-3 h-3 text-yellow-400" />
                <span className="text-xs text-gray-300">{plan.highlight}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-gray-400 mb-8 leading-relaxed">{plan.description}</p>

          {/* Price Section */}
          <div className="mb-8 p-6 rounded-2xl bg-white/5 border border-white/10">
            <div className="flex items-baseline gap-3 mb-2">
              {plan.oldPrice && (
                <span className="text-xl text-gray-400 line-through">AED {plan.oldPrice}</span>
              )}
              <div className="text-5xl font-bold text-white">AED {plan.price}</div>
            </div>
            <div className="text-gray-400">
              {plan.period === 'monthly' ? 'per month' : 'one-time payment'}
            </div>
          </div>

          {/* Features */}
          <div className="mb-8">
            <h4 className="text-lg font-bold text-white mb-4">Everything Included:</h4>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {plan.features.slice(0, 6).map((feature: string, idx: number) => (
                <div key={idx} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 flex-shrink-0" style={{ color: plan.color }} />
                  <span className="text-gray-300 text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {plan.stats.map((stat: any, idx: number) => (
              <div key={idx} className="text-center p-3 rounded-xl bg-white/5">
                <stat.icon className="w-5 h-5 mx-auto mb-2" style={{ color: plan.color }} />
                <div className="text-lg font-bold text-white">{stat.value}</div>
                <div className="text-xs text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Best For */}
          <div className="mb-8 p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="text-sm text-gray-400 mb-1">Perfect For</div>
            <div className="text-white font-medium">{plan.bestFor}</div>
          </div>

          {/* CTA Button */}
          <button className={`w-full py-4 rounded-xl font-bold text-white text-lg transition-all duration-300 ${plan.button} hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2`}>
            <span>Get {plan.title}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// ==========================================
// 3. MOBILE BIG CARDS VIEW
// ==========================================
const MobilePricingView = () => {
  const [activeIndex, setActiveIndex] = useState(1); // Start with popular plan
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const currentPlan = pricingPlans[activeIndex];

  // Handle swipe
  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > 50;
    const isRightSwipe = distance < -50;
    
    if (isLeftSwipe) {
      setActiveIndex(prev => (prev + 1) % pricingPlans.length);
    } else if (isRightSwipe) {
      setActiveIndex(prev => (prev - 1 + pricingPlans.length) % pricingPlans.length);
    }
  };

  return (
    <div 
      className="relative min-h-screen bg-black text-white overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Simple background */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900 to-black" />
      
      <div className="relative z-10 px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
            <CreditCard className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-300">Pricing Plans</span>
          </div>
          
          <h1 className="text-3xl font-bold mb-3">
            Premium
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Digital Solutions
            </span>
          </h1>
          
          <p className="text-gray-400 text-sm">
            Swipe to explore • Start from AED 400
          </p>
        </div>

        {/* Plan Indicators */}
        <div className="flex justify-center gap-2 mb-6">
          {pricingPlans.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveIndex(idx)}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === activeIndex 
                  ? `w-6 bg-gradient-to-r ${currentPlan.gradient}` 
                  : 'bg-white/20'
              }`}
            />
          ))}
        </div>

        {/* Big Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPlan.id}
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            transition={{ duration: 0.2 }}
            className="mb-6"
          >
            <PricingCard 
              plan={currentPlan} 
              isActive={true}
            />
          </motion.div>
        </AnimatePresence>

        {/* Navigation */}
        <div className="flex justify-between items-center">
          <button
            onClick={() => setActiveIndex(prev => (prev - 1 + pricingPlans.length) % pricingPlans.length)}
            className="p-3 rounded-full bg-white/5 border border-white/10"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          
          <div className="text-center">
            <div className="text-sm text-gray-400">Plan {activeIndex + 1} of {pricingPlans.length}</div>
            <div className="text-xs text-gray-300">{currentPlan.category}</div>
          </div>
          
          <button
            onClick={() => setActiveIndex(prev => (prev + 1) % pricingPlans.length)}
            className="p-3 rounded-full bg-white/5 border border-white/10"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Info */}
        <div className="mt-8 p-4 rounded-2xl bg-white/5 border border-white/10">
          <h3 className="text-sm font-bold text-white mb-3">All Plans Include:</h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-green-400" />
              <span className="text-xs text-gray-300">30-Day Guarantee</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="w-4 h-4 text-blue-400" />
              <span className="text-xs text-gray-300">24/7 Support</span>
            </div>
            <div className="flex items-center gap-2">
              <Globe className="w-4 h-4 text-purple-400" />
              <span className="text-xs text-gray-300">Hosting Included</span>
            </div>
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-pink-400" />
              <span className="text-xs text-gray-300">Free Setup</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// ==========================================
// 4. DESKTOP BIG CARDS VIEW
// ==========================================
const DesktopPricingView = () => {
  const [hoveredPlan, setHoveredPlan] = useState<number | null>(2); // Default to popular plan
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Minimal scroll effect
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.9]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-screen bg-black text-white overflow-hidden"
      id="pricing"
    >
      {/* Simple gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-black to-gray-900" />
      
      {/* Subtle grid */}
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `linear-gradient(90deg, #fff 1px, transparent 1px),
                           linear-gradient(180deg, #fff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <motion.div 
        className="container mx-auto px-4 py-20 relative z-10"
        style={{ opacity }}
      >
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-6">
            <CreditCard className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-300">Transparent Pricing</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-white/70">
              Choose Your
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400">
              Digital Package
            </span>
          </h1>
          
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Professional digital solutions starting from AED 400. No hidden fees, just clear pricing for Dubai businesses.
          </p>
        </div>

        {/* Big Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {pricingPlans.map((plan) => (
            <PricingCard
              key={plan.id}
              plan={plan}
              isActive={hoveredPlan === plan.id}
              onHover={setHoveredPlan}
            />
          ))}
        </div>

        {/* Comparison Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 max-w-4xl mx-auto"
        >
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Plan Comparison</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-4 text-left text-white font-bold">Feature</th>
                    {pricingPlans.map(plan => (
                      <th key={plan.id} className="p-4 text-center">
                        <div className="font-bold text-white">{plan.title.split(' ')[0]}</div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {['Delivery Time', 'Support Period', 'Custom Design', 'SEO Optimization', 'Mobile Responsive'].map((feature, idx) => (
                    <tr key={idx} className="border-b border-white/5">
                      <td className="p-4 text-gray-300">{feature}</td>
                      {pricingPlans.map(plan => (
                        <td key={plan.id} className="p-4 text-center">
                          <div className={`w-6 h-6 rounded-full flex items-center justify-center mx-auto ${
                            idx === 0 ? `bg-gradient-to-br ${plan.gradient} text-white` : 'bg-white/10'
                          }`}>
                            {idx === 0 ? plan.stats[0]?.value.charAt(0) : '✓'}
                          </div>
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 text-center"
        >
          <div className="inline-flex flex-col sm:flex-row items-center gap-6 p-8 rounded-3xl bg-gradient-to-r from-emerald-500/10 via-cyan-500/10 to-violet-500/10 border border-white/10">
            <div className="text-left">
              <h3 className="text-2xl font-bold text-white mb-2">
                Need a Custom Solution?
              </h3>
              <p className="text-gray-400">
                Contact us for custom enterprise pricing
              </p>
            </div>
            <button className="px-8 py-4 rounded-full bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-bold hover:opacity-90 transition-opacity flex items-center gap-2">
              <span>Get Custom Quote</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};

// ==========================================
// 5. MAIN COMPONENT
// ==========================================
export const PricingSection = () => {
  const [isMobile, setIsMobile] = useState(false);

  // Simple mobile detection
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 1024);
    checkMobile();
    
    // Use passive listener for performance
    const handleResize = () => checkMobile();
    window.addEventListener('resize', handleResize, { passive: true });
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <>
      {isMobile ? <MobilePricingView /> : <DesktopPricingView />}
      
      {/* Performance Optimizations */}
      <style jsx global>{`
        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }
        
        /* Performance optimizations */
        .big-card {
          contain: content;
          transform: translateZ(0);
        }
        
        /* Mobile optimizations */
        @media (max-width: 768px) {
          .mobile-card {
            -webkit-tap-highlight-color: transparent;
          }
          
          /* Reduce effects on low-end mobile */
          .mobile-simple {
            transform: none !important;
            filter: none !important;
            backdrop-filter: none !important;
          }
        }
        
        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          * {
            animation-duration: 0.01ms !important;
            animation-iteration-count: 1 !important;
            transition-duration: 0.01ms !important;
          }
        }
        
        /* Force hardware acceleration */
        .hw-accelerate {
          transform: translate3d(0, 0, 0);
          backface-visibility: hidden;
          perspective: 1000px;
        }
      `}</style>
    </>
  );
};

export default PricingSection;