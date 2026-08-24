import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Clock, MapPin, CheckCircle2, MessageSquare, Shield } from 'lucide-react';
import { AppointmentData } from '../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: AppointmentData['serviceType'];
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialService = 'sur-mesure'
}) => {
  const [formData, setFormData] = useState<AppointmentData>({
    fullName: '',
    phone: '',
    email: '',
    serviceType: initialService,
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
  };

  const handleSendWhatsApp = () => {
    const serviceLabels = {
      'sur-mesure': 'Costume Sur-Mesure (3 essayages)',
      'conseil-image': 'Conseil en Image & Silhouette',
      'mariage-ceremonie': 'Relooking Cérémonie & Mariage',
      'vip-domicile': 'Consultation VIP Déplacement'
    };

    const locationLabels = {
      'atelier-lome': 'Atelier Privé Relooking Lomé',
      'domicile-lome': 'À mon Domicile / Bureau (Lomé)',
      'sous-region': `Sous-Région (${formData.city || 'Afrique de l’Ouest'})`
    };

    const message = encodeURIComponent(
      `*Demande de Rendez-vous - Relooking Consulting Lomé*\n\n` +
      `*Nom:* ${formData.fullName}\n` +
      `*Téléphone:* ${formData.phone}\n` +
      `*Service:* ${serviceLabels[formData.serviceType]}\n` +
      `*Lieu:* ${locationLabels[formData.location]}\n` +
      `*Date souhaitée:* ${formData.preferredDate || 'À convenir'} à ${formData.preferredTime}\n` +
      (formData.notes ? `*Précisions:* ${formData.notes}\n` : '') +
      `\nMerci de me confirmer la disponibilité du Maître Tailleur.`
    );

    window.open(`https://wa.me/22890000000?text=${message}`, '_blank');
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ duration: 0.35 }}
          className="bg-[#121215] border border-zinc-800 max-w-2xl w-full p-6 sm:p-10 my-8 shadow-2xl relative"
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-6 right-6 p-2 text-zinc-400 hover:text-white transition-colors"
            aria-label="Fermer"
          >
            <X className="w-5 h-5" />
          </button>

          {!isSubmitted ? (
            <>
              <div className="mb-8">
                <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                  CONSULTATION PRIVÉE
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal">
                  Prendre Rendez-vous avec le Maître Tailleur
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 font-light mt-1">
                  Atelier de Lomé ou prise de mesures VIP à domicile / sous-région.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Service type selection */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Type de prestation
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[
                      { id: 'sur-mesure', label: 'Costume Sur-Mesure', desc: '3 essayages inclus' },
                      { id: 'conseil-image', label: 'Conseil en Image', desc: 'Audit garde-robe & style' },
                      { id: 'mariage-ceremonie', label: 'Cérémonie & Mariage', desc: 'Tenues complètes d’apparat' },
                      { id: 'vip-domicile', label: 'Sur-Mesure VIP', desc: 'Déplacement sous-région' }
                    ].map((srv) => (
                      <button
                        type="button"
                        key={srv.id}
                        onClick={() => setFormData({ ...formData, serviceType: srv.id as any })}
                        className={`text-left p-3 border transition-all text-xs ${
                          formData.serviceType === srv.id
                            ? 'border-[#d4af37] bg-[#d4af37]/10 text-white'
                            : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <div className="font-medium text-white">{srv.label}</div>
                        <div className="text-[10px] text-zinc-500">{srv.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Location Selection */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Lieu de prise de mesures
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {[
                      { id: 'atelier-lome', label: 'Atelier Lomé', desc: 'Salon privé climatisé' },
                      { id: 'domicile-lome', label: 'Domicile / Bureau', desc: 'Lomé & environs' },
                      { id: 'sous-region', label: 'Sous-Région', desc: 'Abidjan, Cotonou, Accra...' }
                    ].map((loc) => (
                      <button
                        type="button"
                        key={loc.id}
                        onClick={() => setFormData({ ...formData, location: loc.id as any })}
                        className={`text-left p-3 border transition-all text-xs ${
                          formData.location === loc.id
                            ? 'border-[#d4af37] bg-[#d4af37]/10 text-white'
                            : 'border-zinc-800 bg-zinc-900/50 text-zinc-400 hover:border-zinc-700'
                        }`}
                      >
                        <div className="font-medium text-white">{loc.label}</div>
                        <div className="text-[10px] text-zinc-500">{loc.desc}</div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Personal Info */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5 font-medium">
                      Nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Ex: Mensah Kodjo"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5 font-medium">
                      Numéro WhatsApp / Téléphone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+228 90 00 00 00"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5 font-medium">
                      Date souhaitée
                    </label>
                    <input
                      type="date"
                      value={formData.preferredDate}
                      onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5 font-medium">
                      Créneau horaire
                    </label>
                    <select
                      value={formData.preferredTime}
                      onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                      className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#d4af37]"
                    >
                      <option value="09:00">09h00 - 11h00</option>
                      <option value="11:30">11h30 - 13h30</option>
                      <option value="15:00">15h00 - 17h00</option>
                      <option value="17:30">17h30 - 19h30 (VIP Nocturne)</option>
                    </select>
                  </div>
                </div>

                {/* Notes */}
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 mb-1.5 font-medium">
                    Précisions / Occasion particulière (optionnel)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Ex: Mariage prévu en décembre, besoin d'un costume 3 pièces avec gilet croisé..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full bg-zinc-900 border border-zinc-800 px-4 py-2 text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#d4af37] hover:bg-[#e5c07b] text-black font-semibold text-xs uppercase tracking-widest transition-all duration-300 shadow-lg shadow-[#d4af37]/15 cursor-pointer"
                  >
                    Valider ma demande de consultation
                  </button>
                </div>
              </form>
            </>
          ) : (
            <div className="py-8 text-center">
              <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 className="w-8 h-8 text-[#d4af37]" />
              </div>

              <span className="text-xs font-semibold tracking-[0.25em] text-[#d4af37] uppercase block mb-2">
                DEMANDE ENREGISTRÉE
              </span>
              <h3 className="font-serif text-3xl text-white font-normal mb-3">
                Merci, {formData.fullName || 'Cher Client'}
              </h3>
              <p className="text-zinc-300 text-sm font-light max-w-md mx-auto mb-8 leading-relaxed">
                Notre maître tailleur prendra contact avec vous dans les plus brefs délais pour convenir des détails de votre essayage.
              </p>

              <div className="p-4 bg-zinc-900 border border-zinc-800 text-left text-xs space-y-2 max-w-md mx-auto mb-8 text-zinc-300">
                <div className="flex justify-between">
                  <span className="text-zinc-500">Service :</span>
                  <span className="font-medium text-white">{formData.serviceType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">Lieu :</span>
                  <span className="font-medium text-white">{formData.location}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-500">WhatsApp :</span>
                  <span className="font-medium text-white">{formData.phone}</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={handleSendWhatsApp}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 bg-[#25D366] text-white font-semibold text-xs uppercase tracking-wider hover:bg-[#1ebe5d] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Envoyer la confirmation par WhatsApp</span>
                </button>

                <button
                  onClick={onClose}
                  className="w-full sm:w-auto px-6 py-3.5 bg-zinc-800 hover:bg-zinc-700 text-white text-xs uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
