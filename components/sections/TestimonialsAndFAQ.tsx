import React, { useState, useRef, useEffect , useMemo} from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Star, Quote, ChevronLeft, ChevronRight, Play, Pause,
  HelpCircle, ChevronDown, ChevronUp, CheckCircle2, Sparkles,
  Users, ThumbsUp, Award, Target, Globe, Zap, Shield,
  MessageSquare, Clock, TrendingUp, ShoppingBag, Smartphone
} from 'lucide-react';

// ==========================================
// 1. SEO OPTIMIZED TESTIMONIALS DATA
// ==========================================
const testimonialsData = [
  {
    id: 1,
    name: "Ahmed Al Mansoori",
    role: "CEO, Dubai Luxury Cars",
    company: "Burak Drives",
    rating: 5,
    content: "Weblix transformed our luxury car rental business with a stunning website. Sales increased by 300% in the first month. Their attention to detail and understanding of the Dubai market is exceptional.",
    project: "Luxury Car Rental Platform",
    location: "Dubai, UAE",
    avatar: "👨‍💼",
    metrics: ["300% Sales Growth", "2.8s Load Time", "98% Satisfaction"],
    date: "March 2024"
  },
  {
    id: 2,
    name: "Sarah Johnson",
    role: "Marketing Director",
    company: "BeautyBrand UAE",
    rating: 5,
    content: "The TikTok marketing campaign by Weblix generated 50,000+ views and 200+ direct leads in 30 days. Their understanding of Gen Z marketing in Dubai is unmatched.",
    project: "TikTok Marketing Campaign",
    location: "Abu Dhabi, UAE",
    avatar: "👩‍💼",
    metrics: ["50K+ Views", "200+ Leads", "350% ROI"],
    date: "February 2024"
  },
  {
    id: 3,
    name: "Mohammed Hassan",
    role: "Owner",
    company: "HA Auto Garage",
    rating: 5,
    content: "Our garage website now ranks #1 on Google for 'car repair Dubai'. We get 50+ bookings weekly through the website. Weblix delivered exactly what they promised.",
    project: "Auto Garage Website",
    location: "Dubai, UAE",
    avatar: "👨‍🔧",
    metrics: ["#1 Google Rank", "50+ Weekly Bookings", "24h Delivery"],
    date: "January 2024"
  },
  {
    id: 4,
    name: "Fatima Al Raisi",
    role: "E-commerce Manager",
    company: "Luxury Abaya",
    rating: 5,
    content: "The e-commerce store they built increased our online sales by 400%. The virtual assistant integration saves us 20 hours weekly on order processing.",
    project: "E-commerce Store Setup",
    location: "Sharjah, UAE",
    avatar: "👩‍💻",
    metrics: ["400% Sales Increase", "20h/week Saved", "99% Uptime"],
    date: "December 2023"
  },
  {
    id: 5,
    name: "Raj Patel",
    role: "Startup Founder",
    company: "TechStart Dubai",
    rating: 5,
    content: "For AED 400, we got a professional website in 48 hours. Perfect for startups in Dubai looking to establish online presence quickly and affordably.",
    project: "Budget Website Launch",
    location: "Dubai Silicon Oasis",
    avatar: "👨‍🚀",
    metrics: ["AED 400 Cost", "48h Delivery", "100% Satisfaction"],
    date: "November 2023"
  }
];

// ==========================================
// 2. SEO OPTIMIZED FAQ DATA
// ==========================================
const faqData = [
  {
    id: 1,
    question: "How long does it take to build a website in Dubai?",
    answer: "Our Rapid Launch package delivers a professional website in 48 hours. Custom websites typically take 2-4 weeks depending on complexity. We're the fastest web development service in Dubai.",
    category: "Timeline",
    keywords: ["website timeline Dubai", "how long web development UAE", "fast website Dubai"]
  },
  {
    id: 2,
    question: "What's included in the AED 400 website package?",
    answer: "The AED 400 Rapid Launch includes: 1-page responsive design, SEO optimization, WhatsApp integration, hosting setup, and 30-day support. Perfect for startups and small businesses in Dubai.",
    category: "Pricing",
    keywords: ["affordable website Dubai", "AED 400 website package", "budget web design UAE"]
  },
  {
    id: 3,
    question: "Do you offer Arabic website development?",
    answer: "Yes! We specialize in bilingual (Arabic/English) websites. All our custom packages include Arabic language support, right-to-left design, and localization for the UAE market.",
    category: "Services",
    keywords: ["Arabic website Dubai", "bilingual web development UAE", "Arabic web design"]
  },
  {
    id: 4,
    question: "Can you help with Google ranking in Dubai?",
    answer: "Absolutely. Our SEO services are specifically optimized for Dubai and UAE search results. We guarantee improved rankings through technical SEO, local SEO, and content strategy.",
    category: "SEO",
    keywords: ["SEO Dubai", "Google ranking UAE", "Dubai SEO services"]
  },
  {
    id: 5,
    question: "What payment methods do you accept?",
    answer: "We accept all major payment methods in UAE: credit/debit cards, bank transfer, PayPal, and cash for Dubai-based clients. We also offer payment plans for larger projects.",
    category: "Payment",
    keywords: ["website payment Dubai", "UAE payment methods", "Dubai web design payment"]
  },
  {
    id: 6,
    question: "Do you provide ongoing maintenance?",
    answer: "Yes, we offer monthly maintenance packages starting from AED 200/month. This includes hosting, security updates, backups, and minor content updates. Essential for Dubai businesses.",
    category: "Support",
    keywords: ["website maintenance Dubai", "UAE web support", "Dubai maintenance packages"]
  },
  {
    id: 7,
    question: "Can you integrate with UAE payment gateways?",
    answer: "Yes, we integrate with all UAE payment gateways including Network International, Telr, PayTabs, and international options like Stripe and PayPal for Dubai businesses.",
    category: "E-commerce",
    keywords: ["UAE payment gateway", "Dubai e-commerce setup", "payment integration UAE"]
  },
  {
    id: 8,
    question: "What makes Weblix different in Dubai market?",
    answer: "We combine local UAE market expertise with cutting-edge technology. We understand Dubai's business landscape, offer the fastest delivery times, and provide 24/7 Arabic/English support.",
    category: "Company",
    keywords: ["best web agency Dubai", "top web developers UAE", "Dubai digital agency"]
  }
];

// ==========================================
// 3. TESTIMONIALS SECTION
// ==========================================
const TestimonialsSection = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const currentTestimonial = testimonialsData[activeTestimonial];

  // Auto-play testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setActiveTestimonial(prev => (prev + 1) % testimonialsData.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  // Handle touch swipe
  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'left') {
      setActiveTestimonial(prev => (prev + 1) % testimonialsData.length);
    } else {
      setActiveTestimonial(prev => (prev - 1 + testimonialsData.length) % testimonialsData.length);
    }
  };

  return (
    <section className="relative py-12 md:py-20 bg-gradient-to-b from-gray-900 to-black text-white" id="testimonials">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-blue-900/5 to-transparent" />
        <div className="absolute bottom-0 right-0 w-full h-1/2 bg-gradient-to-t from-purple-900/5 to-transparent" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
            <Users className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium text-gray-300">Client Success</span>
          </div>
          
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold mb-4">
            Trusted by
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">
              Dubai Businesses
            </span>
          </h2>
          
          <p className="text-gray-400 max-w-2xl mx-auto">
            See what our clients in UAE say about our digital solutions
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="max-w-4xl mx-auto mb-8">
          <div 
            className="relative rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-b from-white/[0.02] to-transparent"
            onTouchStart={(e) => {
              const touchStart = e.touches[0].clientX;
              const handleTouchEnd = (e: TouchEvent) => {
                const touchEnd = e.changedTouches[0].clientX;
                const diff = touchStart - touchEnd;
                if (Math.abs(diff) > 50) {
                  handleSwipe(diff > 0 ? 'left' : 'right');
                }
                document.removeEventListener('touchend', handleTouchEnd);
              };
              document.addEventListener('touchend', handleTouchEnd, { once: true });
            }}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentTestimonial.id}
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ duration: 0.2 }}
                className="p-6 md:p-8"
              >
                {/* Quote */}
                <div className="mb-6">
                  <Quote className="w-8 h-8 text-emerald-400/30 mb-4" />
                  <p className="text-lg md:text-xl text-gray-300 italic mb-6">
                    "{currentTestimonial.content}"
                  </p>
                </div>

                {/* Client Info */}
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="text-3xl">{currentTestimonial.avatar}</div>
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-bold text-white">{currentTestimonial.name}</h3>
                        <div className="flex">
                          {[...Array(5)].map((_, i) => (
                            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                          ))}
                        </div>
                      </div>
                      <p className="text-sm text-gray-400">
                        {currentTestimonial.role}, {currentTestimonial.company}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">{currentTestimonial.location} • {currentTestimonial.date}</p>
                    </div>
                  </div>
                </div>

                {/* Metrics */}
                <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-3">
                  {currentTestimonial.metrics.map((metric, idx) => (
                    <div key={idx} className="p-3 rounded-lg bg-white/5 text-center">
                      <div className="text-sm font-bold text-white">{metric}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Navigation */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 max-w-4xl mx-auto">
          {/* Dots */}
          <div className="flex gap-2">
            {testimonialsData.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveTestimonial(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === activeTestimonial 
                    ? 'w-6 bg-gradient-to-r from-emerald-400 to-cyan-400' 
                    : 'bg-white/20'
                }`}
              />
            ))}
          </div>

          {/* Controls */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsAutoPlaying(!isAutoPlaying)}
              className="px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm flex items-center gap-2"
            >
              {isAutoPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  <span>Pause</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  <span>Auto-play</span>
                </>
              )}
            </button>

            <div className="flex gap-2">
              <button
                onClick={() => handleSwipe('right')}
                className="p-2 rounded-full bg-white/5 border border-white/10"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => handleSwipe('left')}
                className="p-2 rounded-full bg-white/5 border border-white/10"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* SEO Content */}
      <div className="hidden">
        <h3>Web Development Testimonials Dubai | Website Design Reviews UAE</h3>
        <p>Client testimonials and reviews for Weblix digital agency in Dubai, UAE. See what businesses say about our web development, digital marketing, and SEO services.</p>
        {testimonialsData.map(testimonial => (
          <div key={testimonial.id}>
            <h4>{testimonial.name} - {testimonial.company}</h4>
            <p>{testimonial.content}</p>
            <p>Location: {testimonial.location}</p>
            <p>Project: {testimonial.project}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

// ==========================================
// 4. FAQ SECTION
// ========================================== 

const FAQSection = () => {
  const [openFaqs, setOpenFaqs] = useState<number[]>([]);
  const [activeCategory, setActiveCategory] = useState<string>("all");

  // Memoized categories
  const categories = useMemo(() => {
    return [
      { id: "all", name: "All Questions", count: faqData.length },
      ...["Timeline", "Pricing", "Services", "SEO"].map(cat => ({
        id: cat,
        name: cat,
        count: faqData.filter(f => f.category === cat).length,
      })),
    ];
  }, []);

  // Filtered FAQs
  const filteredFaqs = useMemo(() => {
    return activeCategory === "all"
      ? faqData
      : faqData.filter(faq => faq.category === activeCategory);
  }, [activeCategory]);

  const toggleFaq = (id: number) => {
    setOpenFaqs(prev =>
      prev.includes(id) ? prev.filter(faqId => faqId !== id) : [...prev, id]
    );
  };

  return (
    <section className="relative py-12 md:py-20 bg-black text-white" id="faq">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-cyan-900/10 to-transparent rounded-full blur-xl" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-purple-900/10 to-transparent rounded-full blur-xl" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-4">
            <HelpCircle className="w-4 h-4 text-cyan-400" />
            <span className="text-sm font-medium text-gray-300">FAQ</span>
          </div>

          <h2 className="text-3xl lg:text-4xl font-bold mb-4">
            Frequently Asked
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              Questions
            </span>
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Common questions about our web development and digital marketing services in Dubai, UAE
          </p>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setActiveCategory(category.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                  activeCategory === category.id
                    ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white"
                    : "bg-white/5 text-gray-400 hover:text-white"
                }`}
              >
                {category.name} ({category.count})
              </button>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="max-w-3xl mx-auto">
          {filteredFaqs.map(faq => (
            <div key={faq.id} className="mb-3">
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full text-left p-4 md:p-6 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition flex items-center justify-between gap-4"
              >
                <div className="flex-1">
                  <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/10 mb-2 inline-block">
                    {faq.category}
                  </span>
                  <h3 className="text-lg font-bold text-white">{faq.question}</h3>
                </div>
                {openFaqs.includes(faq.id) ? (
                  <ChevronUp className="w-5 h-5 text-cyan-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400" />
                )}
              </button>

              <AnimatePresence initial={false}>
                {openFaqs.includes(faq.id) && (
                  <motion.div
                    initial={{ opacity: 0, scaleY: 0.9 }}
                    animate={{ opacity: 1, scaleY: 1 }}
                    exit={{ opacity: 0, scaleY: 0.9 }}
                    transition={{ duration: 0.2 }}
                    className="origin-top overflow-hidden"
                  >
                    <div className="p-4 md:p-6 rounded-b-xl bg-white/5 border border-white/10 border-t-0">
                      <p className="text-gray-300 mb-4">{faq.answer}</p>
                      <div className="flex flex-wrap gap-2">
                        {faq.keywords.map((keyword, idx) => (
                          <span
                            key={idx}
                            className="px-3 py-1 text-xs rounded-full bg-white/5 text-gray-400"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};


// ==========================================
// 5. COMBINED SECTIONS COMPONENT
// ==========================================
export const TestimonialsAndFAQ = () => {
  return (
    <>
      <TestimonialsSection />
      <FAQSection />
      
      {/* Performance CSS */}
      <style jsx global>{`
        /* Smooth transitions */
        .faq-transition {
          transition: all 0.2s ease;
        }
        
        /* Optimize for mobile */
        @media (max-width: 768px) {
          .mobile-optimize {
            -webkit-tap-highlight-color: transparent;
          }
        }
        
        /* Accessibility */
        @media (prefers-reduced-motion: reduce) {
          * {
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>
    </>
  );
};

export default TestimonialsAndFAQ;