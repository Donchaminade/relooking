import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { CollectionsPage } from './pages/CollectionsPage';
import { BespokePage } from './pages/BespokePage';
import { ImageConsultingPage } from './pages/ImageConsultingPage';
import { LaMaisonPage } from './pages/LaMaisonPage';
import { AppointmentPage } from './pages/AppointmentPage';
import { ProductModal } from './components/ProductModal';
import { AppointmentModal } from './components/AppointmentModal';
import { StyleQuizModal } from './components/StyleQuizModal';
import { SelectionDrawer } from './components/SelectionDrawer';
import { BackToTop } from './components/BackToTop';
import { Product, PageId, AppointmentData } from './types';
import { PRODUCTS_DATA } from './data/mockData';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageId>(() => {
    try {
      const hash = window.location.hash.replace('#', '');
      const validPages: PageId[] = ['home', 'collections', 'bespoke', 'image-consulting', 'la-maison', 'appointment'];
      if (validPages.includes(hash as PageId)) {
        return hash as PageId;
      }
    } catch {
      // fallback
    }
    return 'home';
  });

  const [selectedProducts, setSelectedProducts] = useState<Product[]>(() => {
    try {
      const saved = localStorage.getItem('relooking_selection');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isAppointmentModalOpen, setIsAppointmentModalOpen] = useState<boolean>(false);
  const [initialAppointmentService, setInitialAppointmentService] = useState<AppointmentData['serviceType']>('sur-mesure');
  const [isQuizOpen, setIsQuizOpen] = useState<boolean>(false);
  const [isSelectionOpen, setIsSelectionOpen] = useState<boolean>(false);

  // Sync hash with page
  useEffect(() => {
    window.location.hash = currentPage;
  }, [currentPage]);

  // Listen to hash change from browser buttons
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') as PageId;
      const validPages: PageId[] = ['home', 'collections', 'bespoke', 'image-consulting', 'la-maison', 'appointment'];
      if (validPages.includes(hash)) {
        setCurrentPage(hash);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Save wishlist/cart selection
  useEffect(() => {
    try {
      localStorage.setItem('relooking_selection', JSON.stringify(selectedProducts));
    } catch (e) {
      console.error(e);
    }
  }, [selectedProducts]);

  const handleNavigate = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSelection = (product: Product) => {
    if (selectedProducts.some((p) => p.id === product.id)) {
      setSelectedProducts(selectedProducts.filter((p) => p.id !== product.id));
    } else {
      setSelectedProducts([...selectedProducts, product]);
    }
  };

  const handleRemoveProduct = (productId: string) => {
    setSelectedProducts(selectedProducts.filter((p) => p.id !== productId));
  };

  const handleClearSelection = () => {
    setSelectedProducts([]);
  };

  const handleBookFittingForProduct = (product: Product) => {
    if (product.category === 'wax') {
      setInitialAppointmentService('sur-mesure');
    } else {
      setInitialAppointmentService('sur-mesure');
    }
    handleNavigate('appointment');
  };

  // High-end page slide-up entrance animation config
  const pageVariants = {
    initial: {
      opacity: 0,
      y: 36,
      filter: 'blur(4px)',
    },
    animate: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1], // Luxury cubic-bezier deceleration
      },
    },
    exit: {
      opacity: 0,
      y: -20,
      filter: 'blur(2px)',
      transition: {
        duration: 0.25,
        ease: [0.4, 0, 1, 1],
      },
    },
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] flex flex-col selection:bg-[#d4af37]/30 selection:text-[#fef08a]">
      {/* Top Navbar */}
      <Navbar
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenQuiz={() => setIsQuizOpen(true)}
        onOpenSelection={() => setIsSelectionOpen(true)}
        selectedItemsCount={selectedProducts.length}
      />

      {/* Main Dynamic Screen View with Motion Transitions */}
      <main className="flex-1 overflow-x-hidden">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && (
            <motion.div
              key="home"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <HomePage
                onNavigate={handleNavigate}
                onOpenProduct={(product) => setActiveProduct(product)}
                onToggleSelection={handleToggleSelection}
                selectedProductIds={selectedProducts.map((p) => p.id)}
                onOpenAppointmentModal={() => {
                  setInitialAppointmentService('sur-mesure');
                  setIsAppointmentModalOpen(true);
                }}
                onOpenQuiz={() => setIsQuizOpen(true)}
              />
            </motion.div>
          )}

          {currentPage === 'collections' && (
            <motion.div
              key="collections"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <CollectionsPage
                onOpenProduct={(product) => setActiveProduct(product)}
                onToggleSelection={handleToggleSelection}
                selectedProductIds={selectedProducts.map((p) => p.id)}
                onBookFitting={handleBookFittingForProduct}
                onNavigate={handleNavigate}
              />
            </motion.div>
          )}

          {currentPage === 'bespoke' && (
            <motion.div
              key="bespoke"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <BespokePage
                onNavigate={handleNavigate}
                onOpenAppointmentModal={() => {
                  setInitialAppointmentService('sur-mesure');
                  setIsAppointmentModalOpen(true);
                }}
              />
            </motion.div>
          )}

          {currentPage === 'image-consulting' && (
            <motion.div
              key="image-consulting"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <ImageConsultingPage
                onNavigate={handleNavigate}
                onOpenQuiz={() => setIsQuizOpen(true)}
                onOpenAppointmentModal={() => {
                  setInitialAppointmentService('conseil-image');
                  setIsAppointmentModalOpen(true);
                }}
              />
            </motion.div>
          )}

          {currentPage === 'la-maison' && (
            <motion.div
              key="la-maison"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <LaMaisonPage
                onNavigate={handleNavigate}
                onOpenAppointmentModal={() => {
                  setInitialAppointmentService('sur-mesure');
                  setIsAppointmentModalOpen(true);
                }}
              />
            </motion.div>
          )}

          {currentPage === 'appointment' && (
            <motion.div
              key="appointment"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              className="w-full"
            >
              <AppointmentPage onNavigate={handleNavigate} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer with Official Social Channels & Screen Navigation */}
      <Footer
        onNavigate={handleNavigate}
        onOpenQuiz={() => setIsQuizOpen(true)}
      />

      {/* Interactive Modals and Drawers */}
      <ProductModal
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onToggleSelection={handleToggleSelection}
        isSelected={activeProduct ? selectedProducts.some((p) => p.id === activeProduct.id) : false}
        onBookFitting={(p) => {
          setActiveProduct(null);
          handleBookFittingForProduct(p);
        }}
      />

      <AppointmentModal
        isOpen={isAppointmentModalOpen}
        onClose={() => setIsAppointmentModalOpen(false)}
        initialService={initialAppointmentService}
      />

      <StyleQuizModal
        isOpen={isQuizOpen}
        onClose={() => setIsQuizOpen(false)}
        onSelectProduct={(id) => {
          const p = PRODUCTS_DATA.find((item) => item.id === id);
          if (p) setActiveProduct(p);
        }}
        onOpenAppointment={() => {
          setIsQuizOpen(false);
          handleNavigate('appointment');
        }}
      />

      <SelectionDrawer
        isOpen={isSelectionOpen}
        onClose={() => setIsSelectionOpen(false)}
        selectedProducts={selectedProducts}
        onRemoveProduct={handleRemoveProduct}
        onClearAll={handleClearSelection}
        onOpenAppointment={() => {
          setIsSelectionOpen(false);
          handleNavigate('appointment');
        }}
      />

      {/* Floating Back to Top Button */}
      <BackToTop />
    </div>
  );
}
