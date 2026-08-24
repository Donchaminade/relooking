import React from 'react';
import { motion } from 'motion/react';
import { Scissors, Crown, Sparkles, Truck } from 'lucide-react';
import { SERVICE_PILLARS } from '../data/mockData';

const iconMap: Record<string, React.ReactNode> = {
  Scissors: <Scissors className="w-6 h-6 text-[#d4af37]" />,
  Crown: <Crown className="w-6 h-6 text-[#d4af37]" />,
  Sparkles: <Sparkles className="w-6 h-6 text-[#d4af37]" />,
  Truck: <Truck className="w-6 h-6 text-[#d4af37]" />
};

export const PillarsGrid: React.FC = () => {
  return (
    <section id="services" className="bg-[#09090b] border-b border-[#27272a]/60 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#27272a]/80 border-b border-[#27272a]/80">
          {SERVICE_PILLARS.slice(0, 2).map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.015)' }}
              className="p-8 sm:p-12 lg:p-16 flex flex-col justify-between group transition-colors duration-500"
            >
              <div className="mb-6 sm:mb-8">
                <div className="w-12 h-12 flex items-center justify-center rounded-none bg-zinc-900/80 border border-zinc-800 group-hover:border-[#d4af37]/60 group-hover:scale-110 transition-all duration-300">
                  {iconMap[pillar.icon]}
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3 group-hover:text-[#f3e5ab] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
                  {pillar.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#27272a]/80">
          {SERVICE_PILLARS.slice(2, 4).map((pillar, index) => (
            <motion.div
              key={pillar.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
              whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.015)' }}
              className="p-8 sm:p-12 lg:p-16 flex flex-col justify-between group transition-colors duration-500"
            >
              <div className="mb-6 sm:mb-8">
                <div className="w-12 h-12 flex items-center justify-center rounded-none bg-zinc-900/80 border border-zinc-800 group-hover:border-[#d4af37]/60 group-hover:scale-110 transition-all duration-300">
                  {iconMap[pillar.icon]}
                </div>
              </div>
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3 group-hover:text-[#f3e5ab] transition-colors">
                  {pillar.title}
                </h3>
                <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
                  {pillar.subtitle}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
