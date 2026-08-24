import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUp } from 'lucide-react';

export const BackToTop: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const totalScrollHeight = document.documentElement.scrollHeight - window.innerHeight;

      // Show when scrolled past 500px
      if (currentScrollY > 500) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }

      // Calculate progress percentage for subtle circular indicator
      if (totalScrollHeight > 0) {
        const progress = Math.min(Math.max((currentScrollY / totalScrollHeight) * 100, 0), 100);
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  // Circumference for circular progress (r = 18 => C = 2 * PI * 18 ≈ 113.1)
  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-6 right-6 z-40"
        >
          <motion.button
            id="back-to-top-button"
            onClick={scrollToTop}
            whileHover={{ scale: 1.08, y: -2 }}
            whileTap={{ scale: 0.94 }}
            aria-label="Retour en haut de page"
            title="Retour en haut de page"
            className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#121216]/90 backdrop-blur-md border border-[#d4af37]/40 hover:border-[#d4af37] text-[#d4af37] hover:text-black shadow-2xl transition-all duration-300 cursor-pointer overflow-hidden"
          >
            {/* Hover Background Gold Fill */}
            <div className="absolute inset-0 bg-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full pointer-events-none" />

            {/* Circular Progress SVG Ring */}
            <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none p-0.5">
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-zinc-800"
                strokeWidth="2"
                fill="none"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                className="stroke-[#d4af37] transition-all duration-150"
                strokeWidth="2"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
              />
            </svg>

            {/* Arrow Icon */}
            <ArrowUp className="w-5 h-5 relative z-10 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </motion.button>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
