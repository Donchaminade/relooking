import React from 'react';
import { motion } from 'motion/react';
import { 
  Building2, Sparkles, Award, ShieldCheck, Heart, 
  MapPin, Phone, Mail, ArrowRight, Calendar 
} from 'lucide-react';
import { PageId } from '../types';
import { ATELIER_IMAGE, HERO_IMAGE } from '../data/mockData';

interface LaMaisonPageProps {
  onNavigate: (page: PageId) => void;
  onOpenAppointmentModal: () => void;
}

export const LaMaisonPage: React.FC<LaMaisonPageProps> = ({
  onNavigate,
  onOpenAppointmentModal
}) => {
  const TIMELINE = [
    {
      year: '2015',
      title: 'Naissance de la Maison à Lomé',
      description: 'Création d’un atelier dédié à l’art sartorial masculin pour combler le manque de véritable sur-mesure d’excellence au Togo.'
    },
    {
      year: '2018',
      title: 'Premiers Vestiaires Diplomatiques',
      description: 'Habillage de délégations officielles, ministres et dirigeants lors de sommets internationaux dans la sous-région ouest-africaine.'
    },
    {
      year: '2021',
      title: 'Lancement de la Collection Wax Prestige',
      description: 'Mariage réussi entre le véritable Wax grand luxe et la rigueur de coupe des maîtres tailleurs de Savile Row et Naples.'
    },
    {
      year: '2026',
      title: 'Conciergerie Privée & Rayonnement Régional',
      description: 'Plus de 213 000 admirateurs, service d’essayage VIP à domicile dans 4 capitales et nouvelle tissothèque de plus de 500 références.'
    }
  ];

  const VALUES = [
    {
      title: 'Précision Anatomique',
      desc: 'Aucun compromis sur le tombé. Chaque veste est coupée au millimètre selon les spécificités de votre carrure.'
    },
    {
      title: 'Transmission & Métiers d’Art',
      desc: 'Formation continue de jeunes tailleurs togolais aux techniques ancestrales de l’entoilage et des boutonnières main.'
    },
    {
      title: 'Éthique & Matières Nobles',
      desc: 'Sélection rigoureuse des laines vierges, cotons égyptiens et soies auprès de filatures éco-responsables certifiées.'
    },
    {
      title: 'Confidentialité Absolue',
      desc: 'Respect strict de la vie privée de nos clients de renom, salons d’essayages privatisés et discrétion totale.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] pt-10 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs uppercase tracking-widest font-semibold">
            <Building2 className="w-3.5 h-3.5" />
            <span>Maison de Haute Confection & Héritage</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            La Maison <span className="text-[#d4af37] italic font-serif">Relooking Consulting</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            Fondée au cœur de Lomé, notre maison incarne le dialogue subtil entre l'élégance africaine contemporaine 
            et les plus nobles traditions sartoriales italiennes et britanniques.
          </p>
        </div>
      </div>

      {/* Hero Brand Story with Image */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Notre Vocation</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white leading-tight">
              « Offrir à chaque homme d’influence une seconde peau qui impose le respect. »
            </h2>
            <div className="space-y-4 text-sm text-zinc-300 font-light leading-relaxed">
              <p>
                Depuis 2015, nous refusons l'uniformité du prêt-à-porter de masse. Nous croyons que chaque carrure, 
                chaque tempérament et chaque fonction exige un vêtement pensé exclusivement pour lui.
              </p>
              <p>
                Dans notre atelier de Lomé, nous réunissons l'amour du beau geste, la patience de l'artisanat 
                et la passion des matières rares : laines Super 150s de Biella, cotons d’Égypte Giza et soies jacquard de Côme.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4">
              <button
                onClick={() => onNavigate('appointment')}
                className="px-6 py-3.5 bg-[#d4af37] hover:bg-[#e5c07b] text-black text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Prendre Rendez-vous à l’Atelier</span>
              </button>
              <button
                onClick={() => onNavigate('collections')}
                className="px-6 py-3.5 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] text-zinc-200 text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
              >
                Explorer nos Pièces Signatures
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative">
              <div className="aspect-[4/3] overflow-hidden border border-zinc-800 shadow-2xl">
                <img
                  src={HERO_IMAGE}
                  alt="Élégance masculine Relooking Consulting Lomé"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#111116] border border-[#d4af37]/40 p-6 hidden sm:block max-w-xs shadow-2xl">
                <span className="font-serif text-3xl font-bold text-[#d4af37] block">10+</span>
                <span className="text-xs uppercase tracking-wider text-zinc-300 font-medium">
                  Années d'excellence sartoriale à Lomé, Togo
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Values Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Nos Engagements</span>
          <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold mt-1">
            Les Piliers Éthiques de la Maison
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {VALUES.map((val, idx) => (
            <div
              key={idx}
              className="bg-[#101014] border border-zinc-800/80 p-6 space-y-3 hover:border-[#d4af37]/50 transition-colors"
            >
              <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/30 flex items-center justify-center text-[#d4af37] font-bold text-xs">
                0{idx + 1}
              </div>
              <h3 className="font-serif text-lg font-bold text-white">{val.title}</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Timeline of Excellence */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Notre Parcours</span>
          <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold mt-1">
            Une Décennie d'Élégance et de Passion
          </h2>
        </div>

        <div className="space-y-6">
          {TIMELINE.map((item, i) => (
            <div
              key={i}
              className="bg-zinc-950 border border-zinc-800/80 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-6 hover:border-[#d4af37]/40 transition-colors"
            >
              <div className="font-serif text-3xl font-bold text-[#d4af37] sm:w-28 shrink-0">
                {item.year}
              </div>
              <div className="flex-1 space-y-1">
                <h3 className="font-serif text-lg font-bold text-white">{item.title}</h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Workshop Location & Visit Card */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#121217] border border-zinc-800 p-8 sm:p-12 flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <span className="text-xs text-[#d4af37] uppercase tracking-widest font-semibold">Visite & Accueil Privé</span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Venez toucher nos étoffes à l'Atelier de Lomé
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed">
              Nous vous recevons dans un cadre discret et raffiné sur le Boulevard du 13 Janvier / Tokoin. 
              Dégustez un café d'exception pendant que nous étudions votre projet de vestiaire.
            </p>
          </div>

          <button
            onClick={() => onNavigate('appointment')}
            className="px-8 py-4 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-colors cursor-pointer"
          >
            Prendre Rendez-vous en Atelier
          </button>
        </div>
      </div>
    </div>
  );
};
