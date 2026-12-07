import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';

const projectImages = [
  '/assets/aistudio/469525899_18032618426590136_4054053211973879551_n_f69f3d00.jpg',
  '/assets/aistudio/474727926_617753700838602_443645880613114939_n_4706d567.jpg',
  '/assets/aistudio/469696741_18032618117590136_165596467206251943_n_33148e63.jpg',
  '/assets/aistudio/481178554_644928208121151_1625301875647018680_n_37e429bb.jpg',
  '/assets/aistudio/C41F4195-112F-457D-84D8-6067710DDFD3_507c346a.webp',
  '/assets/aistudio/474596868_617753870838585_3632500441695178746_n_d5f16393.jpg',
  '/assets/aistudio/469614814_18032618285590136_1404606320833049804_n_9d02720d.jpg',
  '/assets/aistudio/ACCDB188-5289-427F-A446-7D1BC99C0C1B_3b514e64.webp',
  '/assets/aistudio/480929071_640724545208184_5304167009703890860_n_91489452.jpg',
  '/assets/aistudio/59B4ECAF-0FE6-40C5-90AD-0EDDA6B49AA8_4de2411b.webp',
  '/assets/aistudio/479911331_633308409283131_5250595550863085788_n_b3b40f5d.jpg',
  '/assets/aistudio/480108060_633306925949946_8183775153719867639_n_ca113398.jpg',
  '/assets/aistudio/480258010_633307155949923_373064123581631186_n_4a5e1b3f.jpg',
  '/assets/aistudio/480312243_633308242616481_1536080943843011373_n_df2e533d.jpg',
  '/assets/aistudio/480856303_640724731874832_1821186957459470727_n_d8683889.jpg',
  '/assets/aistudio/481227383_644928221454483_6272706885872322518_n_13012b53.jpg',
];

const Portfolio = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="realizacje" className="section-padding bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-[0.3em] font-medium text-accent mb-4 block">
            Nasze projekty
          </span>
          <h2 className="text-4xl md:text-5xl font-serif mb-4">Galeria realizacji</h2>
          <p className="text-gray-500 font-light text-sm">
            Wszystkie zdjęcia przedstawiają nasze autorskie meble na wymiar. Kliknij na zdjęcie, aby powiększyć.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projectImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: (index % 4) * 0.05 }}
              onClick={() => setSelectedImage(image)}
              className="group cursor-pointer relative aspect-[4/3] overflow-hidden rounded shadow-sm bg-gray-100 border border-black/5"
            >
              <img
                src={image}
                alt={`Realizacja mebli na wymiar ${index + 1}`}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white">
                <ZoomIn size={28} />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4 md:p-10"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-6 right-6 text-white bg-white/10 p-3 rounded-full hover:bg-white/20 transition-colors"
              aria-label="Zamknij"
            >
              <X size={24} />
            </button>
            <div className="max-w-5xl max-h-[90vh] overflow-hidden rounded">
              <img
                src={selectedImage}
                alt="Powiększone zdjęcie realizacji"
                className="max-w-full max-h-[85vh] object-contain mx-auto rounded"
                referrerPolicy="no-referrer"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
