import React from 'react';
import { Phone, Mail } from 'lucide-react';

const Navbar = () => {
  const navLinks = [
    { name: 'Start', href: '#' },
    { name: 'O nas', href: '#o-nas' },
    { name: 'Oferta', href: '#oferta' },
    { name: 'Realizacje', href: '#realizacje' },
    { name: 'Opinie', href: '#opinie' },
    { name: 'Kontakt', href: '#kontakt' },
  ];

  return (
    <nav className="glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-center py-4 md:h-20 gap-4">
          <div className="flex items-center space-x-3">
            <a href="#" className="flex items-center space-x-3 group">
              <img
                src="/assets/aistudio/321584271_718588839775563_8766508383313738661_n_ca662b10.jpg"
                alt="ZAMI Meble Logo"
                className="w-12 h-12 object-cover rounded shadow-sm border border-black/10"
                referrerPolicy="no-referrer"
              />
              <div className="flex flex-col">
                <span className="text-xl font-serif font-bold tracking-wider text-primary">
                  ZAMI
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-medium">
                  Meble dla każdego
                </span>
              </div>
            </a>
          </div>
          
          <div className="flex items-center space-x-1 sm:space-x-6 overflow-x-auto w-full md:w-auto justify-center pb-2 md:pb-0 scrollbar-none">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs sm:text-sm font-medium uppercase tracking-widest hover:text-accent transition-colors px-3 py-1 whitespace-nowrap"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden xl:flex items-center space-x-4 text-xs">
            <a href="tel:730915204" className="flex items-center space-x-1 text-gray-600 hover:text-accent">
              <Phone size={14} />
              <span>730 915 204</span>
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
