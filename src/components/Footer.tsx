import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  MapPin, Phone, Mail, Clock, ArrowUp, Sparkles, Check, 
  Scissors, Crown, Building2, Calendar, ShoppingBag, Send 
} from 'lucide-react';
import { PageId } from '../types';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenQuiz: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenQuiz
}) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setTimeout(() => setSubscribed(false), 4500);
      setEmail('');
    }
  };

  const handleNav = (page: PageId) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#050507] border-t border-zinc-800/80 text-zinc-400 text-sm">
      {/* Top Banner with VIP Concierge Access */}
      <div className="border-b border-zinc-900 bg-zinc-950/80 py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5 text-[#d4af37]" />
            </div>
            <div>
              <h4 className="font-serif text-lg text-white font-medium">
                Accompagnement VIP Privé & Séances sur Rendez-vous
              </h4>
              <p className="text-xs text-zinc-400 font-light">
                Consultation morphologique, choix des tissus d'Italie et 3 essayages sur-mesure à Lomé.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => handleNav('appointment')}
              className="px-6 py-3 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Prendre Rendez-vous
            </button>
            <button
              onClick={onOpenQuiz}
              className="px-5 py-3 bg-zinc-900 border border-zinc-800 hover:border-[#d4af37] text-zinc-300 hover:text-white text-xs uppercase tracking-wider transition-colors cursor-pointer"
            >
              Diagnostic Style
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 sm:gap-12">
          {/* Brand Col with Official Social Media Badges */}
          <div className="lg:col-span-4 space-y-5">
            <button 
              onClick={() => handleNav('home')} 
              className="text-left flex flex-col group focus:outline-none"
            >
              <span className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-white group-hover:text-[#f3e5ab] transition-colors leading-none">
                RELOOKING
              </span>
              <span className="text-[#d4af37] font-light italic font-serif text-base sm:text-lg tracking-wider -mt-0.5 group-hover:text-[#fef08a] transition-colors">
                Consulting
              </span>
              <span className="block text-[10px] tracking-[0.28em] text-zinc-500 uppercase mt-1.5">
                Lomé · Togo · Fondée en 2015
              </span>
            </button>

            <p className="text-xs sm:text-sm text-zinc-400 font-light leading-relaxed max-w-sm">
              Maison de haute couture masculine et conseil en image de référence à Lomé. 
              Costumes trois-pièces sur-mesure, étoffes nobles d’Europe et d’Afrique pour hommes d'influence.
            </p>

            {/* Official Social Media Channels */}
            <div className="pt-2 space-y-2.5">
              <span className="text-[11px] uppercase tracking-widest text-[#d4af37] font-semibold block">
                Canaux Officiels & Réseaux Sociaux
              </span>
              <div className="flex flex-wrap items-center gap-3">
                {/* Official Instagram */}
                <a
                  href="https://instagram.com/relookingconsulting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 py-2 bg-zinc-900/90 border border-zinc-800 hover:border-[#E1306C] text-zinc-300 hover:text-white transition-all shadow-sm"
                  title="Instagram Officiel (30K Followers)"
                >
                  <svg className="w-4 h-4 text-[#E1306C] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                  </svg>
                  <span className="text-xs font-semibold">Instagram</span>
                  <span className="text-[10px] text-zinc-500 font-mono">30K</span>
                </a>

                {/* Official TikTok */}
                <a
                  href="https://tiktok.com/@relookingconsulting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 py-2 bg-zinc-900/90 border border-zinc-800 hover:border-[#00f2fe] text-zinc-300 hover:text-white transition-all shadow-sm"
                  title="TikTok Officiel (@relookingconsulting)"
                >
                  <svg className="w-4 h-4 text-[#00f2fe] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .594.044.88.13V9.4a6.33 6.33 0 0 0-.88-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 6.34 6.34c3.5 0 6.34-2.84 6.34-6.34V9.05a8.28 8.28 0 0 0 4.77 1.52V7.12a4.85 4.85 0 0 1-1-.43z"/>
                  </svg>
                  <span className="text-xs font-semibold">TikTok</span>
                  <span className="text-[10px] text-zinc-500 font-mono">Vidéos</span>
                </a>

                {/* Official WhatsApp */}
                <a
                  href="https://wa.me/22890000000?text=Bonjour%20Relooking%20Consulting%2C%20je%20souhaite%20des%20informations%20sur%20vos%20cr%C3%A9ations."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 py-2 bg-zinc-900/90 border border-zinc-800 hover:border-[#25D366] text-zinc-300 hover:text-white transition-all shadow-sm"
                  title="WhatsApp Concierge Direct"
                >
                  <svg className="w-4 h-4 text-[#25D366] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
                  </svg>
                  <span className="text-xs font-semibold">WhatsApp</span>
                  <span className="text-[10px] text-[#25D366] font-mono">En ligne</span>
                </a>

                {/* Official Facebook */}
                <a
                  href="https://facebook.com/relookingconsulting"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 px-3 py-2 bg-zinc-900/90 border border-zinc-800 hover:border-[#1877F2] text-zinc-300 hover:text-white transition-all shadow-sm"
                  title="Facebook Officiel (213K Likes)"
                >
                  <svg className="w-4 h-4 text-[#1877F2] group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  <span className="text-xs font-semibold">Facebook</span>
                  <span className="text-[10px] text-zinc-500 font-mono">213K</span>
                </a>
              </div>
            </div>
          </div>

          {/* Navigation Screens Col */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-widest text-white font-medium">
              Navigation Écrans
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button onClick={() => handleNav('home')} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Accueil</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('collections')} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Collections & Vestiaire</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('bespoke')} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Le Sur-Mesure & Atelier</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('image-consulting')} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Conseil en Image & Mariages</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('la-maison')} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>La Maison (Depuis 2015)</span>
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('appointment')} className="hover:text-[#d4af37] transition-colors flex items-center gap-1.5 cursor-pointer">
                  <span>Prendre Rendez-vous</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Collections Highlights */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-widest text-white font-medium">
              Vestiaire Sartorial
            </h4>
            <ul className="space-y-2.5 text-xs text-zinc-400">
              <li>
                <button onClick={() => handleNav('collections')} className="hover:text-[#d4af37] transition-colors text-left cursor-pointer">
                  Costumes 3 Pièces Laine Super 150s
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('collections')} className="hover:text-[#d4af37] transition-colors text-left cursor-pointer">
                  Chemises Coton Égyptien Giza 87
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('collections')} className="hover:text-[#d4af37] transition-colors text-left cursor-pointer">
                  Cravates Soie Jacquard & 7-Plis
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('collections')} className="hover:text-[#d4af37] transition-colors text-left cursor-pointer">
                  Souliers Richelieu & Derbies Patinés
                </button>
              </li>
              <li>
                <button onClick={() => handleNav('collections')} className="hover:text-[#d4af37] transition-colors text-left cursor-pointer">
                  Vestes Wax Prestige Haute Couture
                </button>
              </li>
            </ul>
          </div>

          {/* Workshop & Contact Address */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-serif text-sm uppercase tracking-widest text-white font-medium">
              Atelier Lomé
            </h4>
            <ul className="space-y-3 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Boulevard du 13 Janvier / Tokoin, Lomé, Togo</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                <a href="tel:+22890000000" className="hover:text-white transition-colors">+228 90 00 00 00</a>
              </li>
              <li className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>Lun - Sam : 08h30 - 19h30<br />(Dimanche sur rendez-vous VIP)</span>
              </li>
            </ul>

            {/* Newsletter input */}
            <form onSubmit={handleSubscribe} className="pt-2">
              <label className="block text-[11px] text-zinc-400 mb-1.5 uppercase tracking-wider">
                Lettre Confidentielle de Style
              </label>
              <div className="flex items-center">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Votre adresse email..."
                  className="bg-zinc-900 border border-zinc-800 px-3 py-2 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] w-full"
                />
                <button
                  type="submit"
                  aria-label="S'inscrire à la lettre confidentielle"
                  className="px-3 py-2 bg-[#d4af37] hover:bg-[#e5c07b] text-black text-xs font-bold transition-colors shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <div className="flex items-center gap-1 text-[11px] text-[#fef08a] mt-1.5">
                  <Check className="w-3 h-3 text-[#d4af37]" />
                  <span>Merci, votre invitation a été envoyée !</span>
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Sub-row */}
        <div className="mt-16 pt-8 border-t border-zinc-900 flex flex-col md:flex-row items-center justify-between gap-6 text-xs text-zinc-500">
          <div>
            © 2015 - 2026 Relooking Consulting. Tous droits réservés. Haute Couture & Sur-mesure Lomé.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 text-zinc-400 hover:text-[#d4af37] transition-colors cursor-pointer"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
