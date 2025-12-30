"use client";
import React, { useRef, useEffect } from 'react';
import { motion, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { Home, Briefcase, Mail, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // Or 'next/link' if using Next.js

// --- Data for the navigation links ---
const navLinks = [
  { icon: Home, label: "Return Home", href: "/" },
  { icon: Briefcase, label: "View Our Services", href: "/services" },
  { icon: Mail, label: "Contact Us", href: "/contact" },
];

// --- A lightweight, interactive particle background ---
const ParticleBackground = () => {
  // We'll use a single mouse move listener on the parent for performance
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Static grid pattern for texture */}
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:30px_30px]" />
      
      {/* Floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white/10"
          initial={{
            x: `${Math.random() * 100}vw`,
            y: `${Math.random() * 100}vh`,
            scale: Math.random() * 0.5 + 0.5,
          }}
          animate={{
            x: `calc(${Math.random() * 100}vw - 50%)`,
            y: `calc(${Math.random() * 100}vh - 50%)`,
          }}
          transition={{
            duration: 20 + Math.random() * 20,
            repeat: Infinity,
            repeatType: 'mirror',
            ease: 'easeInOut',
          }}
          style={{
            width: `${Math.random() * 3 + 1}px`,
            height: `${Math.random() * 3 + 1}px`,
          }}
        />
      ))}
    </div>
  );
};

// --- Main 404 Page Component ---
const NotFoundPage = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  // --- Cursor Light Effect ---
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const { left, top } = containerRef.current.getBoundingClientRect();
      mouseX.set(e.clientX - left);
      mouseY.set(e.clientY - top);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  const smoothMouseX = useSpring(mouseX, { stiffness: 200, damping: 40, mass: 0.1 });
  const smoothMouseY = useSpring(mouseY, { stiffness: 200, damping: 40, mass: 0.1 });
  
  return (
    <section 
      ref={containerRef}
      className="relative h-screen w-full flex flex-col items-center justify-center text-white bg-black overflow-hidden"
    >
      <ParticleBackground />
      
      {/* Interactive Cursor Light */}
      <motion.div 
        className="pointer-events-none absolute -inset-px rounded-full"
        style={{
          background: useTransform(
            [smoothMouseX, smoothMouseY],
            ([x, y]) => `radial-gradient(600px circle at ${x}px ${y}px, rgba(14, 165, 233, 0.15), transparent 80%)`
          ),
        }}
      />

      <div className="relative z-10 text-center px-4">
        {/* Interactive "404" Glitch Text */}
        <motion.div
          className="relative text-8xl sm:text-9xl md:text-[200px] lg:text-[250px] font-black"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span 
            className="glitch-text"
            data-text="404"
          >
            404
          </span>
        </motion.div>
        
        {/* Subtitle and Message */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-2xl md:text-3xl font-bold text-white mt-4"
        >
          Page Lost in Orbit
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="text-lg text-gray-400 mt-4 max-w-lg mx-auto"
        >
          It seems you've drifted into uncharted territory. The page you're looking for might have been moved, deleted, or never existed.
        </motion.p>

        {/* Navigation Links */}
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.1, delayChildren: 0.7 }}
          className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          {navLinks.map((link) => (
            <motion.div
              key={link.href}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
              }}
              whileHover={{ y: -5, scale: 1.05 }}
              className="w-full sm:w-auto"
            >
              <Link 
                to={link.href} 
                className="group w-full flex items-center justify-between gap-4 p-4 bg-white/5 border border-white/10 rounded-lg backdrop-blur-sm hover:bg-white/10 hover:border-white/20 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <link.icon className="w-5 h-5 text-cyan-400" />
                  <span className="font-semibold">{link.label}</span>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-white group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* CSS for the Glitch Effect */}
      <style jsx global>{`
        .glitch-text {
          position: relative;
          color: white;
          text-shadow: 0 0 5px rgba(0, 255, 255, 0.5), 0 0 10px rgba(0, 255, 255, 0.3);
          transition: text-shadow 0.3s ease-in-out;
        }
        .glitch-text:hover {
          text-shadow: 0 0 15px rgba(255, 0, 255, 0.7), 0 0 25px rgba(255, 0, 255, 0.5);
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: black;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
        }
        .glitch-text:hover::before {
          left: 2px;
          text-shadow: -2px 0 #ff00ff;
          animation: glitch-anim-1 2s infinite linear alternate-reverse;
        }
        .glitch-text:hover::after {
          left: -2px;
          text-shadow: -2px 0 #00ffff, 2px 2px #ff00ff;
          animation: glitch-anim-2 2s infinite linear alternate-reverse;
        }
        @keyframes glitch-anim-1 {
          0% { clip: rect(42px, 9999px, 44px, 0); }
          5% { clip: rect(17px, 9999px, 92px, 0); }
          10% { clip: rect(81px, 9999px, 2px, 0); }
          15% { clip: rect(81px, 9999px, 98px, 0); }
          /* ... add more steps for a more complex glitch ... */
          100% { clip: rect(25px, 9999px, 130px, 0); }
        }
        @keyframes glitch-anim-2 {
          0% { clip: rect(25px, 9999px, 115px, 0); }
          5% { clip: rect(10px, 9999px, 120px, 0); }
          /* ... add more steps ... */
          100% { clip: rect(85px, 9999px, 60px, 0); }
        }
      `}</style>
    </section>
  );
};

export default NotFoundPage;