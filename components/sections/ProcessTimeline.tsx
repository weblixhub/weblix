import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle2, ShieldCheck, TrendingUp, Award } from 'lucide-react';

// --- DATA: STUDIO PARTNERS & REVIEWS ---
const stats = [
  { label: "Audience Score", value: "98%", icon: Star, color: "text-yellow-500" },
  { label: "Production ROI", value: "4.5x", icon: TrendingUp, color: "text-green-500" },
  { label: "Industry Awards", value: "12", icon: Award, color: "text-blue-500" },
];

const reviews = [
  {
    id: 1,
    client: "HA Auto Garage",
    role: "CEO",
    location: "Dubai, UAE",
    rating: 5,
    text: "Weblix treated our website like a blockbuster movie. The booking system they coded works flawlessly, and our SEO ranking hit page 1 in two weeks.",
    tag: "Custom Development"
  },
  {
    id: 2,
    client: "Velvet Fashion",
    role: "Founder",
    location: "Abu Dhabi",
    rating: 5,
    text: "I was skeptical about the 350 AED marketing package, but the results speak for themselves. Our TikTok ads went viral instantly.",
    tag: "Viral Marketing"
  },
  {
    id: 3,
    client: "Burak Drives",
    role: "Director",
    location: "Dubai Marina",
    rating: 5,
    text: "The luxury feel they created for our rental fleet is unmatched. They understand the premium Dubai aesthetic perfectly.",
    tag: "Luxury UI/UX"
  }
];

// --- LOGO COMPONENT ---
// (Using text as logos for performance, but styled to look like brands)
const brands = ["EMAAR", "DAMAC", "NOON", "TALABAT", "CAREEM", "ETISALAT"];

const LogoTicker = () => (
  <div className="flex flex-wrap justify-center gap-8 md:gap-16 opacity-40 grayscale hover:grayscale-0 transition-all duration-700">
    {brands.map((brand, i) => (
      <motion.div 
        key={i}
        whileHover={{ scale: 1.1, color: "#fff", opacity: 1 }}
        className="text-2xl md:text-3xl font-black text-white/50 cursor-default select-none tracking-widest"
      >
        {brand}*
      </motion.div>
    ))}
  </div>
);

// --- MAIN COMPONENT ---
export const TrustSignals = () => {
  return (
    <section className="relative py-24 bg-[#0A0A0A] text-white border-t border-white/5 overflow-hidden">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-50" />
      <div className="absolute -left-20 top-40 w-64 h-64 bg-blue-600/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* 1. TOP STATS ROW (Counter Animation) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24 border-b border-white/5 pb-12">
           {stats.map((stat, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               transition={{ delay: i * 0.1 }}
               className="flex items-center gap-4 justify-center md:justify-start"
             >
                <div className={`p-3 rounded-2xl bg-white/5 border border-white/10 ${stat.color} bg-opacity-10`}>
                   <stat.icon size={24} />
                </div>
                <div>
                   <h3 className="text-4xl font-bold text-white tracking-tight">{stat.value}</h3>
                   <p className="text-xs text-gray-500 uppercase tracking-widest">{stat.label}</p>
                </div>
             </motion.div>
           ))}
        </div>

        {/* 2. HEADER */}
        <div className="text-center mb-16">
           <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6">
              <ShieldCheck size={14} className="text-green-500" />
              Verified Productions
           </div>
           <h2 className="text-4xl md:text-5xl font-bold mb-4">
              The Critics' <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Consensus.</span>
           </h2>
           <p className="text-gray-400 max-w-xl mx-auto text-sm md:text-base">
              We don't just launch websites; we launch businesses. Here is what our partners in Dubai have to say.
           </p>
        </div>

        {/* 3. TESTIMONIAL GRID */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
           {reviews.map((review, i) => (
             <motion.div
               key={review.id}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               transition={{ delay: i * 0.1 }}
               whileHover={{ y: -5 }}
               className="relative p-8 rounded-3xl bg-[#111] border border-white/5 group hover:border-white/20 transition-all duration-300"
             >
                {/* Verified Badge */}
                <div className="absolute top-6 right-6 text-green-500/20 group-hover:text-green-500 transition-colors">
                   <CheckCircle2 size={24} />
                </div>

                {/* Stars */}
                <div className="flex gap-1 mb-6">
                   {[...Array(5)].map((_, i) => (
                      <Star key={i} size={14} className="fill-yellow-500 text-yellow-500" />
                   ))}
                </div>

                {/* Review Text */}
                <p className="text-gray-300 text-sm leading-relaxed mb-8">
                   "{review.text}"
                </p>

                {/* Footer Info */}
                <div className="border-t border-white/5 pt-6 flex items-center justify-between">
                   <div>
                      <h4 className="text-white font-bold text-sm">{review.client}</h4>
                      <p className="text-xs text-gray-500">{review.location}</p>
                   </div>
                   <span className="text-[10px] font-mono uppercase bg-white/5 px-2 py-1 rounded text-gray-400">
                      {review.tag}
                   </span>
                </div>
             </motion.div>
           ))}
        </div>

        {/* 4. CLIENT LOGO WALL (Static but interactive) */}
        <div className="text-center">
           <p className="text-xs font-mono text-gray-600 uppercase tracking-[0.3em] mb-8">
              Trusted Industry Leaders
           </p>
           <LogoTicker />
           <p className="text-[10px] text-gray-700 mt-8 italic">* Representative of client caliber in UAE region.</p>
        </div>

      </div>
    </section>
  );
};