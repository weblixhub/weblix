import { useEffect } from 'react';
import Lenis from 'lenis';

const SmoothScroll = () => {
  useEffect(() => {
    // Respect reduced motion
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    // Disable on touch devices (LOW-END SAFE)
    const isTouch =
      'ontouchstart' in window || navigator.maxTouchPoints > 0;

    if (isTouch) return;

    const lenis = new Lenis({
      duration: 0.9,          // Shorter = less CPU
      lerp: 0.08,             // Balanced smoothness
      smoothWheel: true,
      smoothTouch: false,
      wheelMultiplier: 1,
      infinite: false,
    });

    let rafId: number;

    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };

    rafId = requestAnimationFrame(raf);

    // One-time resize after load only
    const handleLoad = () => lenis.resize();
    window.addEventListener('load', handleLoad);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      window.removeEventListener('load', handleLoad);
    };
  }, []);

  return null;
};

export default SmoothScroll;
