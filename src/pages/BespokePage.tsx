import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Scissors, Sparkles, Check, Ruler, Award, ShieldCheck, 
  Layers, Clock, ArrowRight, Calendar, UserCheck 
} from 'lucide-react';
import { PageId } from '../types';
import { ATELIER_IMAGE, ATELIER_STEPS } from '../data/mockData';

interface BespokePageProps {
  onNavigate: (page: PageId) => void;
  onOpenAppointmentModal: () => void;
}

export const BespokePage: React.FC<BespokePageProps> = ({
  onNavigate,
  onOpenAppointmentModal
}) => {
  const [selectedLapel, setSelectedLapel] = useState<'crante' | 'pointe' | 'chale'>('crante');
  const [selectedJacket, setSelectedJacket] = useState<'2-boutons' | 'croise-6' | 'smoking-1'>('2-boutons');
  const [selectedLining, setSelectedLining] = useState<'soie-or' | 'soie-bordeaux' | 'wax-secret'>('soie-or');
  const [selectedFabricTier, setSelectedFabricTier] = useState<'super130' | 'super150' | 'super180'>('super150');

  const FABRIC_TIERS = [
    {
      id: 'super130',
      name: 'Super 130s All-Season',
      origin: 'Biella, Italie',
      weight: '260g/m',
      desc: 'Idéal pour le quotidien professionnel, infroissable et hautement résistant sous le climat de Lomé.',
      leadTime: '8-10 jours'
    },
    {
      id: 'super150',
      name: 'Super 150s Laine Vierge',
      origin: 'Loro Piana / Dormeuil sélection',
      weight: '240g/m',
      desc: 'Toucher soyeux d’exception, fluidité suprême et tombé parfait pour les cérémonies et sommets.',
      leadTime: '10-14 jours'
    },
    {
      id: 'super180',
      name: 'Super 180s & Soie Royale',
      origin: 'Tissage d’exception Italie & Angleterre',
      weight: '210g/m',
      desc: 'Le summum du luxe sartorial mondial. Légèreté aérienne et éclat subtil sans égal.',
      leadTime: '14-18 jours'
    }
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] pt-10 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs uppercase tracking-widest font-semibold">
            <Scissors className="w-3.5 h-3.5" />
            <span>Savoir-Faire Sartorial Haute Couture</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            L'Expérience du <span className="text-[#d4af37] italic font-serif">Sur-Mesure</span> Intégral
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            À l'Atelier Relooking Consulting de Lomé, chaque costume est une œuvre d'art anatomique. 
            Plus de 28 mesures, un patron unique tracé à la main et trois séances d'essayage pour sculpter votre autorité.
          </p>
        </div>
      </div>

      {/* Atelier Story & Visual Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center bg-[#111116] border border-zinc-800 p-6 sm:p-10">
          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Une coupe unique. Jamais de prêt-à-porter standardisé.
            </h2>
            <p className="text-sm text-zinc-300 font-light leading-relaxed">
              La silhouette d’un dirigeant ou d’un futur marié ne supporte aucune approximation. 
              Nos maîtres tailleurs sculptent les lignes d’épaule (napolitaine ou structurée), galbent le torse 
              et ajustent la cambrure naturelle pour une prestance immédiate.
            </p>
            
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="bg-zinc-950 p-4 border border-zinc-800/80">
                <span className="font-serif text-2xl font-bold text-[#d4af37]">28+</span>
                <p className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Points de mesures anatomiques</p>
              </div>
              <div className="bg-zinc-950 p-4 border border-zinc-800/80">
                <span className="font-serif text-2xl font-bold text-[#d4af37]">3</span>
                <p className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">Séances d'essayage privatisées</p>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={() => onNavigate('appointment')}
                className="px-6 py-3 bg-[#d4af37] text-black text-xs font-bold uppercase tracking-wider hover:bg-[#e5c07b] transition-colors flex items-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>Réserver ma séance de prise de mesures</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/3] overflow-hidden border border-zinc-700/80">
              <img
                src={ATELIER_IMAGE}
                alt="Maître tailleur en atelier à Lomé"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-zinc-950/95 border border-[#d4af37]/40 p-4 shadow-xl hidden sm:block">
              <span className="text-xs text-[#d4af37] font-serif font-bold uppercase tracking-widest block">Atelier Lomé</span>
              <span className="text-[11px] text-zinc-400">Entoilage semi-traditionnel & boutonnières main</span>
            </div>
          </div>
        </div>
      </div>

      {/* The 5 Steps Process */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Protocole d'Excellence</span>
          <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold mt-2">
            Les 5 Étapes de Confection Sartoriale
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {ATELIER_STEPS.map((step, idx) => (
            <div
              key={step.step}
              className="bg-[#101014] border border-zinc-800 p-6 flex flex-col justify-between relative group hover:border-[#d4af37]/60 transition-all duration-300"
            >
              <div className="absolute top-4 right-4 font-serif text-3xl font-bold text-zinc-800 group-hover:text-[#d4af37]/30 transition-colors">
                {step.step}
              </div>
              <div className="space-y-3 mt-4">
                <div className="w-8 h-8 rounded-full bg-[#d4af37]/10 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37] text-xs font-bold">
                  {idx + 1}
                </div>
                <h3 className="font-serif text-lg font-bold text-white">
                  {step.title}
                </h3>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Customization Studio (Configurateur de Style) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="bg-[#121217] border border-zinc-800 p-6 sm:p-12">
          <div className="max-w-2xl mb-8">
            <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Studio de Personnalisation</span>
            <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold mt-1">
              Configurez Votre Pièce Unique
            </h2>
            <p className="text-xs sm:text-sm text-zinc-400 font-light mt-2">
              Visualisez les combinaisons stylistiques avant votre venue en atelier.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Options Selector */}
            <div className="lg:col-span-7 space-y-8">
              {/* Option 1: Revers */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-3">
                  1. Style de Revers
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'crante', label: 'Cranté Classique', desc: 'Polyvalent & Business' },
                    { id: 'pointe', label: 'En Pointe (Peak)', desc: 'Audacieux & Présidentiel' },
                    { id: 'chale', label: 'Châle en Soie', desc: 'Smoking & Cérémonie' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedLapel(item.id as any)}
                      className={`p-3 text-left border transition-all ${
                        selectedLapel === item.id
                          ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] text-zinc-500 mt-1">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 2: Boutonnage */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-3">
                  2. Boutonnage & Veste
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: '2-boutons', label: 'Droit 2 Boutons', desc: 'Coupe Milanaise' },
                    { id: 'croise-6', label: 'Croisé 6 Boutons', desc: 'Prestance Majestueuse' },
                    { id: 'smoking-1', label: '1 Bouton Élysée', desc: 'Pureté Gala' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedJacket(item.id as any)}
                      className={`p-3 text-left border transition-all ${
                        selectedJacket === item.id
                          ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] text-zinc-500 mt-1">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Option 3: Doublure */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-3">
                  3. Doublure Intérieure Signature
                </label>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { id: 'soie-or', label: 'Soie Or Impérial', desc: 'Éclat doré soyeux' },
                    { id: 'soie-bordeaux', label: 'Soie Bordeaux', desc: 'Profondeur & noblesse' },
                    { id: 'wax-secret', label: 'Wax Cachemire Secret', desc: 'Touche africaine invisible' }
                  ].map((item) => (
                    <button
                      key={item.id}
                      onClick={() => setSelectedLining(item.id as any)}
                      className={`p-3 text-left border transition-all ${
                        selectedLining === item.id
                          ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                          : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                      }`}
                    >
                      <div className="text-xs font-bold">{item.label}</div>
                      <div className="text-[10px] text-zinc-500 mt-1">{item.desc}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Config Summary Card */}
            <div className="lg:col-span-5 bg-zinc-950 border border-zinc-800 p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between border-b border-zinc-800 pb-4 mb-4">
                  <h4 className="font-serif text-lg font-bold text-white">Votre Fiche Sur-Mesure</h4>
                  <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 bg-[#d4af37]/20 text-[#d4af37] font-semibold">
                    Atelier Lomé
                  </span>
                </div>

                <div className="space-y-3 text-xs">
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span className="text-zinc-500">Revers choisi :</span>
                    <span className="text-white font-medium capitalize">{selectedLapel}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span className="text-zinc-500">Veste & Boutonnage :</span>
                    <span className="text-white font-medium capitalize">{selectedJacket}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span className="text-zinc-500">Doublure intérieure :</span>
                    <span className="text-[#d4af37] font-medium capitalize">{selectedLining}</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span className="text-zinc-500">Nombre d'essayages :</span>
                    <span className="text-white font-medium">3 séances incluses</span>
                  </div>
                  <div className="flex justify-between py-1 border-b border-zinc-900">
                    <span className="text-zinc-500">Boutonnières :</span>
                    <span className="text-white font-medium">Milanaises cousues main</span>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-zinc-800 space-y-3">
                <button
                  onClick={() => onNavigate('appointment')}
                  className="w-full py-3 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-xs uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Calendar className="w-4 h-4" />
                  <span>Confirmer avec mon Maître Tailleur</span>
                </button>
                <p className="text-[11px] text-zinc-500 text-center">
                  Aucun paiement requis en ligne. Rendez-vous de diagnostic gratuit à Lomé.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fabric library cards */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Tissothéque Internationale</span>
          <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold mt-1">
            Les Draps Nobles & Tissus Précieux
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FABRIC_TIERS.map((tier) => (
            <div
              key={tier.id}
              className="bg-[#111115] border border-zinc-800 p-6 space-y-4 hover:border-[#d4af37]/50 transition-colors"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#d4af37] font-semibold tracking-wider uppercase">{tier.origin}</span>
                <span className="text-[11px] text-zinc-500">{tier.weight}</span>
              </div>
              <h3 className="font-serif text-xl font-bold text-white">{tier.name}</h3>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">{tier.desc}</p>
              <div className="pt-2 border-t border-zinc-800/80 flex items-center justify-between text-xs text-zinc-400">
                <span>Délai moyen :</span>
                <span className="text-[#fef08a] font-semibold">{tier.leadTime}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
