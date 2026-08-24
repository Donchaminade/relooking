import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Sparkles, ArrowRight, RotateCcw, Check, Calendar, MessageSquare } from 'lucide-react';
import { PRODUCTS_DATA } from '../data/mockData';

interface StyleQuizModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (productId: string) => void;
  onOpenAppointment: () => void;
}

export const StyleQuizModal: React.FC<StyleQuizModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onOpenAppointment
}) => {
  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<{
    goal?: string;
    aesthetic?: string;
    frequency?: string;
  }>({});

  if (!isOpen) return null;

  const resetQuiz = () => {
    setStep(1);
    setAnswers({});
  };

  const handleSelectAnswer = (key: 'goal' | 'aesthetic' | 'frequency', value: string) => {
    const updated = { ...answers, [key]: value };
    setAnswers(updated);
    if (step < 3) {
      setStep(step + 1);
    } else {
      setStep(4); // Results step
    }
  };

  // Determine recommendation based on aesthetic
  const recommendedProduct = answers.aesthetic === 'wax'
    ? PRODUCTS_DATA.find(p => p.category === 'wax') || PRODUCTS_DATA[0]
    : answers.aesthetic === 'gala'
    ? PRODUCTS_DATA.find(p => p.id === 'prod-costume-smoking-noir') || PRODUCTS_DATA[0]
    : PRODUCTS_DATA[0];

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35 }}
          className="bg-[#121215] border border-zinc-800 max-w-2xl w-full p-6 sm:p-10 my-8 shadow-2xl relative"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Progress bar */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className={`h-1 flex-1 transition-all duration-300 ${
                  step >= i ? 'bg-[#d4af37]' : 'bg-zinc-800'
                }`}
              />
            ))}
          </div>

          {step === 1 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                ÉTAPE 01 / 03
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                Quel est votre objectif principal d’image ?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light mb-6">
                Notre maître tailleur et nos conseillers orienteront votre silhouette selon vos ambitions.
              </p>

              <div className="space-y-3">
                {[
                  { id: 'leadership', title: 'Leadership & Pouvoir d’Influence', desc: 'Imposer le respect en conseil d’administration et rencontres de haut niveau' },
                  { id: 'ceremony', title: 'Mariage ou Grande Cérémonie', desc: 'Être au sommet de l’élégance pour un jour inoubliable' },
                  { id: 'signature', title: 'Signature Visuelle Africaine & Moderne', desc: 'Affirmer son identité panafricaine avec des matières d’exception' },
                  { id: 'wardrobe', title: 'Garde-robe Sur-Mesure Globale', desc: 'Renouvellement complet de mes costumes et chemises d’affaires' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectAnswer('goal', item.id)}
                    className="w-full text-left p-4 border border-zinc-800 bg-zinc-900/50 hover:border-[#d4af37] hover:bg-zinc-900 transition-all text-xs sm:text-sm text-zinc-300 hover:text-white group flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-white mb-0.5">{item.title}</div>
                      <div className="text-zinc-500 text-xs font-light">{item.desc}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#d4af37] group-hover:translate-x-1 transition-all shrink-0 ml-3" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                ÉTAPE 02 / 03
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                Quelle esthétique correspond le mieux à votre tempérament ?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light mb-6">
                Chaque étoffe transmet un message subtil mais décisif.
              </p>

              <div className="space-y-3">
                {[
                  { id: 'sartorial', title: 'Sartorial Classique & Laine Italienne Super 150s', desc: 'Bleu nuit, gris anthracite, épaule napolitaine structurée' },
                  { id: 'wax', title: 'Wax Prestige & Haute Couture Africaine', desc: 'Motifs royaux, coupe contemporaine et contrastes audacieux' },
                  { id: 'gala', title: 'Smoking Nocturne & Satin Pur', desc: 'Noir impérial, col châle ou pointes en soie, raffinement absolu' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectAnswer('aesthetic', item.id)}
                    className="w-full text-left p-4 border border-zinc-800 bg-zinc-900/50 hover:border-[#d4af37] hover:bg-zinc-900 transition-all text-xs sm:text-sm text-zinc-300 hover:text-white group flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-white mb-0.5">{item.title}</div>
                      <div className="text-zinc-500 text-xs font-light">{item.desc}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#d4af37] group-hover:translate-x-1 transition-all shrink-0 ml-3" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                ÉTAPE 03 / 03
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                Quelle est votre fréquence d'essayage préférée ?
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 font-light mb-6">
                Nous nous adaptons à votre agenda à Lomé ou en déplacement dans la sous-région.
              </p>

              <div className="space-y-3">
                {[
                  { id: 'atelier', title: 'Atelier Privé Relooking Lomé', desc: 'Immersion complète dans notre salon d’essayage' },
                  { id: 'domicile', title: 'Prise de mesures VIP à Domicile / Bureau', desc: 'Discrétion et confort absolu à Lomé' },
                  { id: 'express', title: 'Confection Express Sous-Région', desc: 'Pour les résidents d’Abidjan, Cotonou, Accra, etc.' }
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleSelectAnswer('frequency', item.id)}
                    className="w-full text-left p-4 border border-zinc-800 bg-zinc-900/50 hover:border-[#d4af37] hover:bg-zinc-900 transition-all text-xs sm:text-sm text-zinc-300 hover:text-white group flex items-center justify-between"
                  >
                    <div>
                      <div className="font-semibold text-white mb-0.5">{item.title}</div>
                      <div className="text-zinc-500 text-xs font-light">{item.desc}</div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-[#d4af37] group-hover:translate-x-1 transition-all shrink-0 ml-3" />
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center mx-auto mb-4">
                <Sparkles className="w-6 h-6 text-[#d4af37]" />
              </div>

              <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                DIAGNOSTIC RECOMMANDÉ
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                Votre Profil : Allure & Autorité Affirmée
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-md mx-auto mb-6">
                D'après vos réponses, nous recommandons une silhouette sur-mesure combinant tombé sculptural et finitions italiennes.
              </p>

              {/* Recommended Product Preview */}
              <div className="p-4 bg-zinc-900 border border-zinc-800 text-left flex items-center gap-4 max-w-md mx-auto mb-8">
                <img
                  src={recommendedProduct.image}
                  alt={recommendedProduct.name}
                  referrerPolicy="no-referrer"
                  className="w-16 h-20 object-cover bg-zinc-950 shrink-0"
                />
                <div className="flex-1">
                  <div className="text-[10px] text-[#d4af37] uppercase tracking-wider font-semibold">
                    Pièce Signature Recommandée
                  </div>
                  <h4 className="font-serif text-lg text-white font-medium">
                    {recommendedProduct.name}
                  </h4>
                  <div className="text-xs text-zinc-400 font-mono mt-0.5">
                    {new Intl.NumberFormat('fr-FR').format(recommendedProduct.priceFCFA)} FCFA
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onOpenAppointment();
                  }}
                  className="w-full sm:w-auto px-6 py-3.5 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Réserver un rendez-vous dédié
                </button>

                <button
                  onClick={resetQuiz}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Recommencer le test</span>
                </button>
              </div>
            </motion.div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
