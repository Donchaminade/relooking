import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Trash2, MessageSquare, ShoppingBag, ArrowRight } from 'lucide-react';
import { Product } from '../types';

interface SelectionDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProducts: Product[];
  onRemoveProduct: (productId: string) => void;
  onClearAll: () => void;
  onOpenAppointment: () => void;
}

export const SelectionDrawer: React.FC<SelectionDrawerProps> = ({
  isOpen,
  onClose,
  selectedProducts,
  onRemoveProduct,
  onClearAll,
  onOpenAppointment
}) => {
  if (!isOpen) return null;

  const totalFCFA = selectedProducts.reduce((sum, p) => sum + p.priceFCFA, 0);

  const handleWhatsAppInquiry = () => {
    if (selectedProducts.length === 0) return;

    const itemsList = selectedProducts
      .map((p, i) => `${i + 1}. *${p.name}* (${p.categoryLabel}) - ${new Intl.NumberFormat('fr-FR').format(p.priceFCFA)} FCFA`)
      .join('\n');

    const message = encodeURIComponent(
      `*Ma Sélection Relooking Consulting Lomé*\n\n` +
      `Bonjour, j'ai sélectionné les pièces suivantes sur votre catalogue en ligne :\n\n` +
      `${itemsList}\n\n` +
      `*Total estimé:* ${new Intl.NumberFormat('fr-FR').format(totalFCFA)} FCFA\n\n` +
      `Je souhaite planifier une prise de mesures ou vérifier la disponibilité en atelier à Lomé.`
    );

    window.open(`https://wa.me/22890000000?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex justify-end">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0"
          onClick={onClose}
        />

        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 30, stiffness: 300 }}
          className="relative z-10 bg-[#121215] border-l border-zinc-800 w-full max-w-md h-full flex flex-col justify-between shadow-2xl p-6 sm:p-8"
        >
          {/* Header */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-[#d4af37]" />
                <h3 className="font-serif text-xl sm:text-2xl text-white font-normal">
                  Ma Sélection de Relooks
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1.5 text-zinc-400 hover:text-white transition-colors"
                aria-label="Fermer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-2 flex items-center justify-between text-xs text-zinc-400">
              <span>{selectedProducts.length} pièce(s) sauvegardée(s)</span>
              {selectedProducts.length > 0 && (
                <button
                  onClick={onClearAll}
                  className="text-zinc-500 hover:text-red-400 transition-colors"
                >
                  Tout effacer
                </button>
              )}
            </div>
          </div>

          {/* List of items */}
          <div className="flex-1 overflow-y-auto my-4 space-y-4 pr-1">
            {selectedProducts.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center text-zinc-500 py-12">
                <ShoppingBag className="w-12 h-12 text-zinc-700 mb-3" />
                <p className="text-sm font-light text-zinc-400">
                  Votre sélection est actuellement vide.
                </p>
                <p className="text-xs text-zinc-600 mt-1 max-w-xs">
                  Cliquez sur "+" ou "Sauvegarder" sur les fiches relooks pour composer votre silhouette.
                </p>
              </div>
            ) : (
              selectedProducts.map((prod) => (
                <div
                  key={prod.id}
                  className="p-3 bg-zinc-900 border border-zinc-800/80 flex items-center gap-4"
                >
                  <img
                    src={prod.image}
                    alt={prod.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-18 object-cover bg-zinc-950 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] text-[#d4af37] uppercase tracking-wider block">
                      {prod.categoryLabel}
                    </span>
                    <h4 className="text-sm font-serif text-white truncate">
                      {prod.name}
                    </h4>
                    <div className="text-xs text-[#f3e5ab] font-mono mt-1">
                      {new Intl.NumberFormat('fr-FR').format(prod.priceFCFA)} FCFA
                    </div>
                  </div>
                  <button
                    onClick={() => onRemoveProduct(prod.id)}
                    className="p-2 text-zinc-500 hover:text-red-400 transition-colors shrink-0"
                    title="Supprimer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer & Total */}
          {selectedProducts.length > 0 && (
            <div className="pt-6 border-t border-zinc-800 space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-zinc-400 uppercase tracking-wider text-xs">Total Estimé :</span>
                <span className="font-serif text-xl sm:text-2xl text-[#f3e5ab] font-bold">
                  {new Intl.NumberFormat('fr-FR').format(totalFCFA)} FCFA
                </span>
              </div>

              <button
                onClick={handleWhatsAppInquiry}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Transmettre ma sélection via WhatsApp</span>
              </button>

              <button
                onClick={() => {
                  onClose();
                  onOpenAppointment();
                }}
                className="w-full py-3 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Réserver un essayage en atelier
              </button>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
