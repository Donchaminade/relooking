import React from 'react';
import { motion } from 'motion/react';
import { MessageSquare, Calendar, MapPin, Phone, ShieldCheck } from 'lucide-react';
import { CONSULTATION_BG } from '../data/mockData';

interface AppointmentSectionProps {
  onOpenAppointment: () => void;
}

export const AppointmentSection: React.FC<AppointmentSectionProps> = ({
  onOpenAppointment
}) => {
  return (
    <section id="rendez-vous" className="relative py-28 sm:py-36 bg-[#09090b] text-white overflow-hidden border-t border-zinc-900">
      {/* Ambient background with golden radial warmth matching Screenshot Page 7 */}
      <div className="absolute inset-0 z-0">
        <img
          src={CONSULTATION_BG}
          alt="Consultation Salon Privé Lomé"
          className="w-full h-full object-cover opacity-25 filter grayscale contrast-125"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#09090b] via-[#09090b]/80 to-[#09090b]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#d4af37]/10 rounded-full blur-[140px] pointer-events-none" />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Subtitle matching Screenshot Page 7 */}
        <motion.span
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-xs font-semibold tracking-[0.3em] text-[#d4af37] uppercase block mb-4"
        >
          RENDEZ-VOUS
        </motion.span>

        {/* Heading matching Screenshot Page 7 */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="font-serif text-3xl sm:text-5xl md:text-6xl font-normal tracking-tight text-white mb-6 sm:mb-8 leading-[1.15]"
        >
          Votre prochain relook <br />
          <span className="italic font-light text-[#f3e5ab]">commence par une conversation</span>
        </motion.h2>

        {/* Description matching Screenshot Page 7 */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.25 }}
          className="text-base sm:text-lg text-zinc-300 font-light max-w-2xl mx-auto mb-10 sm:mb-12 leading-relaxed"
        >
          Prise de mesures en atelier ou à domicile, sur Lomé et partout dans la sous-région.
        </motion.p>

        {/* Button matching Screenshot Page 7 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={onOpenAppointment}
            className="w-full sm:w-auto px-10 py-4 bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#d4af37] text-black font-semibold text-xs sm:text-sm uppercase tracking-widest shadow-xl shadow-[#d4af37]/20 hover:shadow-[#d4af37]/40 transition-all duration-300 cursor-pointer"
          >
            NOUS CONTACTER
          </motion.button>

          <a
            href="https://wa.me/22890000000?text=Bonjour%20Relooking%20Consulting%2C%20je%20souhaite%20r%C3%A9server%20une%20consultation%20sur-mesure"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-4 bg-black/60 hover:bg-zinc-900 border border-zinc-800 text-zinc-300 hover:text-white text-xs sm:text-sm uppercase tracking-widest transition-colors cursor-pointer"
          >
            <MessageSquare className="w-4 h-4 text-[#25D366]" />
            <span>WhatsApp Direct</span>
          </a>
        </motion.div>

        {/* Sub text reassurance */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-zinc-500">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#d4af37]" />
            Accompagnement Confidentiel
          </span>
          <span>•</span>
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
            Lomé, Togo & Déplacements VIP
          </span>
        </div>
      </div>
    </section>
  );
};
