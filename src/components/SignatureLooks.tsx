import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowRight, Eye, Plus, Check, ShoppingBag, Sparkles } from 'lucide-react';
import { Product } from '../types';
import { PRODUCTS_DATA } from '../data/mockData';

interface SignatureLooksProps {
  onProductClick: (product: Product) => void;
  onToggleSelection: (product: Product) => void;
  selectedProductIds: string[];
  onScrollToCategories: () => void;
}

export const SignatureLooks: React.FC<SignatureLooksProps> = ({
  onProductClick,
  onToggleSelection,
  selectedProductIds,
  onScrollToCategories
}) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const categories = [
    { id: 'all', label: 'Tous les Relooks' },
    { id: 'costumes', label: 'Costumes' },
    { id: 'chemises', label: 'Chemises' },
    { id: 'cravates', label: 'Cravates & Nœuds' },
    { id: 'chaussures', label: 'Chaussures' },
    { id: 'wax', label: 'Collection Wax' }
  ];

  const filteredProducts = activeCategory === 'all'
    ? PRODUCTS_DATA
    : PRODUCTS_DATA.filter(p => p.category === activeCategory);

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('fr-FR').format(price) + ' FCFA';
  };

  return (
    <section id="relooks" className="py-20 sm:py-28 bg-[#09090b] text-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header matching Screenshot Page 2 */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 border-b border-zinc-800/80 pb-6">
          <div>
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-3"
            >
              LA SÉLECTION
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal tracking-tight text-white"
            >
              Nos relooks signature
            </motion.h2>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            onClick={() => setActiveCategory('all')}
            className="mt-4 md:mt-0 flex items-center gap-2 text-xs sm:text-sm font-semibold tracking-widest text-[#d4af37] hover:text-white uppercase group transition-colors cursor-pointer"
          >
            <span>TOUT VOIR</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </motion.button>
        </div>

        {/* Category Filters Pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto pb-4 mb-10 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 text-xs uppercase tracking-wider font-medium whitespace-nowrap transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-[#d4af37] text-black font-semibold shadow-md shadow-[#d4af37]/10'
                  : 'bg-zinc-900/80 text-zinc-400 hover:text-white hover:bg-zinc-800 border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Product Grid Layout matching Screenshots Page 3 & 4 */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          <AnimatePresence mode="popLayout">
            {filteredProducts.slice(0, 5).map((product, idx) => {
              const isSelected = selectedProductIds.includes(product.id);
              return (
                <motion.div
                  key={product.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="group flex flex-col justify-between bg-zinc-950/60 border border-zinc-900 hover:border-zinc-700 transition-all duration-500 overflow-hidden"
                >
                  {/* Image Container with Zoom Effect */}
                  <div 
                    onClick={() => onProductClick(product)}
                    className="relative aspect-[4/4.2] overflow-hidden bg-zinc-900 cursor-pointer"
                  >
                    <img
                      src={product.image}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center transform transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Tag badge */}
                    {product.tag && (
                      <div className="absolute top-4 left-4 z-10 bg-black/80 backdrop-blur-sm border border-zinc-800 text-[10px] uppercase tracking-widest text-[#f3e5ab] px-3 py-1 font-medium">
                        {product.tag}
                      </div>
                    )}

                    {/* Hover Quick Actions Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 justify-between">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onProductClick(product);
                        }}
                        className="flex items-center gap-1.5 px-3 py-2 bg-white/90 text-black text-xs font-semibold uppercase tracking-wider hover:bg-white transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>Aperçu Détail</span>
                      </button>

                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onToggleSelection(product);
                        }}
                        className={`p-2 transition-colors ${
                          isSelected 
                            ? 'bg-[#d4af37] text-black' 
                            : 'bg-black/80 text-white hover:text-[#d4af37] border border-zinc-700'
                        }`}
                        title={isSelected ? 'Retirer de la sélection' : 'Ajouter à ma sélection'}
                      >
                        {isSelected ? <Check className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Metadata Row matching Screenshot Page 3 */}
                  <div className="p-6 flex flex-col justify-between flex-1">
                    <div className="flex items-center justify-between text-xs tracking-widest uppercase mb-2">
                      <span className="text-zinc-500 font-medium">{product.categoryLabel}</span>
                      <span className="font-serif text-base sm:text-lg text-[#f3e5ab] font-medium tracking-normal">
                        {formatPrice(product.priceFCFA)}
                      </span>
                    </div>

                    <h3 
                      onClick={() => onProductClick(product)}
                      className="font-serif text-xl sm:text-2xl text-white group-hover:text-[#f3e5ab] transition-colors cursor-pointer"
                    >
                      {product.name}
                    </h3>
                  </div>
                </motion.div>
              );
            })}

            {/* Feature Banner Card matching Screenshot Page 4 */}
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-black border border-zinc-800 p-8 sm:p-12 lg:p-14 flex flex-col justify-between relative overflow-hidden group"
            >
              {/* Subtle background glow */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-[#d4af37]/5 rounded-full blur-3xl pointer-events-none" />

              <div>
                <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-8 sm:mb-12">
                  + 7 PIÈCES
                </span>

                <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal mb-4 sm:mb-6 leading-tight">
                  Explorer toute la boutique
                </h3>

                <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed mb-8 max-w-md">
                  Costumes, chemises, cravates, chaussures, accessoires et collection wax.
                </p>
              </div>

              <div>
                <button
                  onClick={onScrollToCategories}
                  className="flex items-center gap-3 text-xs sm:text-sm font-semibold tracking-[0.2em] text-[#d4af37] hover:text-white uppercase transition-colors group cursor-pointer"
                >
                  <span>VOIR LES CATÉGORIES</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-2" />
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
