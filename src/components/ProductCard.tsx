import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'motion/react';
import { Eye, ShoppingBag, Check, Scissors, Sparkles } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  index: number;
  isSelected: boolean;
  formattedPrice: string;
  onOpenProduct: (product: Product) => void;
  onToggleSelection: (product: Product) => void;
  onBookFitting: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  isSelected,
  formattedPrice,
  onOpenProduct,
  onToggleSelection,
  onBookFitting
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  // Raw normalized mouse coordinates (-0.5 to 0.5)
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth springs for 3D tilt
  const springConfig = { damping: 22, stiffness: 240 };
  const rotateXSpring = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), springConfig);
  const rotateYSpring = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), springConfig);
  
  // Subtle parallax translation for image depth
  const imageXSpring = useSpring(useTransform(mouseX, [-0.5, 0.5], [-8, 8]), springConfig);
  const imageYSpring = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);

  // Dynamic specular glare position percentage
  const glareX = useSpring(useTransform(mouseX, [-0.5, 0.5], [20, 80]), springConfig);
  const glareY = useSpring(useTransform(mouseY, [-0.5, 0.5], [20, 80]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    // Normalize between -0.5 and 0.5
    const xPct = clientX / width - 0.5;
    const yPct = clientY / height - 0.5;

    mouseX.set(xPct);
    mouseY.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.4) }}
      className="perspective-1000"
      style={{ perspective: 1200 }}
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          rotateX: rotateXSpring,
          rotateY: rotateYSpring,
          transformStyle: 'preserve-3d',
        }}
        whileHover={{ scale: 1.02 }}
        transition={{ type: 'spring', stiffness: 300, damping: 25 }}
        className="group relative bg-[#101014] border border-zinc-800/90 hover:border-[#d4af37]/70 transition-colors duration-300 flex flex-col justify-between overflow-hidden shadow-xl hover:shadow-[0_15px_35px_rgba(0,0,0,0.6)]"
      >
        {/* Top Image Showcase with 3D Parallax & Hover Zoom */}
        <div className="relative aspect-[4/5] bg-zinc-950 overflow-hidden cursor-pointer" onClick={() => onOpenProduct(product)}>
          {/* Gold Shimmer Loading Placeholder until image is ready */}
          {!isImageLoaded && (
            <div className="absolute inset-0 bg-zinc-950 flex items-center justify-center overflow-hidden z-0">
              <motion.div
                animate={{
                  x: ['-100%', '100%'],
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.6,
                  ease: 'linear',
                }}
                className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent skew-x-[-20deg]"
              />
              <Sparkles className="w-6 h-6 text-[#d4af37]/40 animate-pulse" />
            </div>
          )}

          {/* Parallax and Zoom Image */}
          <motion.div
            style={{
              x: imageXSpring,
              y: imageYSpring,
            }}
            className="w-full h-full"
          >
            <motion.img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              onLoad={() => setIsImageLoaded(true)}
              animate={{
                scale: isHovered ? 1.1 : 1.0,
                opacity: isImageLoaded ? 1 : 0.4,
              }}
              transition={{
                scale: { duration: 0.6, ease: [0.25, 1, 0.5, 1] },
                opacity: { duration: 0.3 },
              }}
              className="w-full h-full object-cover object-center will-change-transform transition-opacity duration-300"
            />
          </motion.div>

          {/* Luxury Sheen / Glare Highlight overlay on tilt */}
          <motion.div
            className="absolute inset-0 pointer-events-none transition-opacity duration-300"
            style={{
              opacity: isHovered ? 0.35 : 0,
              background: `radial-gradient(circle 320px at ${glareX.get()}% ${glareY.get()}%, rgba(212,175,55,0.25), transparent 70%)`
            }}
          />

          {/* Vignette / Contrast gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-black/40 opacity-70 group-hover:opacity-40 transition-opacity duration-300 pointer-events-none" />

          {/* Badges & Tags */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10 pointer-events-none">
            {product.tag && (
              <div className="bg-[#d4af37] text-black text-[9px] uppercase font-bold tracking-widest px-2.5 py-1 shadow-md">
                {product.tag}
              </div>
            )}
            {product.category === 'wax' && (
              <div className="bg-amber-600/90 text-white text-[9px] uppercase font-bold tracking-wider px-2 py-0.5 shadow-sm">
                Wax Prestige
              </div>
            )}
          </div>

          <div className="absolute top-3 right-3 z-10 pointer-events-none">
            <div className="bg-black/80 backdrop-blur-md border border-zinc-700 text-zinc-300 text-[10px] uppercase font-medium tracking-wider px-2.5 py-1">
              {product.categoryLabel}
            </div>
          </div>

          {/* Interactive Hover Overlay with Quick Action Buttons */}
          <div 
            onClick={(e) => e.stopPropagation()} 
            className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 p-4 z-20"
          >
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => onOpenProduct(product)}
              className="px-4 py-2.5 bg-white hover:bg-[#d4af37] text-black text-xs uppercase tracking-wider font-bold transition-colors flex items-center gap-2 shadow-2xl cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Détails & Coupe</span>
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => onToggleSelection(product)}
              className={`p-2.5 border transition-all shadow-2xl cursor-pointer ${
                isSelected 
                  ? 'bg-[#d4af37] text-black border-[#d4af37]' 
                  : 'bg-black/90 text-white border-zinc-600 hover:border-[#d4af37]'
              }`}
              title={isSelected ? "Retirer de ma sélection" : "Ajouter à ma sélection"}
            >
              {isSelected ? <Check className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            </motion.button>
          </div>
        </div>

        {/* Card Body & Sartorial Specifications */}
        <div className="p-6 flex-1 flex flex-col justify-between space-y-4 relative z-10 bg-[#101014]">
          <div>
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold truncate">
                {product.fabric}
              </span>
              <span className="text-[10px] text-zinc-500 font-mono shrink-0">
                {product.origin}
              </span>
            </div>

            <h3 
              onClick={() => onOpenProduct(product)}
              className="font-serif text-xl font-bold text-white group-hover:text-[#f3e5ab] transition-colors cursor-pointer"
            >
              {product.name}
            </h3>

            <p className="text-xs text-zinc-400 font-light mt-2 line-clamp-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Origin & Cut Specifications */}
          <div className="pt-3 border-t border-zinc-900 flex items-center justify-between text-[11px] text-zinc-500">
            <span className="flex items-center gap-1 text-zinc-400">
              <Sparkles className="w-3 h-3 text-[#d4af37]" />
              <span>{product.fit}</span>
            </span>
            <span className="text-zinc-500">Confection Lomé</span>
          </div>

          {/* Pricing & CTA */}
          <div className="pt-2 flex items-center justify-between gap-2">
            <div>
              <span className="block text-[9px] uppercase tracking-wider text-zinc-500 font-medium">
                Prix indicatif
              </span>
              <span className="text-lg font-bold font-serif text-[#fef08a]">
                {formattedPrice}
              </span>
            </div>

            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => onBookFitting(product)}
              className="px-4 py-2 bg-zinc-900 border border-zinc-700 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black text-zinc-200 text-xs font-semibold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-sm"
            >
              Essayage
            </motion.button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};
