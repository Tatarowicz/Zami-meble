import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight, ShieldCheck, Ruler, Wrench } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-primary text-white">
      <div className="absolute inset-0 z-0 opacity-40">
        <img
          src="/assets/aistudio/59B4ECAF-0FE6-40C5-90AD-0EDDA6B49AA8_4de2411b.webp"
          alt="ZAMI Meble na wymiar"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-24 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center space-x-2 bg-accent/20 border border-accent/40 px-4 py-1.5 rounded-full text-accent text-xs uppercase tracking-[0.2em] font-semibold mb-6">
            <span>Meble dla każdego • 20 lat doświadczenia</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif leading-[1.1] mb-6">
            Meble na wymiar, <br />
            <span className="italic text-accent">stworzone dla Ciebie.</span>
          </h1>

          <p className="text-lg md:text-xl font-light text-gray-300 mb-10 max-w-2xl leading-relaxed">
            Zespół doświadczonych ludzi z branży stolarskiej. Projektujemy, produkujemy i montujemy kuchnie, szafy oraz zabudowy najwyższej jakości – bez podwykonawców.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-16">
            <a href="#kontakt" className="btn-primary flex items-center justify-center group">
              Skontaktuj się z nami
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" size={18} />
            </a>
            <a href="#realizacje" className="btn-outline border-white text-white hover:bg-white hover:text-primary flex items-center justify-center">
              Nasze projekty
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8 border-t border-white/15">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-accent/20 rounded text-accent">
                <ShieldCheck size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider">Własna produkcja</h4>
                <p className="text-xs text-gray-400">Profesjonalny warsztat stolarski</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-accent/20 rounded text-accent">
                <Ruler size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider">Wizualizacja 3D</h4>
                <p className="text-xs text-gray-400">Dokładny projekt przed wykonaniem</p>
              </div>
            </div>

            <div className="flex items-center space-x-3">
              <div className="p-2.5 bg-accent/20 rounded text-accent">
                <Wrench size={24} />
              </div>
              <div>
                <h4 className="text-sm font-semibold uppercase tracking-wider">Montaż bez pośredników</h4>
                <p className="text-xs text-gray-400">Nasi wykwalifikowani monterzy</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
