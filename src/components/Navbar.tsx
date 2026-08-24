import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Menu, X, Calendar, Sparkles, ShoppingBag, 
  Phone, MessageSquare, Compass, Scissors, Crown, Building2, ChevronRight 
} from 'lucide-react';
import { PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenQuiz: () => void;
  onOpenSelection: () => void;
  selectedItemsCount: number;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  onOpenQuiz,
  onOpenSelection,
  selectedItemsCount
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems: { id: PageId; label: string; icon: any }[] = [
    { id: 'home', label: 'Accueil', icon: Sparkles },
    { id: 'collections', label: 'Collections & Relooks', icon: ShoppingBag },
    { id: 'bespoke', label: 'Le Sur-Mesure', icon: Scissors },
    { id: 'image-consulting', label: 'Conseil en Image', icon: Crown },
    { id: 'la-maison', label: 'La Maison', icon: Building2 },
    { id: 'appointment', label: 'Rendez-vous', icon: Calendar }
  ];

  const handleNavClick = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      {/* Top micro announcement bar */}
      <div className="bg-[#0b0b0e] border-b border-zinc-800/80 text-[11px] py-2 px-4 text-zinc-400 tracking-wider font-medium flex items-center justify-between z-50 relative">
        <div className="flex items-center gap-2 mx-auto sm:mx-0">
          <span className="inline-block w-2 h-2 rounded-full bg-[#d4af37] animate-pulse"></span>
          <span className="text-[#d4af37] font-semibold tracking-widest uppercase">Atelier Lomé, Togo</span>
          <span className="text-zinc-600 hidden sm:inline">|</span>
          <span className="hidden sm:inline text-zinc-300">Haute Couture & Conseil en Image Masculin</span>
        </div>

        <div className="hidden sm:flex items-center gap-5 text-[11px]">
          <button 
            onClick={onOpenQuiz} 
            className="flex items-center gap-1.5 text-zinc-300 hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            <Compass className="w-3 h-3 text-[#d4af37]" />
            <span>Test Silhouette & Style</span>
          </button>

          <span className="text-zinc-700">✦</span>

          <a 
            href="https://wa.me/22890000000?text=Bonjour%20Relooking%20Consulting%2C%20je%20souhaite%20des%20renseignements%20sur%20vos%20costumes%20sur-mesure" 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-zinc-200 hover:text-[#25D366] transition-colors"
          >
            <MessageSquare className="w-3 h-3 text-[#25D366]" />
            <span>WhatsApp Concierge (24/7)</span>
          </a>
        </div>
      </div>

      {/* Main sticky navigation header */}
      <header 
        className={`sticky top-0 z-40 transition-all duration-300 ${
          isScrolled 
            ? 'bg-[#09090b]/95 backdrop-blur-md border-b border-zinc-800 shadow-2xl py-3' 
            : 'bg-[#09090b] border-b border-zinc-800/40 py-4 sm:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo / Brand identity */}
          <button 
            onClick={() => handleNavClick('home')}
            className="group flex flex-col text-left focus:outline-none"
          >
            <span className="font-serif text-lg sm:text-2xl font-bold tracking-tight text-white group-hover:text-[#f3e5ab] transition-colors leading-none">
              RELOOKING
            </span>
            <span className="text-[#d4af37] font-light italic font-serif text-sm sm:text-base tracking-wider -mt-0.5 group-hover:text-[#fef08a] transition-colors">
              Consulting
            </span>
          </button>

          {/* Desktop Navigation Tabs (Multi-page screens) */}
          <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navItems.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`relative px-3.5 py-2 text-xs uppercase tracking-wider font-semibold transition-all duration-200 cursor-pointer ${
                    isActive
                      ? 'text-[#fef08a]'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900/60'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="activeNavIndicator"
                      className="absolute bottom-0 left-2 right-2 h-[2px] bg-[#d4af37] shadow-[0_0_8px_#d4af37]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Icons & Buttons */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Style Quiz button */}
            <button
              onClick={onOpenQuiz}
              className="hidden md:flex items-center gap-1.5 text-xs text-zinc-300 hover:text-white px-3 py-2 border border-zinc-800 hover:border-[#d4af37]/50 bg-zinc-900/80 transition-all cursor-pointer"
              title="Tester mon style signature"
            >
              <Compass className="w-3.5 h-3.5 text-[#d4af37]" />
              <span className="tracking-wider uppercase text-[10px]">Quiz Style</span>
            </button>

            {/* Selection Drawer button */}
            <button
              onClick={onOpenSelection}
              className="relative p-2.5 border border-zinc-800 hover:border-[#d4af37]/60 bg-zinc-900/90 text-zinc-200 hover:text-[#d4af37] transition-all cursor-pointer"
              title="Ma sélection de pièces"
            >
              <ShoppingBag className="w-4 h-4" />
              {selectedItemsCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-[#d4af37] text-black text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce shadow-md">
                  {selectedItemsCount}
                </span>
              )}
            </button>

            {/* Direct RDV button */}
            <button
              onClick={() => handleNavClick('appointment')}
              className={`hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-wider px-4 py-2.5 transition-all cursor-pointer ${
                currentPage === 'appointment'
                  ? 'bg-[#d4af37] text-black border border-[#d4af37]'
                  : 'border border-[#d4af37] text-[#fef08a] bg-[#d4af37]/10 hover:bg-[#d4af37] hover:text-black shadow-sm'
              }`}
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>Prendre RDV</span>
            </button>

            {/* Mobile Hamburger toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white focus:outline-none"
              aria-label="Menu principal"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-x-0 top-[90px] z-50 bg-[#09090b]/98 border-b border-zinc-800 shadow-2xl lg:hidden px-6 py-6 overflow-y-auto max-h-[calc(100vh-90px)]"
          >
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-widest text-zinc-500 font-semibold mb-2">
                Écrans & Menus
              </span>

              {navItems.map((item) => {
                const isActive = currentPage === item.id;
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`flex items-center justify-between p-3 text-left transition-all border ${
                      isActive
                        ? 'bg-[#d4af37]/15 border-[#d4af37] text-[#fef08a] font-bold'
                        : 'bg-zinc-950/60 border-zinc-900 text-zinc-300 hover:border-zinc-800'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Icon className={`w-4 h-4 ${isActive ? 'text-[#d4af37]' : 'text-zinc-500'}`} />
                      <span className="text-sm tracking-wide">{item.label}</span>
                    </div>
                    {isActive ? (
                      <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#d4af37] text-black font-bold">
                        Actif
                      </span>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-zinc-600" />
                    )}
                  </button>
                );
              })}

              {/* Action buttons inside mobile drawer */}
              <div className="pt-4 mt-2 border-t border-zinc-900 space-y-3">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuiz();
                  }}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-zinc-900 border border-zinc-800 text-zinc-200 text-xs uppercase tracking-widest font-semibold"
                >
                  <Compass className="w-4 h-4 text-[#d4af37]" />
                  <span>Test de Style & Silhouette</span>
                </button>

                <button
                  onClick={() => handleNavClick('appointment')}
                  className="flex items-center justify-center gap-2 w-full py-3 bg-[#d4af37] text-black text-xs uppercase tracking-widest font-bold shadow-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Prendre Rendez-vous en Atelier</span>
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
