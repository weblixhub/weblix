import React from 'react';
import { Star, Quote, CheckCircle2, BadgeCheck } from 'lucide-react';

// --- DATA: REALISTIC DUBAI REVIEWS ---
const reviews = [
  {
    id: 1,
    name: "Ahmed Al-Mansouri",
    role: "Founder, Dubai Estates",
    text: "We chose the 2,500 AED package. The ROI has been incredible. The site is faster than our competitors, and the bilingual Arabic support is flawless.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=200&h=200&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "Sarah Jenkins",
    role: "CEO, Glow Boutique UAE",
    text: "Started with the 400 AED plan just to test them. I was shocked by the quality. We upgraded to the full marketing package last month.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1573496359-7013ac2bebb4?q=80&w=200&h=200&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "Rashid Tech",
    role: "Tech Startup Abu Dhabi",
    text: "Finally, an agency that codes. No WordPress lag. Our Next.js site flies, and our Google ranking hit page 1 in 3 weeks.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=200&h=200&auto=format&fit=crop"
  },
  {
    id: 4,
    name: "Elena V.",
    role: "Marketing Dir, LuxLife",
    text: "The cinematic animations are stunning. Clients keep asking who built our site. Weblix is the best kept secret in the Middle East.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=200&h=200&auto=format&fit=crop"
  },
  {
    id: 5,
    name: "Omar K.",
    role: "Owner, Al-Barsha Logistics",
    text: "Professional, fast, and transparent pricing. No hidden fees. They delivered exactly what they promised on time.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=200&h=200&auto=format&fit=crop"
  }
];

// --- SUB-COMPONENT: REVIEW CARD ---
const ReviewCard = ({ review }: { review: typeof reviews[0] }) => (
  <div className="group relative flex-shrink-0 w-[300px] md:w-[450px] p-6 md:p-8 rounded-3xl bg-[#0A0A0A] border border-white/10 hover:border-blue-500/50 hover:bg-white/[0.02] transition-all duration-300 mx-3 cursor-default">
    
    {/* Decorative Quote Icon */}
    <Quote className="absolute top-6 right-6 text-white/5 w-10 h-10 rotate-180 group-hover:text-blue-500/20 transition-colors" />

    {/* Header */}
    <div className="flex items-center gap-4 mb-5">
      <div className="relative">
          <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border border-white/10 object-cover" />
          <div className="absolute -bottom-1 -right-1 bg-black rounded-full p-0.5">
            <CheckCircle2 size={14} className="text-blue-500 fill-black" />
          </div>
      </div>
      <div>
        <h4 className="text-white font-bold text-sm md:text-base flex items-center gap-2">
           {review.name} 
        </h4>
        <p className="text-xs text-gray-500 uppercase tracking-wider">{review.role}</p>
      </div>
    </div>

    {/* Stars */}
    <div className="flex gap-1 mb-4">
      {[...Array(5)].map((_, i) => (
        <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
      ))}
    </div>

    {/* Text */}
    <p className="text-gray-400 leading-relaxed text-sm md:text-base font-light group-hover:text-gray-300 transition-colors">
      "{review.text}"
    </p>
  </div>
);

// --- MAIN COMPONENT ---
export const Testimonials = () => {
  return (
    <section className="relative py-24 md:py-32 bg-black overflow-hidden border-t border-white/5" id="reviews">
      
      {/* 1. EMBEDDED STYLES FOR SMOOTH ANIMATION (NO CONFIG NEEDED) */}
      <style>{`
        @keyframes scroll {
          0% { transform: translate3d(0, 0, 0); }
          100% { transform: translate3d(-50%, 0, 0); }
        }
        @keyframes scroll-reverse {
          0% { transform: translate3d(-50%, 0, 0); }
          100% { transform: translate3d(0, 0, 0); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
          will-change: transform;
        }
        .animate-scroll-reverse {
          animation: scroll-reverse 20s linear infinite;
          will-change: transform;
        }
        /* Pause animation on hover */
        .marquee-container:hover .animate-scroll,
        .marquee-container:hover .animate-scroll-reverse {
          animation-play-state: paused;
        }
      `}</style>

      {/* Background Ambience */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03]" />
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-transparent to-black pointer-events-none z-10" />

      <div className="max-w-7xl mx-auto px-6 mb-16 text-center relative z-20">
         <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-500 text-xs font-bold uppercase tracking-widest mb-6">
            <Star size={12} fill="currentColor" /> Verified Reviews
         </div>
         <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            The Critics <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">Love It.</span>
         </h2>
         <p className="text-gray-400 max-w-xl mx-auto">
            Join 100+ businesses in UAE who trusted Weblix to handle their digital production.
         </p>
      </div>

      {/* --- Marquee Container (Hover to Pause) --- */}
      <div className="marquee-container relative z-0 space-y-8">
        
        {/* Row 1: Left */}
        <div className="relative flex overflow-hidden">
          {/* Side Fades */}
          <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
          <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />
          
          <div className="animate-scroll flex min-w-full">
            {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
              <ReviewCard  review={review} />
            ))}
          </div>
        </div>

        {/* Row 2: Right */}
        <div className="relative flex overflow-hidden">
           {/* Side Fades */}
           <div className="absolute top-0 left-0 w-20 md:w-40 h-full bg-gradient-to-r from-black to-transparent z-20 pointer-events-none" />
           <div className="absolute top-0 right-0 w-20 md:w-40 h-full bg-gradient-to-l from-black to-transparent z-20 pointer-events-none" />

          <div className="animate-scroll-reverse flex min-w-full">
            {[...reviews, ...reviews, ...reviews, ...reviews].map((review, i) => (
              <ReviewCard review={review} />
            ))}
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="mt-20 pt-10 border-t border-white/5 flex flex-wrap justify-center gap-8 md:gap-16 opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
         {/* Fake Tech Logos for Authority */}
         <div className="flex items-center gap-2 text-white font-bold text-xl"><BadgeCheck /> Google Reviews</div>
         <div className="flex items-center gap-2 text-white font-bold text-xl"><BadgeCheck /> Trustpilot</div>
         <div className="flex items-center gap-2 text-white font-bold text-xl"><BadgeCheck /> Clutch.co</div>
      </div>

    </section>
  );
};