"use client";
import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Quote } from 'lucide-react';

// --- Data for the testimonials ---
const testimonials = [
  {
    id: 1,
    name: "Alex Sterling",
    role: "CEO, Tech Innovate",
    quote: "Working with them was a game-changer. Their attention to detail and creative vision transformed our brand and skyrocketed our engagement.",
    avatarUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=256&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Sarah Chen",
    role: "CTO, Nexus Dynamics",
    quote: "The technical execution was flawless. They delivered a highly scalable and performant platform on time and on budget. A truly professional team.",
    avatarUrl: "https://images.unsplash.com/photo-1573496359-136d4755f324?q=80&w=256&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "James Thorne",
    role: "Founder, Apex Solutions",
    quote: "Our conversion rates have more than doubled since the launch. The new user experience is intuitive, elegant, and simply works.",
    avatarUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Linda Wu",
    role: "Product Lead, Orbit Inc.",
    quote: "They are not just developers; they are partners. Their strategic insights and commitment to our success were invaluable.",
    avatarUrl: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=256&auto=format&fit=crop"
  }
];

// --- Sub-Component: The Interactive Testimonial Card ---
const TestimonialCard = ({ testimonial }: { testimonial: typeof testimonials[0] }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Cursor-based parallax effect logic
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.innerWidth < 768) return;
    const { left, top, width, height } = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - left - width / 2) / 25;
    const y = (e.clientY - top - height / 2) / 25;
    cardRef.current.style.transform = `rotateY(${x}deg) rotateX(${-y}deg)`;
  };
  
  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'rotateY(0deg) rotateX(0deg)';
  };

  return (
    <div 
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-full p-8 rounded-2xl bg-gray-900/60 backdrop-blur-lg border border-white/10 transition-transform duration-300 ease-out"
      style={{ transformStyle: 'preserve-3d' }}
    >
      <Quote className="absolute top-6 left-6 w-10 h-10 text-cyan-500/20" strokeWidth={1.5}/>
      <p className="relative z-10 text-lg text-gray-300 leading-relaxed mb-6">
        "{testimonial.quote}"
      </p>
      <div className="flex items-center gap-4 pt-4 border-t border-white/10">
        <img src={testimonial.avatarUrl} alt={testimonial.name} className="w-12 h-12 rounded-full object-cover border-2 border-cyan-500/50"/>
        <div>
          <h4 className="font-bold text-white">{testimonial.name}</h4>
          <p className="text-sm text-cyan-400">{testimonial.role}</p>
        </div>
      </div>
    </div>
  );
};

// --- Main Section Component ---
const TestimonialsCarousel = () => {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ['start end', 'end start']
  });
  
  // Parallax for the entire section
  const y = useTransform(scrollYProgress, [0, 1], ['-10%', '10%']);

  // For the 3D carousel effect
  const x = useTransform(scrollYProgress, [0, 1], ['0%', '-50%']); // Adjust '-50%' based on number of cards
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const rotate = useTransform(scrollYProgress, [0, 1], [5, -5]);

  return (
    <section ref={targetRef} className="relative py-24 md:py-32 bg-black text-white overflow-hidden">
      {/* Background Elements */}
      <motion.div style={{ y }} className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-b from-gray-950 to-black" />
        {/* Floating particles */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div 
            key={i}
            className="absolute w-1 h-1 bg-cyan-500 rounded-full"
            initial={{ opacity: 0, x: Math.random() * 100 + 'vw', y: Math.random() * 100 + 'vh' }}
            animate={{ opacity: [0, 0.3, 0], scale: [1, 1.5, 1] }}
            transition={{ duration: 10 + Math.random() * 10, repeat: Infinity, delay: i * 2 }}
          />
        ))}
      </motion.div>

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
            Trusted by the Best
          </h2>
          <p className="text-lg text-gray-400">
            Our clients' success is our greatest achievement. Hear what they have to say about our partnership.
          </p>
        </motion.div>

        {/* --- DESKTOP: 3D Horizontal Carousel --- */}
        <div className="hidden lg:block">
          <motion.div 
            className="flex gap-8"
            style={{ x, scale, rotate, perspective: '1200px' }}
          >
            {testimonials.map((t) => (
              <div key={t.id} className="w-[450px] flex-shrink-0">
                <TestimonialCard testimonial={t} />
              </div>
            ))}
            {/* Duplicate for seamless loop effect if desired, but scroll-based works well */}
          </motion.div>
        </div>

        {/* --- MOBILE/TABLET: Vertical Stack --- */}
        <div className="lg:hidden grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <TestimonialCard testimonial={t} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsCarousel;