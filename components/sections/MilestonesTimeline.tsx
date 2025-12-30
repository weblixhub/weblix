import React, { useState, useRef, useEffect, memo, useCallback } from 'react';
import { motion, useInView } from 'framer-motion';
import { 
  Rocket, Users, Award, Globe, TrendingUp, 
  Star, Building2, Zap, Target, ArrowRight,
  CheckCircle, Sparkles
} from 'lucide-react';

// ============================================
// DATA - SEO OPTIMIZED MILESTONES
// ============================================
const milestones = [
  {
    id: 1,
    number: 500,
    suffix: "+",
    title: "Projects Delivered in Dubai, UAE",
    description: "Successfully completed digital solutions for businesses across the Emirates, from startups to enterprises.",
    icon: Rocket,
    color: "#3B82F6",
    gradient: "from-blue-500 to-cyan-500"
  },
  {
    id: 2,
    number: 150,
    suffix: "+",
    title: "Happy Clients Worldwide",
    description: "Trusted by businesses across 15+ countries, building long-term partnerships that drive growth.",
    icon: Users,
    color: "#EC4899",
    gradient: "from-pink-500 to-rose-500"
  },
  {
    id: 3,
    number: 12,
    suffix: "",
    title: "Industry Awards Won",
    description: "Recognized for excellence in web development, digital marketing, and creative design.",
    icon: Award,
    color: "#F59E0B",
    gradient: "from-amber-500 to-orange-500"
  },
  {
    id: 4,
    number: 10,
    suffix: "+",
    title: "Industries Served",
    description: "From e-commerce and healthcare to fintech and real estate, we deliver results across sectors.",
    icon: Globe,
    color: "#8B5CF6",
    gradient: "from-violet-500 to-purple-500"
  },
  {
    id: 5,
    number: 98,
    suffix: "%",
    title: "Client Satisfaction Rate",
    description: "Our commitment to quality ensures exceptional results and lasting client relationships.",
    icon: Star,
    color: "#10B981",
    gradient: "from-emerald-500 to-teal-500"
  },
  {
    id: 6,
    number: 8,
    suffix: "+",
    title: "Years of Excellence",
    description: "Nearly a decade of innovation, growth, and digital transformation expertise in the UAE.",
    icon: Building2,
    color: "#6366F1",
    gradient: "from-indigo-500 to-blue-500"
  }
];

const achievements = [
  { text: "Google Premier Partner", icon: CheckCircle },
  { text: "Shopify Plus Partner", icon: CheckCircle },
  { text: "Meta Business Partner", icon: CheckCircle },
  { text: "Clutch Top Agency 2024", icon: Award }
];

// ============================================
// TYPES
// ============================================
interface Milestone {
  id: number;
  number: number;
  suffix: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  gradient: string;
}

// ============================================
// ANIMATED COUNTER
// ============================================
const AnimatedCounter = memo(({ 
  target, 
  suffix, 
  color,
  isInView 
}: { 
  target: number;
  suffix: string;
  color: string;
  isInView: boolean;
}) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!isInView) return;
    
    let startTime: number;
    let animationFrame: number;
    const duration = 2000;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * target);
      
      setCount(currentCount);
      
      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    
    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isInView, target]);

  return (
    <span 
      ref={countRef}
      className="text-4xl sm:text-5xl lg:text-6xl font-black tabular-nums"
      style={{ color }}
      role="text"
      aria-label={`${target}${suffix}`}
    >
      {count}{suffix}
    </span>
  );
});

AnimatedCounter.displayName = 'AnimatedCounter';

// ============================================
// MILESTONE CARD
// ============================================
const MilestoneCard = memo(({ 
  milestone, 
  index 
}: { 
  milestone: Milestone;
  index: number;
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.5, 
        delay: index * 0.1,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative"
      aria-labelledby={`milestone-title-${milestone.id}`}
    >
      {/* Card */}
      <div className="relative h-full p-6 sm:p-8 rounded-2xl sm:rounded-3xl overflow-hidden transition-all duration-500 hover:translate-y-[-4px]">
        
        {/* Glassmorphism Background */}
        <div className="absolute inset-0 bg-white/[0.03] backdrop-blur-sm" />
        
        {/* Border */}
        <div 
          className="absolute inset-0 rounded-2xl sm:rounded-3xl transition-all duration-500"
          style={{
            border: isHovered 
              ? `1px solid ${milestone.color}40` 
              : '1px solid rgba(255,255,255,0.06)'
          }}
        />
        
        {/* Gradient Overlay on Hover */}
        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `radial-gradient(ellipse at top left, ${milestone.color}10, transparent 60%)`
          }}
        />

        {/* Content */}
        <div className="relative z-10">
          
          {/* Icon */}
          <motion.div
            className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500"
            style={{
              backgroundColor: `${milestone.color}15`,
              border: `1px solid ${milestone.color}25`
            }}
            animate={{
              scale: isHovered ? 1.05 : 1,
              rotate: isHovered ? [0, -5, 5, 0] : 0
            }}
            transition={{ duration: 0.4 }}
          >
            <milestone.icon 
              size={28} 
              style={{ color: milestone.color }}
              aria-hidden="true"
            />
            
            {/* Pulse Effect */}
            {isInView && (
              <motion.div
                className="absolute inset-0 rounded-2xl"
                style={{ border: `2px solid ${milestone.color}` }}
                initial={{ scale: 1, opacity: 0.5 }}
                animate={{ scale: 1.5, opacity: 0 }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
              />
            )}
          </motion.div>

          {/* Counter */}
          <div className="mb-4">
            <AnimatedCounter 
              target={milestone.number}
              suffix={milestone.suffix}
              color={milestone.color}
              isInView={isInView}
            />
          </div>

          {/* Title */}
          <h3 
            id={`milestone-title-${milestone.id}`}
            className="text-lg sm:text-xl font-bold text-white mb-3 leading-tight"
          >
            {milestone.title}
          </h3>

          {/* Description */}
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            {milestone.description}
          </p>
        </div>

        {/* Decorative Corner Gradient */}
        <div 
          className="absolute top-0 right-0 w-32 h-32 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
          style={{
            background: `radial-gradient(circle at top right, ${milestone.color}15, transparent 70%)`
          }}
        />
      </div>
    </motion.article>
  );
});

MilestoneCard.displayName = 'MilestoneCard';

// ============================================
// ACHIEVEMENT BADGE
// ============================================
const AchievementBadge = memo(({ 
  achievement, 
  index 
}: { 
  achievement: typeof achievements[0];
  index: number;
}) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.4, delay: 0.5 + index * 0.1 }}
      className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] hover:bg-white/[0.06] hover:border-white/[0.12] transition-all duration-300"
    >
      <achievement.icon size={14} className="text-emerald-400" aria-hidden="true" />
      <span className="text-sm text-gray-300 font-medium whitespace-nowrap">
        {achievement.text}
      </span>
    </motion.div>
  );
});

AchievementBadge.displayName = 'AchievementBadge';

// ============================================
// SECTION HEADER
// ============================================
const SectionHeader = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="text-center mb-12 sm:mb-16 lg:mb-20">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] mb-6"
      >
        <Sparkles size={14} className="text-amber-400" aria-hidden="true" />
        <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Our Track Record
        </span>
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-4 sm:mb-6"
      >
        <span className="text-white">Our Milestones & </span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400">
          Achievements
        </span>
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-gray-400 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto mb-8"
      >
        Years of dedication, innovation, and excellence in delivering 
        world-class digital solutions across the UAE and beyond.
      </motion.p>

      {/* Achievement Badges */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="flex flex-wrap justify-center gap-3"
      >
        {achievements.map((achievement, index) => (
          <AchievementBadge 
            key={achievement.text} 
            achievement={achievement}
            index={index}
          />
        ))}
      </motion.div>
    </div>
  );
});

SectionHeader.displayName = 'SectionHeader';
 

// ============================================
// MAIN COMPONENT
// ============================================
export const MilestonesSection = () => {
  return (
    <section 
      className="relative py-16 sm:py-20 lg:py-28 bg-[#050505] overflow-hidden"
      id="milestones"
      aria-labelledby="milestones-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Gradient Orbs */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-amber-500/5 rounded-full blur-[150px] -translate-x-1/2" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-orange-500/5 rounded-full blur-[120px] translate-x-1/2" />
        
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '48px 48px'
          }}
        />

        {/* Top/Bottom Lines */}
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <SectionHeader />

        {/* Milestones Grid */}
        <div 
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6"
          role="list"
          aria-label="Company milestones and achievements"
        >
          {milestones.map((milestone, index) => (
            <MilestoneCard 
              key={milestone.id}
              milestone={milestone}
              index={index}
            />
          ))}
        </div> 
      </div>

      {/* Structured Data for SEO */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Weblix Digital Agency",
            "description": "Dubai's premier digital production house specializing in web development, e-commerce, and digital marketing.",
            "foundingDate": "2020",
            "areaServed": "United Arab Emirates",
            "award": [
              "Google Premier Partner",
              "Shopify Plus Partner",
              "Meta Business Partner",
              "Clutch Top Agency 2024"
            ],
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "150",
              "bestRating": "5"
            }
          })
        }}
      />
    </section>
  );
};

export default MilestonesSection;
