import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MessageCircle } from 'lucide-react';

const actions = [
  { 
    id: 1,
    icon: MessageCircle, 
    label: "WhatsApp", 
    href: "https://wa.me/+966578789448", 
    color: "text-[#25D366]", 
    border: "group-hover:border-[#25D366]",
    glow: "group-hover:shadow-[0_0_20px_rgba(37,211,102,0.6)]",
    bg: "group-hover:bg-[#25D366]",
    pulse: true
  },
  { 
    id: 2,
    icon: Phone, 
    label: "Call Us", 
    href: "tel:+971500000000", 
    color: "text-blue-500", 
    border: "group-hover:border-blue-500",
    glow: "group-hover:shadow-[0_0_20px_rgba(59,130,246,0.6)]",
    bg: "group-hover:bg-blue-500",
    pulse: false
  },
  { 
    id: 3,
    icon: Mail, 
    label: "Email", 
    href: "mailto:hello@weblix.ae", 
    color: "text-red-500", 
    border: "group-hover:border-red-500",
    glow: "group-hover:shadow-[0_0_20px_rgba(239,68,68,0.6)]",
    bg: "group-hover:bg-red-500",
    pulse: false
  }
];

const FloatingActionButtons = () => {
  return (
    <div className="fixed bottom-6 right-6 z-[999] flex flex-col gap-4 pointer-events-auto">
      
      {actions.map((action, i) => (
        <motion.a
          key={action.id}
          href={action.href}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 1 + (i * 0.1), type: "spring" }} // Delays entrance so it doesn't clash with hero load
          className="group relative flex items-center justify-end"
        >
          {/* Tooltip Label (Slides out on hover) */}
          <span className="absolute right-16 px-3 py-1.5 rounded-lg bg-black/90 text-white text-xs font-bold uppercase tracking-wider opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 pointer-events-none whitespace-nowrap border border-white/10 shadow-xl hidden md:block">
            {action.label}
          </span>

          {/* The Orb */}
          <motion.div
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            className={`
              relative w-12 h-12 md:w-14 md:h-14 rounded-full 
              bg-black/40 backdrop-blur-md 
              border border-white/10 ${action.border} 
              flex items-center justify-center 
              shadow-2xl transition-all duration-300
              ${action.glow}
            `}
          >
            {/* Pulse Ring for WhatsApp */}
            {action.pulse && (
              <span className="absolute inset-0 rounded-full border border-[#25D366] opacity-0 animate-ping" />
            )}

            {/* Icon */}
            <action.icon 
              size={24} 
              className={`transition-colors duration-300 ${action.color} group-hover:text-white relative z-10`} 
            />

            {/* Fill Effect on Hover */}
            <div className={`absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${action.bg}`} />
            
          </motion.div>
        </motion.a>
      ))}

    </div>
  );
};

export default FloatingActionButtons;
