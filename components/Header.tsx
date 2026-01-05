
import React, { useState } from 'react';
import { BUSINESS_INFO } from '../constants';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 shadow-sm">
      {/* Top Elite Bar */}
      <div className="bg-[#1a0f0a] text-white py-2.5 px-6 hidden md:flex justify-between items-center text-[11px] font-bold tracking-[0.15em] border-b border-[#d4af37]/20 uppercase">
        <div className="flex gap-8">
          <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-2 hover:text-[#d4af37] transition-colors">
            <i className="fa-solid fa-phone-volume text-[#d4af37]"></i>
            Direct: {BUSINESS_INFO.phone}
          </a>
          <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} className="flex items-center gap-2 hover:text-[#d4af37] transition-colors">
            <i className="fa-brands fa-whatsapp text-[#d4af37] text-sm"></i>
            WhatsApp VIP Support
          </a>
        </div>
        <div className="flex items-center gap-2 text-gray-400">
          <i className="fa-solid fa-location-dot text-[#d4af37]"></i>
          {BUSINESS_INFO.address}
        </div>
      </div>

      {/* Main Luxury Nav */}
      <nav className="bg-white/98 backdrop-blur-md px-6 py-2 flex justify-between items-center border-b border-gray-100">
        <div className="flex items-center gap-5">
          {/* Logo Hero Container - Clean and focused exclusively on the image */}
          <a href="#home" className="relative transition-transform hover:scale-105 duration-300">
            <img 
              src={BUSINESS_INFO.logoUrl} 
              alt="Bab Al Bahar" 
              className="h-16 md:h-20 w-auto object-contain"
              onError={(e) => {
                // Fallback for easy editing: if image missing, show text
                (e.target as HTMLImageElement).src = 'https://via.placeholder.com/250x100?text=LOGO+HERE';
              }}
            />
          </a>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex gap-10 font-bold text-[12px] uppercase tracking-[0.2em] text-[#1a0f0a]">
          <a href="#home" className="hover:text-[#d4af37] transition-all relative group py-2">
            Home
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#real-estate" className="hover:text-[#d4af37] transition-all relative group py-2">
            Real Estate
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#immigration" className="hover:text-[#d4af37] transition-all relative group py-2 text-[#d4af37]">
            PRO & Visas
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-[#d4af37]/30"></span>
          </a>
          <a href="#business" className="hover:text-[#d4af37] transition-all relative group py-2">
            Business Setup
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full"></span>
          </a>
          <a href="#contact" className="hover:text-[#d4af37] transition-all relative group py-2">
            Contact
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#d4af37] transition-all group-hover:w-full"></span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="lg:hidden text-2xl text-[#1a0f0a] p-2"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars-staggered'}`}></i>
        </button>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-white shadow-2xl flex flex-col p-10 gap-8 lg:hidden animate-fade-in-down border-t border-gray-100 h-screen">
            <a href="#home" className="text-2xl font-serif font-bold text-[#1a0f0a]" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#real-estate" className="text-2xl font-serif font-bold text-[#1a0f0a]" onClick={() => setIsMenuOpen(false)}>Real Estate</a>
            <a href="#immigration" className="text-2xl font-serif font-bold text-[#d4af37]" onClick={() => setIsMenuOpen(false)}>PRO & Visas</a>
            <a href="#business" className="text-2xl font-serif font-bold text-[#1a0f0a]" onClick={() => setIsMenuOpen(false)}>Business Setup</a>
            <a href="#contact" className="text-2xl font-serif font-bold text-[#1a0f0a]" onClick={() => setIsMenuOpen(false)}>Contact Us</a>
            <div className="mt-10 pt-10 border-t border-gray-100 flex flex-col gap-6">
               <a href={`tel:${BUSINESS_INFO.phone}`} className="flex items-center gap-4 text-xl font-bold text-[#1a0f0a]">
                 <div className="w-12 h-12 rounded-full bg-[#d4af37]/10 flex items-center justify-center text-[#d4af37]"><i className="fa-solid fa-phone"></i></div>
                 {BUSINESS_INFO.phone}
               </a>
               <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} className="flex items-center gap-4 text-xl font-bold text-green-600">
                 <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center"><i className="fa-brands fa-whatsapp"></i></div>
                 {BUSINESS_INFO.whatsapp}
               </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;
