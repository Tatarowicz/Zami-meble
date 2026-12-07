import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Award, Users, Wrench } from 'lucide-react';

const About = () => {
  return (
    <section id="o-nas" className="section-padding bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/5] overflow-hidden rounded shadow-lg">
                <img
                  src="/assets/aistudio/479911331_633308409283131_5250595550863085788_n_b3b40f5d.jpg"
                  alt="Realizacja ZAMI Meble"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded shadow-lg mt-12">
                <img
                  src="/assets/aistudio/474596868_617753870838585_3632500441695178746_n_d5f16393.jpg"
                  alt="Warsztat stolarski ZAMI"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="absolute -bottom-8 -right-8 w-64 h-64 border-8 border-accent/20 -z-10 hidden md:block rounded" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-xs uppercase tracking-[0.3em] font-medium text-accent mb-4 block">
              O naszej firmie
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-6 leading-tight">
              Zespół doświadczonych ludzi z branży stolarskiej.
            </h2>
            
            <div className="space-y-6 text-gray-600 leading-relaxed font-light">
              <p className="text-lg font-medium text-primary">
                Posiadamy 20 letnie doświadczenie w projektowaniu oraz produkcji mebli na wymiar.
              </p>
              
              <p>
                W skład naszego zespołu wchodzi doświadczona ekipa złożona z projektanta, własnej ekipy montażowej oraz warsztat stolarski wyposażony w profesjonalne maszyny do produkcji mebli.
              </p>

              <p>
                Wykonujemy realizację kompleksowo, od pomiaru, poprzez wykonanie wizualizacji 3D. Montaż wykonuje nasza ekipa, nie korzystamy z podwykonawców dzięki czemu klient ma gwarancję, że zamówienie jest od początku do końca kontrolowane i nadzorowane przez firmę, która podjęła się zlecenia. Dajemy gwarancję profesjonalnego podejścia na każdym etapie realizacji.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6">
                <div className="flex items-start space-x-3 bg-surface p-4 border border-black/5 rounded">
                  <Award className="text-accent flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-primary text-sm">20 Lat Tradycji</h4>
                    <p className="text-xs text-gray-500">Wieloletnia praktyka i precyzja</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 bg-surface p-4 border border-black/5 rounded">
                  <Users className="text-accent flex-shrink-0 mt-1" size={20} />
                  <div>
                    <h4 className="font-semibold text-primary text-sm">Własna Ekipa</h4>
                    <p className="text-xs text-gray-500">Bez podwykonawców i ryzyka</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
