import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  return (
    <section id="kontakt" className="section-padding bg-primary text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-accent mb-4 block">
            Skontaktuj się z nami
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Jesteśmy do Twojej dyspozycji</h2>
          <p className="text-gray-300 font-light">
            Masz pytania dotyczące projektu mebli na wymiar, pomiaru lub wyceny? Zapraszamy do bezpośredniego kontaktu telefonicznego lub mailowego.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-white/5 p-8 border border-white/10 rounded flex flex-col items-center text-center group hover:border-accent transition-colors"
          >
            <div className="w-14 h-14 bg-accent/20 flex items-center justify-center text-accent rounded-full mb-6">
              <Phone size={24} />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-2">Zadzwoń do nas</h3>
            <a href="tel:730915204" className="text-xl font-serif hover:text-accent transition-colors">
              730 915 204
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-white/5 p-8 border border-white/10 rounded flex flex-col items-center text-center group hover:border-accent transition-colors"
          >
            <div className="w-14 h-14 bg-accent/20 flex items-center justify-center text-accent rounded-full mb-6">
              <Mail size={24} />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-2">Napisz e-mail</h3>
            <a href="mailto:MICHAL.ZASEPA@ZAMI.COM.PL" className="text-xs sm:text-sm font-serif hover:text-accent transition-colors whitespace-nowrap">
              MICHAL.ZASEPA@ZAMI.COM.PL
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="bg-white/5 p-8 border border-white/10 rounded flex flex-col items-center text-center group hover:border-accent transition-colors"
          >
            <div className="w-14 h-14 bg-accent/20 flex items-center justify-center text-accent rounded-full mb-6">
              <MapPin size={24} />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-2">Adres warsztatu</h3>
            <p className="text-lg font-serif">
              Kościelna 86, 42-282 Kruszyna
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="bg-white/5 p-8 border border-white/10 rounded flex flex-col items-center text-center group hover:border-accent transition-colors"
          >
            <div className="w-14 h-14 bg-accent/20 flex items-center justify-center text-accent rounded-full mb-6">
              <Clock size={24} />
            </div>
            <h3 className="text-xs uppercase tracking-widest text-white/50 mb-2">Godziny otwarcia</h3>
            <p className="text-lg font-serif">
              Pon - Pt: 8:00 - 18:00
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
