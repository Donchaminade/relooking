import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Calendar, Sparkles, CheckCircle2 } from 'lucide-react';
import { HERO_IMAGE, METRIC_STATS, PILLARS_TICKER } from '../data/mockData';

interface HeroProps {
  onDiscoverClick: () => void;
  onAppointmentClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onDiscoverClick,
  onAppointmentClick
}) => {
  return (
    <section className="relative min-h-[92vh] flex flex-col justify-between overflow-hidden bg-[#09090b]">
      {/* Background Image with Parallax & Subtle Zoom */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.25, 1, 0.5, 1] }}
          className="w-full h-full"
        >
          <img
            src={HERO_IMAGE}
            alt="Relooking Consulting Haute Couture Lomé"
            className="w-full h-full object-cover object-[center_20%] md:object-[right_30%]"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        {/* Ambient Dark Gradient Overlays for High Contrast Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#09090b] via-[#09090b]/85 to-transparent sm:w-3/4 lg:w-3/5" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-[#09090b]/60" />
        <div className="absolute inset-0 bg-[#09090b]/30 backdrop-brightness-95" />
      </div>

      {/* Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-24 lg:pt-32 pb-12 w-full flex-1 flex flex-col justify-center">
        <div className="max-w-2xl">
          {/* Top Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex items-center gap-3 text-xs sm:text-sm font-medium tracking-[0.25em] text-[#d4af37] uppercase mb-4 sm:mb-6"
          >
            <span>LOMÉ</span>
            <span className="w-1 h-1 rounded-full bg-[#d4af37]"></span>
            <span>TOGO</span>
            <span className="w-1 h-1 rounded-full bg-[#d4af37]"></span>
            <span>DEPUIS 2015</span>
          </motion.div>

          {/* Main Title matching Screenshot Page 1 */}
          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal tracking-tight text-white leading-[1.1] mb-6 sm:mb-8"
          >
            Un partenaire à vos côtés <br />
            <span className="italic font-light text-[#f3e5ab]">à chaque étape.</span>
          </motion.h1>

          {/* Paragraph description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed max-w-xl mb-8 sm:mb-10"
          >
            Relooking Consulting habille les hommes qui veulent s'imposer. Costumes taillés à la main, 
            accessoires rares et un accompagnement image de bout en bout.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.65 }}
            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12 sm:mb-16"
          >
            {/* Golden Primary Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onDiscoverClick}
              className="flex items-center justify-center gap-3 px-8 py-4 bg-[#e5c07b] hover:bg-[#d4af37] text-black font-semibold text-xs sm:text-sm uppercase tracking-widest shadow-lg shadow-[#d4af37]/20 transition-all duration-300 group cursor-pointer"
            >
              <span>DÉCOUVRIR LES RELOOKS</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </motion.button>

            {/* Outlined Secondary Button */}
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={onAppointmentClick}
              className="flex items-center justify-center gap-2 px-8 py-4 bg-black/40 hover:bg-black/80 text-zinc-200 hover:text-white border border-[#8b7355]/80 hover:border-[#d4af37] text-xs sm:text-sm uppercase tracking-widest backdrop-blur-sm transition-all duration-300 cursor-pointer"
            >
              <span>PRENDRE RENDEZ-VOUS</span>
            </motion.button>
          </motion.div>

          {/* Social Proof Stats Counters matching Screenshot */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
            className="grid grid-cols-3 gap-6 sm:gap-10 pt-6 border-t border-zinc-800/80 max-w-lg"
          >
            {METRIC_STATS.map((stat, idx) => (
              <div key={idx} className="flex flex-col">
                <span className="font-serif text-2xl sm:text-3xl lg:text-4xl font-semibold text-[#fef08a] tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-xs tracking-[0.2em] text-zinc-400 uppercase mt-1 font-medium">
                  {stat.label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom Horizontal Ticker Ribbon matching Screenshot Page 1 */}
      <div className="relative z-20 border-t border-b border-[#27272a]/70 bg-[#09090b]/90 backdrop-blur-md py-4 overflow-hidden">
        <div className="flex whitespace-nowrap animate-marquee">
          <div className="flex items-center gap-8 text-[11px] sm:text-xs font-semibold tracking-[0.3em] text-[#d4af37] uppercase">
            {PILLARS_TICKER.concat(PILLARS_TICKER).map((pillar, i) => (
              <React.Fragment key={i}>
                <span className="hover:text-white transition-colors cursor-default">{pillar}</span>
                <span className="text-zinc-600 text-xs">✦</span>
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
