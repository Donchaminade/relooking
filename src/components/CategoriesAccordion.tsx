import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { CATEGORIES_DATA } from '../data/mockData';
import { CategoryItem } from '../types';

interface CategoriesAccordionProps {
  onSelectCategory: (categoryKey: string) => void;
  onOpenAppointment: () => void;
}

export const CategoriesAccordion: React.FC<CategoriesAccordionProps> = ({
  onSelectCategory,
  onOpenAppointment
}) => {
  const [hoveredCategory, setHoveredCategory] = useState<string>(CATEGORIES_DATA[0].id);

  return (
    <section id="categories" className="py-20 sm:py-28 bg-[#09090b] border-t border-[#27272a]/60 text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching Screenshot Page 4 */}
        <div className="mb-14 sm:mb-20">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-3"
          >
            PAR CATÉGORIES
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white max-w-2xl leading-[1.15]"
          >
            Chaque détail construit votre autorité
          </motion.h2>
        </div>

        {/* Categories List matching Screenshot Page 4 & 5 */}
        <div className="divide-y divide-zinc-800/80 border-t border-b border-zinc-800/80">
          {CATEGORIES_DATA.map((cat, index) => {
            const isHovered = hoveredCategory === cat.id;

            return (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.06 }}
                onMouseEnter={() => setHoveredCategory(cat.id)}
                onClick={() => onSelectCategory(cat.categoryKey)}
                className={`py-8 sm:py-10 px-4 sm:px-8 transition-all duration-300 cursor-pointer group flex flex-col md:flex-row md:items-center justify-between gap-6 ${
                  isHovered ? 'bg-zinc-900/30' : 'bg-transparent'
                }`}
              >
                <div className="max-w-2xl">
                  <div className="flex items-baseline gap-4 mb-2">
                    <span className="text-[11px] font-mono text-zinc-600 group-hover:text-[#d4af37] transition-colors">
                      0{index + 1}
                    </span>
                    <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl text-white font-normal group-hover:text-[#f3e5ab] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                  <p className="text-zinc-400 text-sm sm:text-base font-light pl-8">
                    {cat.description}
                  </p>
                </div>

                <div className="flex items-center gap-4 pl-8 md:pl-0">
                  <span className="text-xs uppercase tracking-widest text-zinc-500 group-hover:text-zinc-300 transition-colors">
                    {cat.pieceCount} Modèles
                  </span>
                  <div className="w-10 h-10 rounded-full border border-zinc-800 flex items-center justify-center group-hover:border-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-black transition-all duration-300">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Bottom Bespoke Callout */}
        <div className="mt-12 flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 sm:p-8 bg-zinc-950 border border-zinc-800 gap-6">
          <div>
            <h4 className="font-serif text-xl text-white mb-1">
              Vous avez un événement ou une exigence particulière ?
            </h4>
            <p className="text-sm text-zinc-400 font-light">
              Notre équipe conçoit votre tenue sur-mesure de A à Z avec essayages personnalisés à Lomé ou à domicile.
            </p>
          </div>
          <button
            onClick={onOpenAppointment}
            className="px-6 py-3.5 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-semibold text-xs uppercase tracking-widest transition-colors whitespace-nowrap cursor-pointer"
          >
            Conseil Sur-Mesure
          </button>
        </div>
      </div>
    </section>
  );
};
