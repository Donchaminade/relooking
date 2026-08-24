import React from 'react';
import { motion } from 'motion/react';
import { 
  Crown, Sparkles, Check, Heart, Briefcase, 
  MapPin, Clock, Calendar, ArrowRight, UserCheck, Shield 
} from 'lucide-react';
import { PageId } from '../types';
import { CONSULTATION_BG } from '../data/mockData';

interface ImageConsultingPageProps {
  onNavigate: (page: PageId) => void;
  onOpenQuiz: () => void;
  onOpenAppointmentModal: () => void;
}

export const ImageConsultingPage: React.FC<ImageConsultingPageProps> = ({
  onNavigate,
  onOpenQuiz,
  onOpenAppointmentModal
}) => {
  const PACKAGES = [
    {
      id: 'mariage',
      badge: 'Le Plus Demandé',
      title: 'Pack Marié d’Exception & Cortège',
      target: 'Futurs Mariés, Témoins & Pères de Mariés',
      priceFCFA: 'Sur devis personnalisé',
      description: 'L’assurance d’un mariage inoubliable avec un costume d’apparat taillé sur-mesure, en harmonie chromatique totale avec la mariée.',
      features: [
        'Costume 3 pièces ou Smoking de prestige sur-mesure',
        'Harmonisation avec la robe et le thème du mariage',
        'Chemise coton d’Égypte à boutons nacre & pochette soie',
        'Ajustement des tenues du cortège et témoins',
        'Option présence du tailleur pour l’habillage le jour J'
      ],
      cta: 'Réserver pour mon Mariage'
    },
    {
      id: 'executive',
      badge: 'Haute Direction',
      title: 'Pack Dirigeant & Sommets Internationaux',
      target: 'PDG, Ministres, Diplomates & Conférenciers',
      priceFCFA: 'Consultation stratégique',
      description: 'Construisez une autorité naturelle et imposez le respect dès votre entrée dans les conseils d’administration et forums mondiaux.',
      features: [
        'Audit de garde-robe et diagnostic morphologique',
        'Conception de 3 à 5 costumes d’affaires coordonnés',
        'Sélection de cravates 7 plis et souliers patinés',
        'Conseils posture, accessoires et codes vestimentaires diplomatiques',
        'Livraison prioritaire express sous-région'
      ],
      cta: 'Consulter notre Conseiller en Image'
    },
    {
      id: 'colorimetrie',
      badge: 'Diagnostic Signature',
      title: 'Bilan Morphologie & Colorimétrie',
      target: 'Hommes en quête de renouveau vestimentaire',
      priceFCFA: 'Séance privée 2h',
      description: 'Identifiez avec précision les teintes, les coupes et les proportions qui subliment votre teint et votre stature.',
      features: [
        'Test des foulards de couleurs sous lumière neutre',
        'Détermination de votre saison et contraste chromatique',
        'Fiche de style personnalisée remise en fin de séance',
        'Guide d’achat et astuces pour affiner la silhouette',
        'Remise de 15% sur votre première commande sur-mesure'
      ],
      cta: 'Prendre Rendez-vous Bilan'
    },
    {
      id: 'vip-domicile',
      badge: 'Conciergerie Privée',
      title: 'Service VIP à Domicile & Suite d’Hôtel',
      target: 'Personnalités & Voyageurs d’Affaires',
      priceFCFA: 'Lomé & Sous-Région',
      description: 'Notre Maître Tailleur se déplace en toute discrétion dans votre résidence privée ou suite à Lomé, Cotonou, Abidjan.',
      features: [
        'Déplacement avec échantillons de draps de luxe',
        'Prise de mesures complète en toute intimité',
        'Séances d’essayages intermédiaires sur votre lieu de séjour',
        'Livraison de vos tenues sous housse cuir avec repassage vapeur',
        'Discrétion et confidentialité absolues garanties'
      ],
      cta: 'Demander un Déplacement VIP'
    }
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] pt-10 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs uppercase tracking-widest font-semibold">
            <Crown className="w-3.5 h-3.5" />
            <span>Conseil en Image & Cérémonies VIP</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            L'Élégance Stratégique pour <span className="text-[#d4af37] italic font-serif">Moments Décisifs</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            Plus qu'un vêtement, votre allure est un levier d'autorité, d'assurance et d'émotion. 
            Découvrez nos programmes d'accompagnement sur-mesure pour mariages, sommets et leadership.
          </p>
        </div>
      </div>

      {/* Style Quiz Prompt Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="bg-gradient-to-r from-zinc-950 via-[#181820] to-zinc-950 border border-zinc-800 p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-xs text-[#d4af37] font-semibold uppercase tracking-widest flex items-center justify-center md:justify-start gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              Diagnostic Express en 2 Minutes
            </span>
            <h3 className="font-serif text-xl sm:text-2xl font-bold text-white">
              Quel costume et quelle coupe correspondent exactement à votre profil ?
            </h3>
            <p className="text-xs text-zinc-400 font-light">
              Répondez à 3 questions rapides pour recevoir votre recommandation stylistique instantanée.
            </p>
          </div>
          <button
            onClick={onOpenQuiz}
            className="px-6 py-3.5 bg-[#d4af37] hover:bg-[#e5c07b] text-black text-xs uppercase tracking-wider font-bold transition-all shadow-lg shrink-0 cursor-pointer"
          >
            Lancer le Test de Style
          </button>
        </div>
      </div>

      {/* Packages Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">Nos Formules d'Accompagnement</span>
          <h2 className="font-serif text-2xl sm:text-4xl text-white font-bold mt-1">
            Programmes & Expériences Privatisées
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className="bg-[#101014] border border-zinc-800 p-8 flex flex-col justify-between hover:border-[#d4af37]/60 transition-all duration-300 relative group"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="px-2.5 py-1 bg-[#d4af37]/15 border border-[#d4af37]/30 text-[#d4af37] text-[10px] uppercase font-bold tracking-wider">
                    {pkg.badge}
                  </span>
                  <span className="text-xs text-zinc-400 font-medium">
                    {pkg.target}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-white group-hover:text-[#f3e5ab] transition-colors">
                  {pkg.title}
                </h3>
                <p className="text-xs text-zinc-400 font-light mt-3 leading-relaxed">
                  {pkg.description}
                </p>

                {/* Features list */}
                <div className="mt-6 pt-6 border-t border-zinc-900 space-y-3">
                  {pkg.features.map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-6 border-t border-zinc-800/80 flex items-center justify-between gap-4">
                <span className="text-xs font-serif text-[#fef08a] font-semibold">
                  {pkg.priceFCFA}
                </span>

                <button
                  onClick={() => onNavigate('appointment')}
                  className="px-4 py-2.5 bg-zinc-900 border border-zinc-700 hover:border-[#d4af37] hover:bg-[#d4af37] hover:text-black text-white text-xs font-semibold uppercase tracking-wider transition-all duration-300 cursor-pointer"
                >
                  {pkg.cta}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Diplomatic & Groom Authority Quote */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-zinc-950 border border-zinc-800/80 p-10 sm:p-14">
        <Crown className="w-8 h-8 text-[#d4af37] mx-auto mb-4 opacity-80" />
        <blockquote className="font-serif text-lg sm:text-2xl text-zinc-200 italic leading-relaxed">
          « L'homme moderne ne s'habille pas pour suivre une mode passagère. 
          Il s'habille pour honorer ses pairs, inspirer ses équipes et affirmer son héritage. »
        </blockquote>
        <div className="mt-6 text-xs uppercase tracking-widest text-[#d4af37] font-semibold">
          Direction Artistique — Relooking Consulting Lomé
        </div>
      </div>
    </div>
  );
};
