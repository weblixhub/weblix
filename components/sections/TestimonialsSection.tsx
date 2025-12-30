import React, { useState, useRef, useCallback, memo, useEffect } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Quote, Star, ArrowLeft, ArrowRight, 
  Play, Pause, ChevronRight, Sparkles,
  CheckCircle, MessageSquare
} from 'lucide-react';

// ============================================
// DATA
// ============================================
const testimonials = [
  {
    id: 1,
    name: "Ahmed Al Maktoum",
    role: "CEO & Founder",
    company: "Luxe Properties Dubai",
    quote: "Weblix transformed our online presence completely. Their web development expertise helped us generate 300% more qualified leads. Truly the best digital agency in Dubai.",
    rating: 5,
    industry: "Real Estate",
    color: "#3B82F6"
  },
  {
    id: 2,
    name: "Sarah Thompson",
    role: "Marketing Director",
    company: "TechFlow Solutions",
    quote: "Working with Weblix was a game-changer for our SaaS platform. They delivered a stunning website that increased our conversion rate by 150%.",
    rating: 5,
    industry: "Technology",
    color: "#8B5CF6"
  },
  {
    id: 3,
    name: "Mohammed Hassan",
    role: "E-Commerce Manager",
    company: "Arabian Threads",
    quote: "Our Shopify store went from $50K to $500K monthly revenue after Weblix redesigned everything. Their e-commerce expertise is unmatched.",
    rating: 5,
    industry: "Fashion",
    color: "#EC4899"
  },
  {
    id: 4,
    name: "Lisa Chen",
    role: "Brand Manager",
    company: "Wellness Hub UAE",
    quote: "Weblix created a brand identity that perfectly captures our vision. The website is beautiful, fast, and our clients love it.",
    rating: 5,
    industry: "Health",
    color: "#10B981"
  },
  {
    id: 5,
    name: "Omar Khalid",
    role: "Operations Director",
    company: "Swift Logistics",
    quote: "The custom web application Weblix built streamlined our entire operation. We've saved 40+ hours per week on manual processes.",
    rating: 5,
    industry: "Logistics",
    color: "#F59E0B"
  },
  {
    id: 6,
    name: "Fatima Al Rashid",
    role: "Founder",
    company: "Gourmet Delights",
    quote: "From website to social media marketing, Weblix handles everything. Our restaurant bookings increased by 200%.",
    rating: 5,
    industry: "F&B",
    color: "#EF4444"
  }
];

type Testimonial = typeof testimonials[0];

// ============================================
// STAR RATING - Simple CSS
// ============================================
const StarRating = memo(({ rating, color }: { rating: number; color: string }) => (
  <div 
    className="flex items-center gap-0.5" 
    role="img" 
    aria-label={`${rating} out of 5 stars`}
  >
    {[...Array(5)].map((_, i) => (
      <Star
        key={i}
        size={14}
        fill={i < rating ? color : 'transparent'}
        color={i < rating ? color : 'rgba(255,255,255,0.15)'}
        aria-hidden="true"
      />
    ))}
  </div>
));

StarRating.displayName = 'StarRating';

// ============================================
// AVATAR
// ============================================
const Avatar = memo(({ name, color }: { name: string; color: string }) => (
  <div className="relative">
    <div 
      className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold text-white"
      style={{ backgroundColor: `${color}30` }}
    >
      {name.charAt(0)}
    </div>
    <div 
      className="absolute -bottom-0.5 -right-0.5 w-4 h-4 rounded-full flex items-center justify-center"
      style={{ backgroundColor: color }}
    >
      <CheckCircle size={10} className="text-white" />
    </div>
  </div>
));

Avatar.displayName = 'Avatar';

// ============================================
// TESTIMONIAL CARD
// ============================================
const TestimonialCard = memo(({ 
  testimonial, 
  index 
}: { 
  testimonial: Testimonial;
  index: number;
}) => {
  const cardRef = useRef<HTMLElement>(null);
  const isInView = useInView(cardRef, { once: true, margin: "-50px" });

  return (
    <motion.article
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ 
        duration: 0.4, 
        delay: index * 0.08,
        ease: [0.25, 0.1, 0.25, 1]
      }}
      className="group h-full"
      aria-labelledby={`testimonial-${testimonial.id}`}
    >
      <div className="relative h-full p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:bg-white/[0.04] hover:border-white/[0.1] transition-colors duration-300">
        
        {/* Quote Icon */}
        <div 
          className="w-10 h-10 rounded-xl flex items-center justify-center mb-5"
          style={{ backgroundColor: `${testimonial.color}15` }}
        >
          <Quote size={18} style={{ color: testimonial.color }} />
        </div>

        {/* Rating */}
        <div className="mb-4">
          <StarRating rating={testimonial.rating} color={testimonial.color} />
        </div>

        {/* Quote */}
        <blockquote className="mb-6">
          <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
            "{testimonial.quote}"
          </p>
        </blockquote>

        {/* Divider */}
        <div className="h-px bg-white/[0.06] mb-5" />

        {/* Client Info */}
        <div className="flex items-center gap-3">
          <Avatar name={testimonial.name} color={testimonial.color} />
          
          <div className="flex-1 min-w-0">
            <h3 
              id={`testimonial-${testimonial.id}`}
              className="font-semibold text-white text-sm truncate"
            >
              {testimonial.name}
            </h3>
            <p className="text-xs text-gray-500 truncate">
              {testimonial.role}, {testimonial.company}
            </p>
          </div>

          <span 
            className="hidden sm:inline-flex px-2 py-1 rounded-full text-[10px] font-medium"
            style={{ 
              backgroundColor: `${testimonial.color}15`,
              color: testimonial.color
            }}
          >
            {testimonial.industry}
          </span>
        </div>
      </div>
    </motion.article>
  );
});

TestimonialCard.displayName = 'TestimonialCard';

// ============================================
// CAROUSEL SLIDE
// ============================================
const CarouselSlide = memo(({ 
  testimonial 
}: { 
  testimonial: Testimonial;
}) => (
  <div className="w-full flex-shrink-0 px-4">
    <div 
      className="p-6 rounded-2xl bg-white/[0.03] border border-white/[0.08]"
    >
      {/* Rating */}
      <div className="mb-4">
        <StarRating rating={testimonial.rating} color={testimonial.color} />
      </div>

      {/* Quote */}
      <blockquote className="mb-6">
        <p className="text-gray-300 text-base leading-relaxed">
          "{testimonial.quote}"
        </p>
      </blockquote>

      {/* Client */}
      <div className="flex items-center gap-3">
        <Avatar name={testimonial.name} color={testimonial.color} />
        <div className="flex-1">
          <h3 className="font-semibold text-white text-sm">
            {testimonial.name}
          </h3>
          <p className="text-xs text-gray-500">
            {testimonial.role}, {testimonial.company}
          </p>
        </div>
        <span 
          className="px-2 py-1 rounded-full text-[10px] font-medium"
          style={{ 
            backgroundColor: `${testimonial.color}15`,
            color: testimonial.color
          }}
        >
          {testimonial.industry}
        </span>
      </div>
    </div>
  </div>
));

CarouselSlide.displayName = 'CarouselSlide';

// ============================================
// CAROUSEL DOTS
// ============================================
const CarouselDots = memo(({ 
  total, 
  current, 
  onSelect,
  color
}: { 
  total: number;
  current: number;
  onSelect: (i: number) => void;
  color: string;
}) => (
  <div className="flex items-center justify-center gap-2" role="tablist">
    {[...Array(total)].map((_, i) => (
      <button
        key={i}
        onClick={() => onSelect(i)}
        className="p-1"
        role="tab"
        aria-selected={current === i}
        aria-label={`Testimonial ${i + 1}`}
      >
        <div
          className="w-2 h-2 rounded-full transition-all duration-300"
          style={{
            backgroundColor: current === i ? color : 'rgba(255,255,255,0.2)',
            transform: current === i ? 'scale(1.3)' : 'scale(1)'
          }}
        />
      </button>
    ))}
  </div>
));

CarouselDots.displayName = 'CarouselDots';

// ============================================
// MOBILE CAROUSEL
// ============================================
const MobileCarousel = memo(() => {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const currentTestimonial = testimonials[current];

  // Auto-advance
  useEffect(() => {
    if (isPaused) return;
    
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % testimonials.length);
    }, 5000);
    
    return () => clearInterval(timer);
  }, [isPaused]);

  const goTo = useCallback((index: number) => {
    setCurrent(index);
  }, []);

  const goNext = useCallback(() => {
    setCurrent(prev => (prev + 1) % testimonials.length);
  }, []);

  const goPrev = useCallback(() => {
    setCurrent(prev => (prev - 1 + testimonials.length) % testimonials.length);
  }, []);

  // Touch handlers
  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    const diff = touchStartX.current - touchEndX.current;
    const threshold = 50;
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
  }, [goNext, goPrev]);

  return (
    <div className="lg:hidden">
      {/* Carousel */}
      <div 
        className="overflow-hidden"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {testimonials.map(testimonial => (
            <CarouselSlide key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between mt-6 px-4">
        {/* Dots */}
        <CarouselDots
          total={testimonials.length}
          current={current}
          onSelect={goTo}
          color={currentTestimonial.color}
        />

        {/* Buttons */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPaused(p => !p)}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
            aria-label={isPaused ? "Play" : "Pause"}
          >
            {isPaused ? (
              <Play size={12} className="text-white ml-0.5" />
            ) : (
              <Pause size={12} className="text-white" />
            )}
          </button>
          
          <button
            onClick={goPrev}
            className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center"
            aria-label="Previous"
          >
            <ArrowLeft size={14} className="text-white" />
          </button>
          
          <button
            onClick={goNext}
            className="w-9 h-9 rounded-full flex items-center justify-center"
            style={{ backgroundColor: currentTestimonial.color }}
            aria-label="Next"
          >
            <ArrowRight size={14} className="text-white" />
          </button>
        </div>
      </div>
    </div>
  );
});

MobileCarousel.displayName = 'MobileCarousel';

// ============================================
// SECTION HEADER
// ============================================
const SectionHeader = memo(() => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <div ref={ref} className="text-center mb-12 lg:mb-16">
      {/* Badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4 }}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.06] mb-5"
      >
        <MessageSquare size={14} className="text-violet-400" />
        <span className="text-xs font-medium text-gray-400 uppercase tracking-widest">
          Testimonials
        </span>
      </motion.div>

      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4"
      >
        <span className="text-white">What Our </span>
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-pink-400">
          Clients Say
        </span>
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.15 }}
        className="text-gray-500 text-base lg:text-lg max-w-xl mx-auto mb-8"
      >
        Trusted by 150+ businesses across the UAE and beyond
      </motion.p>

      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex justify-center gap-8 sm:gap-12"
      >
        {[
          { value: "150+", label: "Clients" },
          { value: "4.9", label: "Rating" },
          { value: "98%", label: "Recommend" }
        ].map(stat => (
          <div key={stat.label} className="text-center">
            <div className="text-xl sm:text-2xl font-bold text-white">
              {stat.value}
            </div>
            <div className="text-xs text-gray-500">{stat.label}</div>
          </div>
        ))}
      </motion.div>
    </div>
  );
});

SectionHeader.displayName = 'SectionHeader';

// ============================================
 

// ============================================
// MAIN COMPONENT
// ============================================
export const TestimonialsSection = () => {
  return (
    <section 
      className="relative py-16 sm:py-20 lg:py-28 bg-[#030303] overflow-hidden"
      id="testimonials"
      aria-labelledby="testimonials-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-violet-500/[0.03] rounded-full blur-[120px] translate-x-1/2" />
        <div className="absolute bottom-1/4 left-0 w-[300px] h-[300px] bg-pink-500/[0.03] rounded-full blur-[100px] -translate-x-1/2" />
        
        <div 
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
            backgroundSize: '40px 40px'
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <SectionHeader />

        {/* Desktop Grid */}
        <div className="hidden lg:grid grid-cols-3 gap-5">
          {testimonials.map((testimonial, i) => (
            <TestimonialCard 
              key={testimonial.id}
              testimonial={testimonial}
              index={i}
            />
          ))}
        </div>

        {/* Mobile/Tablet Carousel */}
        <MobileCarousel />

       </div>

      {/* Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": "Weblix Digital Agency",
            "aggregateRating": {
              "@type": "AggregateRating",
              "ratingValue": "4.9",
              "reviewCount": "150",
              "bestRating": "5"
            },
            "review": testimonials.slice(0, 3).map(t => ({
              "@type": "Review",
              "author": { "@type": "Person", "name": t.name },
              "reviewRating": {
                "@type": "Rating",
                "ratingValue": t.rating,
                "bestRating": 5
              },
              "reviewBody": t.quote
            }))
          })
        }}
      />
    </section>
  );
};

export default TestimonialsSection;