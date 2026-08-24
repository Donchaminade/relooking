import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Star, Quote, ChevronLeft, ChevronRight, ShieldCheck, 
  Sparkles, CheckCircle2, Award, Calendar, Scissors, ArrowRight, Pause, Play 
} from 'lucide-react';
import { TESTIMONIALS } from '../data/mockData';
import { Testimonial } from '../types';

interface TestimonialsSectionProps {
  onOpenAppointment?: () => void;
  onExploreCollections?: () => void;
}

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({
  onOpenAppointment,
  onExploreCollections
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(1); // 1 = next, -1 = prev
  const [isAutoPlay, setIsAutoPlay] = useState(true);
  const [isHovered, setIsHovered] = useState(false);

  const testimonialsCount = TESTIMONIALS.length;

  const nextTestimonial = useCallback(() => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonialsCount);
  }, [testimonialsCount]);

  const prevTestimonial = useCallback(() => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonialsCount) % testimonialsCount);
  }, [testimonialsCount]);

  const goToTestimonial = (index: number) => {
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
  };

  // Auto-cycle timer with pause-on-hover
  useEffect(() => {
    if (!isAutoPlay || isHovered) return;
    const interval = setInterval(() => {
      nextTestimonial();
    }, 6500);
    return () => clearInterval(interval);
  }, [isAutoPlay, isHovered, nextTestimonial]);

  const activeTestimonial: Testimonial = TESTIMONIALS[currentIndex] || TESTIMONIALS[0];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 60 : -60,
      opacity: 0,
      scale: 0.98,
      filter: 'blur(3px)',
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      transition: {
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
        filter: { duration: 0.3 }
      }
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -60 : 60,
      opacity: 0,
      scale: 0.98,
      filter: 'blur(3px)',
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 1, 1]
      }
    })
  };

  return (
    <section 
      id="temoignages" 
      className="py-24 sm:py-32 bg-[#08080a] border-t border-zinc-800/80 text-white relative overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Subtle Background Ambience Glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#d4af37]/5 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-amber-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 sm:mb-16">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#fef08a] text-[11px] uppercase tracking-widest font-semibold mb-3">
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
              <span>Témoignages & Preuve Sociale</span>
            </div>
            
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-tight">
              L’Excellence Sartoriale <br />
              <span className="text-[#d4af37] font-serif italic font-light">Racontée par Nos Clients</span>
            </h2>
            
            <p className="text-sm sm:text-base text-zinc-400 font-light mt-3">
              Dirigeants, diplomates, mariés et personnalités d’influence partagent leur expérience du sur-mesure Relooking Consulting à Lomé.
            </p>
          </div>

          {/* Navigation Controls & Carousel Status */}
          <div className="flex items-center gap-3 self-start md:self-end">
            <button
              onClick={() => setIsAutoPlay(!isAutoPlay)}
              className="p-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-700 text-zinc-400 hover:text-white transition-colors cursor-pointer"
              title={isAutoPlay ? "Mettre en pause le défilement" : "Reprendre le défilement automatique"}
              aria-label="Contrôle du défilement"
            >
              {isAutoPlay && !isHovered ? <Pause className="w-4 h-4 text-[#d4af37]" /> : <Play className="w-4 h-4" />}
            </button>

            <div className="flex items-center gap-1 bg-zinc-900/90 border border-zinc-800 px-3 py-1.5 text-xs text-zinc-400 font-mono">
              <span className="text-[#d4af37] font-bold">0{currentIndex + 1}</span>
              <span className="text-zinc-600">/</span>
              <span>0{testimonialsCount}</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevTestimonial}
                aria-label="Témoignage précédent"
                className="p-3 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black text-zinc-300 transition-all cursor-pointer shadow-md"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <button
                onClick={nextTestimonial}
                aria-label="Témoignage suivant"
                className="p-3 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black text-zinc-300 transition-all cursor-pointer shadow-md"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Dynamic Animated Testimonial Showcase with Framer Motion */}
        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={activeTestimonial.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              className="bg-[#0f0f13] border border-zinc-800/90 shadow-2xl overflow-hidden"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                
                {/* Left Side: Client Quote & Tailoring Story */}
                <div className="lg:col-span-7 p-8 sm:p-12 lg:p-14 flex flex-col justify-between space-y-8 relative">
                  
                  {/* Decorative Quote Watermark */}
                  <Quote className="absolute top-6 right-8 w-24 h-24 text-zinc-800/20 pointer-events-none stroke-[1]" />

                  {/* Header badges */}
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-6">
                      {/* Rating stars */}
                      <div className="flex items-center gap-1 bg-zinc-950 px-3 py-1.5 border border-zinc-800/80">
                        {[...Array(activeTestimonial.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#d4af37] text-[#d4af37]" />
                        ))}
                        <span className="text-[11px] font-bold text-white ml-1.5">5.0 / 5</span>
                      </div>

                      {/* Verified Bespoke Badge */}
                      {activeTestimonial.verifiedBespoke && (
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#d4af37]/10 border border-[#d4af37]/40 text-[#fef08a] text-xs font-semibold">
                          <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
                          <span>Client Sur-Mesure Vérifié</span>
                        </div>
                      )}

                      {/* Occasion / Tag */}
                      {activeTestimonial.tag && (
                        <span className="text-[10px] uppercase font-bold tracking-widest px-2.5 py-1 bg-zinc-900 border border-zinc-800 text-zinc-400">
                          {activeTestimonial.tag}
                        </span>
                      )}
                    </div>

                    {/* The Quote Statement */}
                    <blockquote className="font-serif italic text-lg sm:text-xl md:text-2xl text-zinc-100 font-normal leading-relaxed">
                      "{activeTestimonial.quote}"
                    </blockquote>
                  </div>

                  {/* Tailoring Experience Highlights */}
                  {activeTestimonial.experienceHighlights && activeTestimonial.experienceHighlights.length > 0 && (
                    <div className="pt-6 border-t border-zinc-900">
                      <span className="block text-[10px] uppercase tracking-widest text-[#d4af37] font-semibold mb-2.5">
                        Détails de l'Expérience Sartoriale
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {activeTestimonial.experienceHighlights.map((highlight, hIdx) => (
                          <div 
                            key={hIdx}
                            className="flex items-center gap-1.5 bg-zinc-950/90 border border-zinc-800/80 px-2.5 py-1 text-xs text-zinc-300"
                          >
                            <Scissors className="w-3 h-3 text-[#d4af37]" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Client Author Info & Piece Title */}
                  <div className="pt-6 border-t border-zinc-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h3 className="font-serif text-lg sm:text-xl font-bold text-white tracking-wide">
                        {activeTestimonial.author}
                      </h3>
                      <p className="text-xs sm:text-sm text-zinc-400 font-light mt-0.5">
                        {activeTestimonial.role}
                      </p>
                      <p className="text-xs text-[#d4af37] font-medium mt-0.5">
                        📍 {activeTestimonial.city} {activeTestimonial.date ? `• ${activeTestimonial.date}` : ''}
                      </p>
                    </div>

                    <div className="sm:text-right">
                      <span className="block text-[9px] uppercase tracking-wider text-zinc-500 font-medium">
                        Création Portée
                      </span>
                      <span className="font-serif text-xs sm:text-sm font-semibold text-zinc-200">
                        {activeTestimonial.lookTitle}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Side: Visual Showcase of the Bespoke Suit / Silhouette */}
                <div className="lg:col-span-5 relative bg-zinc-950 min-h-[320px] lg:min-h-full overflow-hidden border-t lg:border-t-0 lg:border-l border-zinc-800/80">
                  {activeTestimonial.image && (
                    <motion.img
                      initial={{ scale: 1.05 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                      src={activeTestimonial.image}
                      alt={activeTestimonial.lookTitle}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center"
                    />
                  )}
                  
                  {/* Subtle Dark Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0f0f13] via-black/20 to-transparent lg:bg-gradient-to-r lg:from-[#0f0f13] lg:via-transparent lg:to-black/30 opacity-80" />

                  {/* Corner Ribbon with Atelier Lomé verification */}
                  <div className="absolute bottom-4 right-4 bg-black/85 backdrop-blur-md border border-zinc-700/80 p-3 max-w-[200px] text-right shadow-xl">
                    <div className="flex items-center justify-end gap-1.5 text-[10px] text-[#d4af37] uppercase font-bold tracking-wider mb-0.5">
                      <Award className="w-3 h-3 text-[#d4af37]" />
                      <span>Confectionné à Lomé</span>
                    </div>
                    <p className="text-[11px] text-zinc-300 font-light truncate">
                      {activeTestimonial.lookTitle}
                    </p>
                  </div>
                </div>

              </div>
            </motion.div>
          </AnimatePresence>

          {/* Progress Bar for Auto-cycling */}
          {isAutoPlay && !isHovered && (
            <div className="w-full bg-zinc-900 h-1 overflow-hidden mt-0">
              <motion.div
                key={currentIndex}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 6.5, ease: 'linear' }}
                className="h-full bg-[#d4af37]"
              />
            </div>
          )}
        </div>

        {/* Interactive Selector Thumbnails / Quote Nav Bar */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TESTIMONIALS.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <button
                key={item.id}
                onClick={() => goToTestimonial(idx)}
                className={`p-3.5 text-left border transition-all duration-300 relative cursor-pointer ${
                  isActive
                    ? 'bg-[#15151b] border-[#d4af37] text-white shadow-lg'
                    : 'bg-zinc-950/60 border-zinc-800/80 hover:border-zinc-700 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTestimonialBorder"
                    className="absolute top-0 left-0 right-0 h-[2px] bg-[#d4af37] shadow-[0_0_8px_#d4af37]"
                  />
                )}
                <div className="flex items-center justify-between gap-1 mb-1">
                  <span className={`text-[10px] uppercase font-bold tracking-wider ${isActive ? 'text-[#d4af37]' : 'text-zinc-500'}`}>
                    0{idx + 1} • {item.city.split(',')[0]}
                  </span>
                  <div className="flex items-center gap-0.5">
                    {[...Array(5)].map((_, s) => (
                      <Star key={s} className={`w-2.5 h-2.5 ${isActive ? 'fill-[#d4af37] text-[#d4af37]' : 'text-zinc-700'}`} />
                    ))}
                  </div>
                </div>
                <p className={`text-xs font-semibold truncate ${isActive ? 'text-white' : 'text-zinc-300'}`}>
                  {item.author}
                </p>
                <p className="text-[11px] text-zinc-500 truncate font-light mt-0.5">
                  {item.role}
                </p>
              </button>
            );
          })}
        </div>

        {/* Sartorial Social Proof Metrics Bar */}
        <div className="mt-14 pt-10 border-t border-zinc-800/80 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          <div className="p-4 bg-zinc-950/40 border border-zinc-900">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] block">
              +2 500
            </span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-light mt-1 block">
              Costumes Sur-Mesure Confectionnés
            </span>
          </div>

          <div className="p-4 bg-zinc-950/40 border border-zinc-900">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] block">
              99.4%
            </span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-light mt-1 block">
              Taux de Satisfaction Clients
            </span>
          </div>

          <div className="p-4 bg-zinc-950/40 border border-zinc-900">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] block">
              3 Essayages
            </span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-light mt-1 block">
              Ajustements Personnalisés en Atelier
            </span>
          </div>

          <div className="p-4 bg-zinc-950/40 border border-zinc-900">
            <span className="font-serif text-2xl sm:text-3xl font-bold text-[#fef08a] block">
              11 Ans
            </span>
            <span className="text-xs text-zinc-400 uppercase tracking-wider font-light mt-1 block">
              D’Excellence à Lomé (Depuis 2015)
            </span>
          </div>
        </div>

        {/* Bottom CTA to Book or Explore */}
        {(onOpenAppointment || onExploreCollections) && (
          <div className="mt-12 text-center flex flex-wrap items-center justify-center gap-4">
            {onOpenAppointment && (
              <button
                onClick={onOpenAppointment}
                className="px-8 py-3.5 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-xs uppercase tracking-widest transition-all duration-300 shadow-xl flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Prendre Rendez-vous pour un Essayage</span>
              </button>
            )}

            {onExploreCollections && (
              <button
                onClick={onExploreCollections}
                className="px-6 py-3.5 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] text-zinc-300 hover:text-white font-semibold text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center gap-2"
              >
                <span>Découvrir les Collections</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#d4af37]" />
              </button>
            )}
          </div>
        )}

      </div>
    </section>
  );
};
