import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, ShoppingBag, MessageSquare, Sparkles, Scissors, Globe, ZoomIn, ZoomOut, Calendar } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onToggleSelection: (product: Product) => void;
  isSelected: boolean;
  onBookFitting: (product: Product) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onToggleSelection,
  isSelected,
  onBookFitting
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const [selectedSize, setSelectedSize] = useState<string>('Sur-mesure');
  const [currency, setCurrency] = useState<'FCFA' | 'EUR' | 'USD'>('FCFA');

  if (!product) return null;

  const formatPrice = (price: number) => {
    if (currency === 'EUR') {
      const eur = Math.round(price / 655.957);
      return `${eur} €`;
    }
    if (currency === 'USD') {
      const usd = Math.round(price / 600);
      return `$${usd}`;
    }
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  };

  const handleWhatsAppOrder = () => {
    const message = encodeURIComponent(
      `*Demande d'Information / Commande - Relooking Consulting*\n\n` +
      `*Pièce:* ${product.name}\n` +
      `*Catégorie:* ${product.categoryLabel}\n` +
      `*Prix:* ${formatPrice(product.priceFCFA)}\n` +
      `*Option taille:* ${selectedSize}\n` +
      `*Tissu:* ${product.fabric}\n\n` +
      `Bonjour, je souhaite commander cette pièce ou planifier une prise de mesures à Lomé.`
    );
    window.open(`https://wa.me/22890000000?text=${message}`, '_blank');
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35 }}
          className="bg-[#121215] border border-zinc-800 max-w-4xl w-full my-6 shadow-2xl relative overflow-hidden flex flex-col md:flex-row"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-20 p-2 bg-black/70 hover:bg-black text-zinc-400 hover:text-white rounded-full transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Column: Image with interactive Zoom */}
          <div className="w-full md:w-1/2 bg-zinc-950 relative overflow-hidden flex items-center justify-center min-h-[340px] md:min-h-[500px]">
            <motion.div
              animate={{ scale: isZoomed ? 1.6 : 1 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full cursor-zoom-in"
              onClick={() => setIsZoomed(!isZoomed)}
            >
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </motion.div>

            {/* Zoom toggle button */}
            <button
              onClick={() => setIsZoomed(!isZoomed)}
              className="absolute bottom-4 right-4 z-10 p-2 bg-black/80 text-white rounded-full border border-zinc-700 hover:border-[#d4af37] text-xs flex items-center gap-1"
            >
              {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              <span className="text-[10px] hidden sm:inline">{isZoomed ? 'Dézoomer' : 'Zoomer'}</span>
            </button>

            {product.tag && (
              <div className="absolute top-4 left-4 z-10 bg-black/80 text-[#f3e5ab] text-[10px] uppercase tracking-widest px-3 py-1 border border-zinc-800">
                {product.tag}
              </div>
            )}
          </div>

          {/* Right Column: Details & Ordering */}
          <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto max-h-[85vh] md:max-h-[600px]">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs uppercase tracking-[0.2em] text-[#d4af37] font-semibold">
                  {product.categoryLabel}
                </span>

                {/* Currency Switcher */}
                <div className="flex items-center gap-1 text-[10px] font-mono bg-zinc-900 px-2 py-1 rounded border border-zinc-800">
                  {(['FCFA', 'EUR', 'USD'] as const).map((curr) => (
                    <button
                      key={curr}
                      onClick={() => setCurrency(curr)}
                      className={`px-1.5 py-0.5 rounded transition-colors ${
                        currency === curr ? 'bg-[#d4af37] text-black font-bold' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {curr}
                    </button>
                  ))}
                </div>
              </div>

              <h2 className="font-serif text-2xl sm:text-3xl text-white font-normal mb-3">
                {product.name}
              </h2>

              <div className="font-serif text-2xl sm:text-3xl text-[#f3e5ab] font-medium mb-4">
                {formatPrice(product.priceFCFA)}
              </div>

              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed mb-6">
                {product.description}
              </p>

              {/* Technical Specifications */}
              <div className="bg-zinc-900/70 border border-zinc-800 p-4 space-y-2.5 text-xs mb-6">
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-medium">Étoffe :</span>
                  <span className="text-zinc-200 text-right">{product.fabric}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-medium">Origine & Coupe :</span>
                  <span className="text-zinc-200 text-right">{product.origin}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500 font-medium">Délai confection :</span>
                  <span className="text-[#f3e5ab] text-right">{product.deliveryEstimate}</span>
                </div>
              </div>

              {/* Key Features */}
              <div className="mb-6">
                <h4 className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                  Détails de Haute Confection
                </h4>
                <ul className="space-y-1.5 text-xs text-zinc-300">
                  {product.features.map((feat, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#d4af37]" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Size / Fit Selection */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <label className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold">
                    Taille / Confection
                  </label>
                  <span className="text-[10px] text-[#d4af37] flex items-center gap-1">
                    <Scissors className="w-3 h-3" /> 3 Essayages en Atelier
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {['Sur-mesure', '48 (S)', '50 (M)', '52 (L)', '54 (XL)', '56 (XXL)'].map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`px-3 py-1.5 text-xs border transition-all ${
                        selectedSize === size
                          ? 'border-[#d4af37] bg-[#d4af37]/15 text-[#f3e5ab] font-medium'
                          : 'border-zinc-800 text-zinc-400 hover:border-zinc-700 bg-zinc-900/50'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="pt-4 border-t border-zinc-800 space-y-2.5">
              <button
                onClick={handleWhatsAppOrder}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-[#25D366] hover:bg-[#1ebe5d] text-white font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Commander / Réserver via WhatsApp</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => {
                    onBookFitting(product);
                    onClose();
                  }}
                  className="flex items-center justify-center gap-1.5 py-3 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-semibold text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Réserver Essayage</span>
                </button>

                <button
                  onClick={() => onToggleSelection(product)}
                  className={`flex items-center justify-center gap-1.5 py-3 border text-xs uppercase tracking-wider transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-zinc-800 text-[#d4af37] border-[#d4af37]'
                      : 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:text-white'
                  }`}
                >
                  {isSelected ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-3.5 h-3.5" />}
                  <span>{isSelected ? 'Sélectionné' : 'Sauvegarder'}</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
