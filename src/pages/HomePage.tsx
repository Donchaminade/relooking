import React from 'react';
import { motion } from 'motion/react';
import { Hero } from '../components/Hero';
import { PillarsGrid } from '../components/PillarsGrid';
import { SignatureLooks } from '../components/SignatureLooks';
import { CategoriesAccordion } from '../components/CategoriesAccordion';
import { LaMaison } from '../components/LaMaison';
import { TestimonialsSection } from '../components/TestimonialsSection';
import { AppointmentSection } from '../components/AppointmentSection';
import { Product, PageId } from '../types';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
  onOpenProduct: (product: Product) => void;
  onToggleSelection: (product: Product) => void;
  selectedProductIds: string[];
  onOpenAppointmentModal: () => void;
  onOpenQuiz: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onOpenProduct,
  onToggleSelection,
  selectedProductIds,
  onOpenAppointmentModal,
  onOpenQuiz,
}) => {
  return (
    <div className="space-y-0">
      {/* Hero section */}
      <Hero
        onDiscoverClick={() => onNavigate('collections')}
        onAppointmentClick={() => onNavigate('appointment')}
      />

      {/* 4 Pillars of Excellence */}
      <PillarsGrid />

      {/* Signature Looks Highlights */}
      <SignatureLooks
        onProductClick={onOpenProduct}
        onToggleSelection={onToggleSelection}
        selectedProductIds={selectedProductIds}
        onScrollToCategories={() => onNavigate('collections')}
      />

      {/* Categories Accordion */}
      <CategoriesAccordion
        onSelectCategory={(_catKey) => {
          onNavigate('collections');
        }}
        onOpenAppointment={() => onNavigate('appointment')}
      />

      {/* La Maison Preview */}
      <LaMaison
        onOpenAppointment={() => onNavigate('bespoke')}
      />

      {/* Client Testimonials */}
      <TestimonialsSection
        onOpenAppointment={() => onNavigate('appointment')}
        onExploreCollections={() => onNavigate('collections')}
      />

      {/* Appointment CTA */}
      <AppointmentSection
        onOpenAppointment={() => onNavigate('appointment')}
      />
    </div>
  );
};
