import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

// --- FIXED COMPONENT: FooterLink ---
interface FooterLinkProps {
  href: string;
  children: React.ReactNode;
  isExternal?: boolean;
}

const FooterLink: React.FC<FooterLinkProps> = ({ href, children, isExternal }) => {
  // Animation Container
  const content = (
    <motion.div
      initial="initial"
      whileHover="hover"
      // Added h-[24px] to enforce height and hide the second span
      className="relative block h-[24px] overflow-hidden whitespace-nowrap text-neutral-400 hover:text-white transition-colors duration-300 cursor-pointer"
    >
      <motion.div
        variants={{
          initial: { y: 0 },
          hover: { y: "-100%" },
        }}
        transition={{ duration: 0.25, ease: "easeInOut" }}
        className="flex flex-col"
      >
        {/* 1. Normal Text */}
        <span className="block h-[24px] leading-[24px]">{children}</span>
        
        {/* 2. Hover Text (Blue) - sits directly below */}
        <span className="block h-[24px] leading-[24px] text-blue-500 font-medium">
          {children}
        </span>
      </motion.div>
    </motion.div>
  );

  // External Link logic
  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className="block w-fit">
        {content}
      </a>
    );
  }

  // Internal Link logic
  return (
    <Link to={href} className="block w-fit">
      {content}
    </Link>
  );
};

// --- WIDGET: Time ---
const TimeWidget = () => {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const options: Intl.DateTimeFormatOptions = {
        timeZone: 'Asia/Dubai',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(now));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!time) return <span className="text-sm font-mono text-neutral-500">--:--</span>;

  return (
    <div className="flex items-center gap-2">
      <div className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-500 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
      </div>
      <span className="text-sm font-mono font-medium text-neutral-300 tracking-widest">
        {time} <span className="text-neutral-600">DXB</span>
      </span>
    </div>
  );
};

// --- MAIN FOOTER ---
export const Footer: React.FC = () => {
  const sitemap = ["Home", "Services", "Work", "Agency", "Contact"];

  const socials = [
    { label: "WhatsApp", url: "https://wa.me/+966578789448" },
    { label: "Facebook", url: "https://www.facebook.com/profile.php?id=61585312277448" },
    { label: "Instagram", url: "https://instagram.com" },
    { label: "TikTok", url: "https://tiktok.com" }
  ];

  return (
    <footer className="relative bg-black pt-24 overflow-hidden border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 mb-32">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 md:gap-8">

          {/* Col 1: Brand */}
          <div className="flex flex-col gap-6">
            <div className="flex items-center gap-2 text-white font-bold text-xl tracking-tight">
              <div className="w-3 h-3 bg-blue-600 rounded-full shadow-[0_0_10px_#2563eb]" />
              Weblix.
            </div>
            <p className="text-neutral-500 text-sm leading-relaxed max-w-[200px]">
              Dubai's cinematic digital agency.
            </p>
          </div>

          {/* Col 2: Socials */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-600 mb-2">Connect</h4>
            {socials.map((item) => (
              <FooterLink key={item.label} href={item.url} isExternal={true}>
                {item.label}
              </FooterLink>
            ))}
          </div>

          {/* Col 3: Sitemap */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-600 mb-2">Explore</h4>
            {sitemap.map((item) => {
              const linkPath = item === "Home" ? "/" : `/${item.toLowerCase()}`;
              return (
                <FooterLink key={item} href={linkPath} isExternal={false}>
                  {item}
                </FooterLink>
              );
            })}
          </div>

          {/* Col 4: Time */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-neutral-600 mb-2">Agency Status</h4>
            <TimeWidget />
            <div className="mt-auto">
              <p className="text-[10px] text-neutral-600 uppercase tracking-widest leading-relaxed">
                Dubai Silicon Oasis, UAE<br />
                © 2024 Weblix Agency.
              </p>
            </div>
          </div>

        </div>
      </div>

      {/* Signature */}
      <div className="relative w-full overflow-hidden select-none pointer-events-none">
        <motion.h1
          className="text-[23vw] leading-[0.8] font-black text-center tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-neutral-800 to-black whitespace-nowrap"
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          viewport={{ once: true }}
        >
          WEBLIX
        </motion.h1>
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
      </div>
    </footer>
  );
};
