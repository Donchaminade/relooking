import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Check, X, Shield, Award, Clock, MapPin } from 'lucide-react';
import { ATELIER_IMAGE, ATELIER_STEPS } from '../data/mockData';

interface LaMaisonProps {
  onOpenAppointment: () => void;
}

export const LaMaison: React.FC<LaMaisonProps> = ({ onOpenAppointment }) => {
  const [showStoryModal, setShowStoryModal] = useState(false);

  return (
    <section id="la-maison" className="bg-[#09090b] text-white relative overflow-hidden">
      {/* Atelier Feature Image matching Screenshot Page 6 */}
      <div className="w-full relative aspect-[16/9] sm:aspect-[21/9] max-h-[560px] overflow-hidden">
        <motion.div
          initial={{ scale: 1.08, opacity: 0.8 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="w-full h-full"
        >
          <img
            src={ATELIER_IMAGE}
            alt="Atelier de Couture Relooking Consulting Lomé"
            className="w-full h-full object-cover object-center"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#09090b] via-transparent to-black/40" />
      </div>

      {/* Content Section matching Screenshot Page 6 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <div className="max-w-3xl">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-4"
          >
            LA MAISON
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-serif text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal tracking-tight text-white mb-6 sm:mb-8 leading-[1.15]"
          >
            Nous sommes la solution <br />
            <span className="italic font-light text-[#f3e5ab]">pour vous imposer.</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed mb-10"
          >
            Fondée par un passionné du beau vêtement, Relooking Consulting accompagne dirigeants, artistes et jeunes ambitieux. 
            De la première mesure au dernier bouton, nous sculptons une image qui parle avant vous.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4"
          >
            <button
              onClick={() => setShowStoryModal(true)}
              className="flex items-center gap-3 px-8 py-4 bg-transparent hover:bg-zinc-900 border border-[#8b7355]/80 hover:border-[#d4af37] text-zinc-200 hover:text-white text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all duration-300 group cursor-pointer"
            >
              <span>NOTRE HISTOIRE</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={onOpenAppointment}
              className="px-8 py-4 bg-[#d4af37] hover:bg-[#e5c07b] text-black text-xs sm:text-sm font-semibold uppercase tracking-widest transition-all duration-300 cursor-pointer"
            >
              Rencontrer le Maître Tailleur
            </button>
          </motion.div>
        </div>
      </div>

      {/* Story & Bespoke Process Modal */}
      <AnimatePresence>
        {showStoryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setShowStoryModal(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#121215] border border-zinc-800 max-w-3xl w-full p-6 sm:p-10 my-8 shadow-2xl relative"
            >
              <button
                onClick={() => setShowStoryModal(false)}
                className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>

              <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                HÉRITAGE & SAVOIR-FAIRE
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-4">
                La Maison Relooking Consulting
              </h3>
              
              <div className="space-y-4 text-zinc-300 text-sm sm:text-base font-light leading-relaxed mb-8 border-b border-zinc-800 pb-6">
                <p>
                  Depuis 2015 à Lomé, nous avons fait le serment d’élever l’art sartorial masculin en Afrique de l’Ouest. 
                  Chaque pièce qui quitte nos ateliers est le fruit d’une symbiose entre la haute tradition tailleur européenne 
                  et la puissance des étoffes et de l’identité africaine contemporaine.
                </p>
                <p>
                  Nous ne vendons pas de simples vêtements : nous concevons votre armure d’influence, un vecteur d’affirmation 
                  de statut et d’assurance absolue.
                </p>
              </div>

              <h4 className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-6">
                Les 5 Étapes du Sur-Mesure Relooking
              </h4>

              <div className="space-y-6">
                {ATELIER_STEPS.map((step) => (
                  <div key={step.step} className="flex items-start gap-4">
                    <span className="font-serif text-lg font-bold text-[#d4af37] pt-0.5">
                      {step.step}
                    </span>
                    <div>
                      <h5 className="font-serif text-lg text-white font-medium mb-1">
                        {step.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800 flex justify-end">
                <button
                  onClick={() => {
                    setShowStoryModal(false);
                    onOpenAppointment();
                  }}
                  className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c07b] text-black text-xs font-semibold uppercase tracking-widest transition-colors cursor-pointer"
                >
                  Planifier un premier essayage
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
