import React from 'react';
import { motion } from 'motion/react';

interface ProductCardSkeletonProps {
  index?: number;
}

export const ProductCardSkeleton: React.FC<ProductCardSkeletonProps> = ({ index = 0 }) => {
  return (
    <div 
      className="relative bg-[#101014] border border-zinc-800/80 flex flex-col justify-between overflow-hidden shadow-xl"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      {/* Top Image Skeleton Container */}
      <div className="relative aspect-[4/5] bg-zinc-950/90 overflow-hidden">
        {/* Gold Shimmering Sweep */}
        <motion.div
          animate={{
            x: ['-100%', '100%'],
          }}
          transition={{
            repeat: Infinity,
            duration: 1.8,
            ease: 'linear',
            delay: (index % 3) * 0.25,
          }}
          className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-[#d4af37]/15 to-transparent skew-x-[-20deg] pointer-events-none z-10"
        />

        {/* Subtle Ambient Gold Glow in Center */}
        <div className="absolute inset-0 bg-radial from-[#d4af37]/5 via-transparent to-transparent pointer-events-none opacity-60" />

        {/* Dummy Top Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-20">
          <div className="w-16 h-5 bg-zinc-800/80 border border-zinc-700/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent animate-pulse" />
          </div>
        </div>

        <div className="absolute top-3 right-3 z-20">
          <div className="w-20 h-5 bg-zinc-900/90 border border-zinc-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/10 to-transparent animate-pulse" />
          </div>
        </div>

        {/* Center Sartorial Silhouette Outline Placeholder */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-20">
          <svg className="w-20 h-20 text-[#d4af37]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
            <path d="M6 3h12l2 6-4 3v9H8v-9L4 9l2-6z" />
          </svg>
        </div>

        {/* Bottom image vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#101014] via-transparent to-transparent pointer-events-none" />
      </div>

      {/* Body Specs Skeleton */}
      <div className="p-6 flex-1 flex flex-col justify-between space-y-4 relative z-10 bg-[#101014]">
        <div className="space-y-3">
          {/* Fabric & Origin Header */}
          <div className="flex items-center justify-between gap-2">
            <div className="h-3 w-28 bg-zinc-800/80 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/25 to-transparent animate-pulse" />
            </div>
            <div className="h-2.5 w-12 bg-zinc-900 relative overflow-hidden" />
          </div>

          {/* Title Placeholder */}
          <div className="h-6 w-4/5 bg-zinc-800/90 relative overflow-hidden mt-1">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fef08a]/20 to-transparent animate-pulse" />
          </div>

          {/* Description Lines */}
          <div className="space-y-2 pt-1">
            <div className="h-3 w-full bg-zinc-900/80 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/10 to-transparent animate-pulse" />
            </div>
            <div className="h-3 w-3/4 bg-zinc-900/80 relative overflow-hidden" />
          </div>
        </div>

        {/* Fit & Confection footer */}
        <div className="pt-3 border-t border-zinc-900 flex items-center justify-between">
          <div className="h-3 w-20 bg-zinc-900 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/15 to-transparent animate-pulse" />
          </div>
          <div className="h-3 w-24 bg-zinc-900" />
        </div>

        {/* Price & Action Button Skeleton */}
        <div className="pt-2 flex items-center justify-between gap-2">
          <div className="space-y-1">
            <div className="h-2 w-14 bg-zinc-900" />
            <div className="h-5 w-24 bg-zinc-800/90 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#fef08a]/25 to-transparent animate-pulse" />
            </div>
          </div>

          <div className="h-8 w-24 bg-zinc-900 border border-zinc-800 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#d4af37]/20 to-transparent animate-pulse" />
          </div>
        </div>
      </div>
    </div>
  );
};
