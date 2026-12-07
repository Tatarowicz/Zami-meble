import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    text: "Zdecydowaliśmy się na skorzystanie z usług tej firmy w ciemno, pod delikatnym strachem... jednak z czystym sumieniem mogę powiedzieć, że to była najlepsza decyzja! Świetny kontakt, fachowe doradztwo, ogromna precyzja w wykonaniu, czysty i szybki montaż, jesteśmy pod naprawdę wielkim wrażeniem:-) Kuchnia jaką zamówiliśmy jest ładniejsza niż na projekcie, żona zachwycona:-) Dziękujemy bardzo!!! Firma naprawdę godna polecenia.",
  },
  {
    text: "Zabudowa wnęki znakomita. Wewnątrz mnóstwo miejsca, materiały najwyższej jakości przy dobrej cenie. Wszystko zrobione w ekspresowym tempie. Polecam wszystkim.",
  },
  {
    text: "Polecam! Bardzo szybkie wykonanie mebli oraz wykończenie perfekcyjnie. Obsługa klienta i montaż mebli na najwyższym poziomie.",
  }
];

const Testimonials = () => {
  return (
    <section id="opinie" className="section-padding bg-surface border-t border-black/5">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-accent mb-4 block">
            Opinie klientów
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Co mówią o nas klienci</h2>
          <p className="text-gray-600 font-light">
            Zadowolenie naszych klientów oraz precyzja wykonania to nasza najlepsza wizytówka.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white p-8 border border-black/5 rounded shadow-sm flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 text-accent/20" size={40} />
              <div>
                <div className="flex space-x-1 text-accent mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-gray-600 font-light text-sm leading-relaxed italic">
                  "{review.text}"
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
