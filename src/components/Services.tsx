import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Layout, Table, Box, Sparkles } from 'lucide-react';

const services = [
  {
    title: 'Kuchnie na wymiar i na zamówienie',
    description: 'Projektujemy i wykonujemy kompleksowe meble kuchenne na zamówienie, które łączą niesamowitą estetykę z ergonomicznym wykorzystaniem przestrzeni. W naszej ofercie znajdziesz nowoczesne szafki kuchenne, funkcjonalne regały kuchenne, wyspy kuchenne oraz całościowe zabudowy kuchenne dopasowane do każdego wnętrza. Stawiamy na trwałe materiały odporne na wilgoć i uszkodzenia, markowe okucia oraz idealne spasowanie każdego elementu.',
    icon: Utensils,
  },
  {
    title: 'Szafy i Garderoby na wymiar',
    description: 'Tworzymy szafy przesuwne, szafy wnękowe oraz dedykowane garderoby, które pozwalają na perfekcyjną organizację ubrań i akcesoriów. Każdy projekt optymalizuje dostępną przestrzeń, oferując nowoczesne systemy drzwi przesuwnych, wysuwane szuflady, półki oraz nastrojowe oświetlenie LED, które nadaje wnętrzu ekskluzywny charakter.',
    icon: Layout,
  },
  {
    title: 'Stoły do jadalni i meble drewniane',
    description: 'Wytrzymałe, solidne i eleganckie stoły do jadalni oraz stoły kuchenne, które stanowią centralny punkt domowych spotkań. Wykonywane z dbałością o każdy detal, odporne na codzienne użytkowanie, zachwycające naturalnym rysunkiem drewna oraz precyzyjnym wykończeniem.',
    icon: Table,
  },
  {
    title: 'Zabudowy wnęk, RTV i łazienkowe',
    description: 'Specjalizujemy się w nietypowych realizacjach: zabudowy skosów, wnęk, nowoczesne szafki RTV oraz eleganckie, odporne na wilgoć meble łazienkowe. Dajemy Ci pełną swobodę aranżacyjną, tworząc spójny styl w całym domu.',
    icon: Box,
  },
];

const Services = () => {
  return (
    <section id="oferta" className="section-padding bg-surface">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-accent mb-4 block">
            Nasza oferta
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-6">Meble kuchenne i zabudowy na zamówienie</h2>
          <p className="text-gray-600 font-light leading-relaxed">
            Oferujemy pełen zakres profesjonalnych usług stolarskich. Realizujemy zlecenia kompleksowo – od dokładnego pomiaru i profesjonalnej wizualizacji 3D, aż po bezpieczny transport i montaż wykonywany przez naszą wykwalifikowaną ekipę.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 md:p-10 border border-black/5 hover:border-accent transition-all duration-500 shadow-sm rounded flex flex-col justify-between"
            >
              <div>
                <div className="w-14 h-14 bg-accent/10 text-accent rounded flex items-center justify-center mb-6">
                  <service.icon size={28} strokeWidth={1.5} />
                </div>
                <h3 className="text-2xl font-serif mb-4 text-primary">
                  {service.title}
                </h3>
                <p className="text-sm md:text-base text-gray-600 leading-relaxed font-light">
                  {service.description}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-black/5 flex items-center text-xs uppercase tracking-widest text-accent font-semibold">
                <Sparkles size={16} className="mr-2" />
                <span>Indywidualny projekt i pomiar</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* SEO Keywords tags bar */}
        <div className="mt-16 pt-10 border-t border-black/10 text-center">
          <p className="text-xs uppercase tracking-widest text-gray-400 mb-4">W czym się specjalizujemy:</p>
          <div className="flex flex-wrap justify-center gap-2 max-w-5xl mx-auto">
            {[
              'zabudowa kuchenna na wymiar',
              'stół do jadalni',
              'szafka kuchenna',
              'kuchenne meble',
              'stoły kuchenne',
              'regały kuchenne',
              'meble kuchenne na zamówienie',
              'meble do kuchni',
              'kuchnie na wymiar',
              'meble kuchenne na wymiar',
              'kuchnie na zamówienie',
            ].map((tag) => (
              <span key={tag} className="text-xs bg-white border border-black/10 px-3 py-1.5 rounded text-gray-600 font-medium">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
