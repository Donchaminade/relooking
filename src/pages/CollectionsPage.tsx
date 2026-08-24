import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Search, Filter, Check, Eye, ShoppingBag, 
  Scissors, ArrowRight, ShieldCheck, Star, RefreshCw 
} from 'lucide-react';
import { Product, PageId } from '../types';
import { PRODUCTS_DATA, CATEGORIES_DATA } from '../data/mockData';
import { ProductCard } from '../components/ProductCard';
import { ProductCardSkeleton } from '../components/ProductCardSkeleton';

interface CollectionsPageProps {
  onOpenProduct: (product: Product) => void;
  onToggleSelection: (product: Product) => void;
  selectedProductIds: string[];
  onBookFitting: (product: Product) => void;
  onNavigate: (page: PageId) => void;
}

type Currency = 'FCFA' | 'EUR' | 'USD';

const CURRENCY_RATES: Record<Currency, { rate: number; symbol: string; label: string }> = {
  FCFA: { rate: 1, symbol: 'FCFA', label: 'Franc CFA (XOF)' },
  EUR: { rate: 0.001524, symbol: '€', label: 'Euro (EUR)' },
  USD: { rate: 0.00165, symbol: '$', label: 'Dollar US (USD)' }
};

export const CollectionsPage: React.FC<CollectionsPageProps> = ({
  onOpenProduct,
  onToggleSelection,
  selectedProductIds,
  onBookFitting,
  onNavigate
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [currency, setCurrency] = useState<Currency>('FCFA');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [isLoading, setIsLoading] = useState<boolean>(true);

  // Initial page load simulated gold shimmer
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 450);
    return () => clearTimeout(timer);
  }, []);

  const handleCategoryChange = (catId: string) => {
    if (catId === selectedCategory) return;
    setIsLoading(true);
    setSelectedCategory(catId);
    setTimeout(() => {
      setIsLoading(false);
    }, 320);
  };

  const handleRefresh = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
    }, 450);
  };

  const categories = [
    { id: 'all', label: 'Toutes les Créations', count: PRODUCTS_DATA.length },
    { id: 'costumes', label: 'Costumes & Smokings', count: PRODUCTS_DATA.filter(p => p.category === 'costumes').length },
    { id: 'chemises', label: 'Chemises Coton Égyptien', count: PRODUCTS_DATA.filter(p => p.category === 'chemises').length },
    { id: 'cravates', label: 'Cravates & Nœuds Soie', count: PRODUCTS_DATA.filter(p => p.category === 'cravates').length },
    { id: 'chaussures', label: 'Chaussures & Patines', count: PRODUCTS_DATA.filter(p => p.category === 'chaussures').length },
    { id: 'accessoires', label: 'Accessoires & Joaillerie', count: PRODUCTS_DATA.filter(p => p.category === 'accessoires').length },
    { id: 'wax', label: 'Haute Couture Wax', count: PRODUCTS_DATA.filter(p => p.category === 'wax').length },
  ];

  const formatPrice = (fcfaPrice: number) => {
    if (currency === 'FCFA') {
      return `${fcfaPrice.toLocaleString('fr-FR')} FCFA`;
    }
    const converted = Math.round(fcfaPrice * CURRENCY_RATES[currency].rate);
    return `${converted.toLocaleString('fr-FR')} ${CURRENCY_RATES[currency].symbol}`;
  };

  const filteredProducts = useMemo(() => {
    let list = PRODUCTS_DATA.filter((item) => {
      const matchCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchSearch = 
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.fabric.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (item.tag && item.tag.toLowerCase().includes(searchQuery.toLowerCase()));
      return matchCat && matchSearch;
    });

    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.priceFCFA - b.priceFCFA);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.priceFCFA - a.priceFCFA);
    }

    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] pt-10 pb-24">
      {/* Editorial Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-zinc-800/80 pb-8">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-6 h-[1.5px] bg-[#d4af37]"></span>
              <span className="text-[#d4af37] text-xs font-semibold uppercase tracking-[0.25em]">
                Catalogue & Vestiaire Sartorial Lomé
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
              Collections & Pièces <span className="text-[#d4af37] italic font-serif">Signatures</span>
            </h1>
            <p className="mt-3 text-zinc-400 text-sm sm:text-base font-light max-w-2xl leading-relaxed">
              Explorez nos créations emblématiques : costumes 3 pièces en draps de laine italiens, 
              chemises en coton d’Égypte, souliers patinés main et vestes d’apparat en Wax prestige.
            </p>
          </div>

          {/* Currency selector & quick stats */}
          <div className="flex flex-wrap items-center gap-4 bg-zinc-900/70 border border-zinc-800 p-2.5 rounded-none">
            <span className="text-xs uppercase tracking-wider text-zinc-400 font-medium pl-2">Devise :</span>
            <div className="flex items-center gap-1">
              {(['FCFA', 'EUR', 'USD'] as Currency[]).map((cur) => (
                <button
                  key={cur}
                  onClick={() => setCurrency(cur)}
                  className={`px-3 py-1.5 text-xs font-semibold tracking-wider transition-all ${
                    currency === cur
                      ? 'bg-[#d4af37] text-black shadow-sm'
                      : 'text-zinc-400 hover:text-white hover:bg-zinc-800'
                  }`}
                >
                  {cur}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Filter Controls & Search */}
        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Search bar */}
          <div className="relative w-full md:w-96">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher un costume, tissu, mot clé..."
              className="w-full bg-zinc-900/90 border border-zinc-800 pl-10 pr-4 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-500 hover:text-white"
              >
                ✕
              </button>
            )}
          </div>

          {/* Sort By selector & Refresh */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-end">
            <button
              onClick={handleRefresh}
              disabled={isLoading}
              title="Actualiser les pièces"
              aria-label="Actualiser les pièces du catalogue"
              className="p-2 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] text-zinc-400 hover:text-[#fef08a] transition-all cursor-pointer flex items-center gap-1.5 text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-[#d4af37] ${isLoading ? 'animate-spin' : ''}`} />
              <span className="hidden sm:inline">Actualiser</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-xs text-zinc-400 uppercase tracking-wider">Trier :</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                aria-label="Trier les pièces par prix ou popularité"
                className="bg-zinc-900 border border-zinc-800 text-xs text-zinc-200 px-3 py-2 focus:outline-none focus:border-[#d4af37]"
              >
                <option value="featured">Sélection Signature</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Pills */}
        <div className="mt-6 flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => handleCategoryChange(cat.id)}
                className={`whitespace-nowrap px-4 py-2 text-xs uppercase tracking-wider font-medium transition-all shrink-0 border cursor-pointer ${
                  isActive
                    ? 'bg-[#d4af37] text-black border-[#d4af37] font-bold shadow-md shadow-[#d4af37]/20'
                    : 'bg-zinc-950/80 text-zinc-300 border-zinc-800 hover:border-zinc-700 hover:text-white'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`ml-2 text-[10px] px-1.5 py-0.5 rounded-full ${
                  isActive ? 'bg-black/20 text-black' : 'bg-zinc-800 text-zinc-400'
                }`}>
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Products Grid or Gold Shimmering Skeleton */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, idx) => (
              <ProductCardSkeleton key={idx} index={idx} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24 border border-dashed border-zinc-800 p-8">
            <p className="font-serif text-2xl text-zinc-300">Aucune pièce ne correspond à votre recherche.</p>
            <p className="text-xs text-zinc-500 mt-2">Essayez d'autres mots-clés ou réinitialisez les filtres.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="mt-6 px-6 py-2.5 bg-[#d4af37] text-black text-xs font-semibold uppercase tracking-wider cursor-pointer"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProducts.map((product, index) => (
              <ProductCard
                key={product.id}
                product={product}
                index={index}
                isSelected={selectedProductIds.includes(product.id)}
                formattedPrice={formatPrice(product.priceFCFA)}
                onOpenProduct={onOpenProduct}
                onToggleSelection={onToggleSelection}
                onBookFitting={onBookFitting}
              />
            ))}
          </div>
        )}

        {/* Bespoke Promo Banner */}
        <div className="mt-20 bg-gradient-to-r from-zinc-950 via-[#141418] to-zinc-950 border border-zinc-800 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-[#d4af37]/5 blur-3xl pointer-events-none"></div>
          
          <div className="max-w-3xl space-y-4 relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-[11px] uppercase tracking-widest font-semibold">
              <Scissors className="w-3.5 h-3.5" />
              <span>Service Sur-Mesure Intégral à Lomé</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold">
              Vous désirez un tissu spécifique ou une personnalisation totale ?
            </h2>
            <p className="text-sm text-zinc-400 font-light leading-relaxed">
              Nos maîtres tailleurs vous accueillent à l'Atelier de Lomé pour concevoir votre pièce de A à Z : 
              choix parmi plus de 500 draps italiens, doublures en soie gravées à vos initiales et 3 séances d'ajustement.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('bespoke')}
                className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c07b] text-black text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Découvrir le Sur-Mesure</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => onNavigate('appointment')}
                className="px-6 py-3 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] text-zinc-200 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Prendre Rendez-vous en Atelier
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
