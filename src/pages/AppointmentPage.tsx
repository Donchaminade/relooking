import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, Clock, MapPin, Phone, Mail, MessageSquare, 
  Check, Sparkles, Scissors, Crown, ShieldCheck, ChevronRight, HelpCircle 
} from 'lucide-react';
import { PageId, AppointmentData } from '../types';

interface AppointmentPageProps {
  onNavigate: (page: PageId) => void;
}

export const AppointmentPage: React.FC<AppointmentPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<AppointmentData>({
    fullName: '',
    phone: '',
    email: '',
    serviceType: 'sur-mesure',
    location: 'atelier-lome',
    city: 'Lomé',
    preferredDate: '',
    preferredTime: '10:00',
    notes: ''
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);

    // Build WhatsApp message
    const serviceLabel = {
      'sur-mesure': 'Costume & Confection Sur-Mesure',
      'conseil-image': 'Conseil en Image & Diagnostic',
      'mariage-ceremonie': 'Pack Mariage & Cérémonie VIP',
      'vip-domicile': 'Service VIP à Domicile / Hôtel'
    }[formData.serviceType];

    const locationLabel = {
      'atelier-lome': 'Atelier de Lomé (Bd du 13 Janvier)',
      'domicile-lome': 'Visite privée à mon domicile / hôtel (Lomé)',
      'sous-region': `Sous-région (${formData.city || 'Hors Lomé'})`
    }[formData.location];

    const message = `Bonjour Relooking Consulting Lomé,\n\nJe souhaite confirmer une séance privée :\n- *Nom* : ${formData.fullName}\n- *Service* : ${serviceLabel}\n- *Lieu* : ${locationLabel}\n- *Date souhaitée* : ${formData.preferredDate || 'Dès que possible'} à ${formData.preferredTime}\n- *Téléphone* : ${formData.phone}\n${formData.notes ? `- *Projet* : ${formData.notes}` : ''}\n\nMerci de me confirmer la disponibilité du Maître Tailleur.`;

    const encoded = encodeURIComponent(message);
    const waUrl = `https://wa.me/22890000000?text=${encoded}`;

    // Open WhatsApp after a short delightful delay
    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 1200);
  };

  const FAQS = [
    {
      q: 'Comment se déroule la première consultation ?',
      a: 'Nous commençons par un échange détendu autour d’un café pour comprendre votre besoin, votre morphologie et vos préférences de confort. Nous prenons ensuite vos mesures et sélectionnons les étoffes.'
    },
    {
      q: 'Combien de temps à l’avance faut-il réserver pour un mariage ?',
      a: 'Pour un mariage ou une grande cérémonie, nous recommandons de nous contacter 3 à 6 semaines avant l’événement afin de réaliser les 3 essayages d’ajustement en toute sérénité.'
    },
    {
      q: 'La première consultation de diagnostic est-elle payante ?',
      a: 'Non, l’accueil, le diagnostic silhouette et la présentation des tissus à l’Atelier de Lomé sont entièrement gratuits et sans engagement.'
    },
    {
      q: 'Livrez-vous et vous déplacez-vous hors du Togo ?',
      a: 'Oui, nous habillons régulièrement des personnalités à Cotonou, Abidjan, Accra et Dakar avec expédition sécurisée ou déplacement VIP sur devis.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-[#f4f4f5] pt-10 pb-24">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#d4af37]/10 border border-[#d4af37]/30 text-[#d4af37] text-xs uppercase tracking-widest font-semibold">
            <Calendar className="w-3.5 h-3.5" />
            <span>Conciergerie Privée & Rendez-vous</span>
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Réservez Votre <span className="text-[#d4af37] italic font-serif">Consultation Privée</span>
          </h1>
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            Profitez d'un accueil personnalisé à l'Atelier de Lomé ou dans votre résidence privée. 
            Prise de mesures au millimètre, sélection de draps italiens et conseils d'experts.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Booking Form */}
          <div className="lg:col-span-7 bg-[#101014] border border-zinc-800 p-6 sm:p-10 relative">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12 space-y-6"
                >
                  <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 border border-[#d4af37] text-[#d4af37] flex items-center justify-center mx-auto">
                    <Check className="w-8 h-8" />
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
                      Demande Enregistrée avec Succès
                    </h3>
                    <p className="text-sm text-zinc-300 max-w-md mx-auto font-light">
                      Merci <span className="text-[#d4af37] font-semibold">{formData.fullName}</span>. 
                      Notre conciergerie vous redirige vers WhatsApp pour validation instantanée de votre créneau.
                    </p>
                  </div>

                  <div className="p-4 bg-zinc-950 border border-zinc-800 text-left max-w-md mx-auto text-xs space-y-2">
                    <div className="flex justify-between text-zinc-400">
                      <span>Service :</span>
                      <span className="text-white font-medium capitalize">{formData.serviceType}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Lieu :</span>
                      <span className="text-white font-medium capitalize">{formData.location}</span>
                    </div>
                    <div className="flex justify-between text-zinc-400">
                      <span>Heure :</span>
                      <span className="text-[#d4af37] font-medium">{formData.preferredTime}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-6 py-2.5 bg-zinc-900 border border-zinc-700 text-xs text-zinc-300 hover:text-white uppercase tracking-wider transition-colors"
                  >
                    Modifier la demande
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Service Selection */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-3">
                      1. Prestation Souhaitée
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'sur-mesure', label: 'Costume Sur-Mesure', desc: 'Prise de mesures & 3 essayages', icon: Scissors },
                        { id: 'mariage-ceremonie', label: 'Mariage & Cérémonie', desc: 'Pack Marié, Cortège & Gala', icon: Crown },
                        { id: 'conseil-image', label: 'Conseil en Image', desc: 'Morphologie & Colorimétrie', icon: Sparkles },
                        { id: 'vip-domicile', label: 'Visite VIP Privée', desc: 'À votre domicile ou hôtel', icon: ShieldCheck }
                      ].map((srv) => {
                        const Icon = srv.icon;
                        const isSelected = formData.serviceType === srv.id;
                        return (
                          <button
                            type="button"
                            key={srv.id}
                            onClick={() => setFormData({ ...formData, serviceType: srv.id as any })}
                            className={`p-3.5 text-left border transition-all flex items-start gap-3 ${
                              isSelected
                                ? 'bg-[#d4af37]/15 border-[#d4af37] text-white shadow-sm'
                                : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                            }`}
                          >
                            <Icon className={`w-4 h-4 mt-0.5 ${isSelected ? 'text-[#d4af37]' : 'text-zinc-500'}`} />
                            <div>
                              <div className="text-xs font-bold text-white">{srv.label}</div>
                              <div className="text-[10px] text-zinc-400 mt-0.5">{srv.desc}</div>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Location Selector */}
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-3">
                      2. Lieu de Consultation
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {[
                        { id: 'atelier-lome', label: 'Atelier Lomé', desc: 'Tokoin / Bd 13 Janvier' },
                        { id: 'domicile-lome', label: 'Mon Domicile (Lomé)', desc: 'Déplacement VIP privé' },
                        { id: 'sous-region', label: 'Sous-Région', desc: 'Cotonou, Abidjan, etc.' }
                      ].map((loc) => (
                        <button
                          type="button"
                          key={loc.id}
                          onClick={() => setFormData({ ...formData, location: loc.id as any })}
                          className={`p-3 text-left border transition-all ${
                            formData.location === loc.id
                              ? 'bg-[#d4af37]/15 border-[#d4af37] text-white'
                              : 'bg-zinc-900/60 border-zinc-800 text-zinc-400 hover:text-zinc-200'
                          }`}
                        >
                          <div className="text-xs font-bold">{loc.label}</div>
                          <div className="text-[10px] text-zinc-500 mt-1">{loc.desc}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Date & Time Slot */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-2">
                        3. Date Souhaitée
                      </label>
                      <input
                        type="date"
                        value={formData.preferredDate}
                        onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold mb-2">
                        Créneau Horaire
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                        aria-label="Créneau horaire de rendez-vous"
                        className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-[#d4af37]"
                      >
                        <option value="09:00">09:00 - Matinée calme</option>
                        <option value="11:00">11:00 - Fin de matinée</option>
                        <option value="14:30">14:30 - Début d'après-midi</option>
                        <option value="17:00">17:00 - Fin d'après-midi</option>
                        <option value="18:30">18:30 - Nocturne après le bureau</option>
                      </select>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="space-y-4 pt-2">
                    <label className="block text-xs uppercase tracking-wider text-zinc-300 font-semibold">
                      4. Vos Coordonnées
                    </label>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          required
                          placeholder="Nom complet & Titre *"
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>

                      <div>
                        <input
                          type="tel"
                          required
                          placeholder="Numéro WhatsApp / Téléphone *"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className="w-full bg-zinc-900 border border-zinc-800 px-3.5 py-2.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37]"
                        />
                      </div>
                    </div>

                    <div>
                      <textarea
                        rows={3}
                        placeholder="Précisions sur votre projet (date de mariage, événement, préférences de tissu...)"
                        value={formData.notes}
                        onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                        className="w-full bg-zinc-900 border border-zinc-800 p-3.5 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-[#d4af37] resize-none"
                      />
                    </div>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-bold text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-lg shadow-[#d4af37]/20 cursor-pointer"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Confirmer ma Consultation avec le Tailleur</span>
                  </button>
                  <p className="text-[11px] text-zinc-500 text-center">
                    Validation instantanée par WhatsApp ou appel direct selon votre convenance.
                  </p>
                </form>
              )}
            </AnimatePresence>
          </div>

          {/* Right Column: Contact Details, Map & Hotline */}
          <div className="lg:col-span-5 space-y-8">
            {/* Atelier Info Card */}
            <div className="bg-[#121217] border border-zinc-800 p-6 sm:p-8 space-y-6">
              <div className="flex items-center gap-3 border-b border-zinc-800 pb-4">
                <div className="w-10 h-10 rounded-full bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-serif text-lg font-bold text-white">Atelier Principal Lomé</h3>
                  <span className="text-[11px] text-zinc-400">Quartier Tokoin / Bd du 13 Janvier</span>
                </div>
              </div>

              <div className="space-y-4 text-xs">
                <div className="flex items-start gap-3 text-zinc-300">
                  <MapPin className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <span>Boulevard du 13 Janvier, Face Station Total, Lomé, Togo</span>
                </div>

                <div className="flex items-center gap-3 text-zinc-300">
                  <Phone className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <a href="tel:+22890000000" className="hover:text-[#d4af37] transition-colors">+228 90 00 00 00 / +228 91 00 00 00</a>
                </div>

                <div className="flex items-center gap-3 text-zinc-300">
                  <MessageSquare className="w-4 h-4 text-[#25D366] shrink-0" />
                  <a 
                    href="https://wa.me/22890000000?text=Bonjour%20Relooking%20Consulting%2C%20je%20souhaite%20prendre%20rendez-vous."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#25D366] hover:underline font-medium"
                  >
                    WhatsApp Direct Concierge (24/7)
                  </a>
                </div>

                <div className="flex items-start gap-3 text-zinc-300">
                  <Clock className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                  <div>
                    <span className="block font-medium text-white">Horaires d'Ouverture :</span>
                    <span className="text-zinc-400">Lundi au Samedi : 08h30 - 19h30</span>
                    <span className="block text-zinc-500 text-[10px] mt-0.5">Dimanche : Sur rendez-vous VIP uniquement</span>
                  </div>
                </div>
              </div>

              {/* Direct Call Button */}
              <div className="pt-4 border-t border-zinc-800">
                <a
                  href="tel:+22890000000"
                  className="w-full py-3 bg-zinc-900 border border-zinc-700 hover:border-[#d4af37] text-zinc-200 hover:text-white text-xs uppercase tracking-wider font-semibold flex items-center justify-center gap-2 transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#d4af37]" />
                  <span>Appeler la Ligne Directe</span>
                </a>
              </div>
            </div>

            {/* FAQ Accordion */}
            <div className="bg-zinc-950 border border-zinc-800/80 p-6 space-y-4">
              <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#d4af37] font-semibold mb-2">
                <HelpCircle className="w-4 h-4" />
                <span>Questions Fréquentes</span>
              </div>

              <div className="space-y-3">
                {FAQS.map((faq, idx) => (
                  <div key={idx} className="border-b border-zinc-900 pb-3">
                    <div className="text-xs font-semibold text-zinc-200 mb-1">
                      {faq.q}
                    </div>
                    <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                      {faq.a}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
