import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white/60 py-16 px-6 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 pb-12 border-b border-white/10">
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <img
                src="/assets/aistudio/321584271_718588839775563_8766508383313738661_n_ca662b10.jpg"
                alt="ZAMI Meble Logo"
                className="w-10 h-10 object-cover rounded"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold text-white">
                  ZAMI<span className="text-accent">.</span>MEBLE
                </span>
                <span className="text-[9px] uppercase tracking-widest text-white/50">
                  Meble dla każdego
                </span>
              </div>
            </div>
            <p className="text-xs text-white/50 leading-relaxed font-light">
              Profesjonalne meble na wymiar. 20 lat doświadczenia, własny warsztat stolarski, projekt 3D oraz montaż bez podwykonawców.
            </p>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-4">Szybki kontakt</h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center space-x-3">
                <MapPin size={16} className="text-accent flex-shrink-0" />
                <span>Kościelna 86, 42-282 Kruszyna, Polska</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone size={16} className="text-accent flex-shrink-0" />
                <a href="tel:730915204" className="hover:text-accent transition-colors">730 915 204</a>
              </li>
              <li className="flex items-center space-x-3">
                <Mail size={16} className="text-accent flex-shrink-0" />
                <a href="mailto:MICHAL.ZASEPA@ZAMI.COM.PL" className="hover:text-accent transition-colors whitespace-nowrap">MICHAL.ZASEPA@ZAMI.COM.PL</a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-serif text-lg mb-4">Oferta</h4>
            <ul className="space-y-2 text-xs font-light">
              <li><a href="#oferta" className="hover:text-accent transition-colors">Kuchnie na wymiar i zamówienie</a></li>
              <li><a href="#oferta" className="hover:text-accent transition-colors">Szafy i garderoby</a></li>
              <li><a href="#oferta" className="hover:text-accent transition-colors">Stoły do jadalni</a></li>
              <li><a href="#oferta" className="hover:text-accent transition-colors">Zabudowy wnęk i łazienkowe</a></li>
              <li><a href="#oferta" className="hover:text-accent transition-colors">Wizualizacje 3D i pomiar</a></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-xs text-white/40">
          <p>© {new Date().getFullYear()} ZAMI Meble na wymiar. Wszelkie prawa zastrzeżone.</p>
          <p className="mt-2 md:mt-0 font-medium text-white/60">Kościelna 86, Kruszyna</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
