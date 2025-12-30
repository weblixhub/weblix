import React from 'react';
import { motion } from 'framer-motion';

interface BadgeProps {
  children: React.ReactNode;
}

export const Badge: React.FC<BadgeProps> = ({ children }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      className="inline-flex items-center space-x-2 rounded-full px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.15em] text-mint-400 bg-glass-100 border border-glass-border backdrop-blur-sm"
    >
      <div className="w-1 h-1 rounded-full bg-mint-500 animate-pulse" />
      <span>{children}</span>
    </motion.div>
  );
};