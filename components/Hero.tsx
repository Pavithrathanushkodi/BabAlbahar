
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section id="home" className="relative h-screen flex items-center pt-24">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center z-0"
        style={{ backgroundImage: `url('https://picsum.photos/seed/dubai-skyline/1920/1080')` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10 text-white">
        <div className="max-w-3xl">
          <h1 className="font-serif text-5xl md:text-7xl mb-6 leading-tight">
            Your Trusted Partner for <span className="text-[#d4af37]">Real Estate</span> & <span className="text-[#d4af37]">Visa Solutions</span> in Dubai
          </h1>
          <p className="text-xl md:text-2xl mb-10 text-gray-300 font-light max-w-2xl">
            From finding the perfect residential or commercial space to handling complex immigration services, fine reductions, and business setup.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <a 
              href="#real-estate"
              className="bg-[#d4af37] text-white px-8 py-4 rounded-md font-bold text-center hover:bg-[#c4a030] transition-all transform hover:scale-105 shadow-lg"
            >
              Explore Properties
            </a>
            <a 
              href="#immigration"
              className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-md font-bold text-center hover:bg-white/10 transition-all shadow-lg"
            >
              Immigration Services
            </a>
          </div>
        </div>
      </div>

      {/* Floating Info Cards */}
      <div className="hidden lg:flex absolute bottom-12 right-12 gap-6 animate-bounce-slow">
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 text-white flex items-center gap-4">
          <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center text-2xl">
            <i className="fa-solid fa-passport"></i>
          </div>
          <div>
            <div className="font-bold">2-Year Visas</div>
            <div className="text-sm opacity-80">Quick Processing</div>
          </div>
        </div>
        <div className="bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20 text-white flex items-center gap-4">
          <div className="w-12 h-12 gold-gradient rounded-full flex items-center justify-center text-2xl">
            <i className="fa-solid fa-building-circle-check"></i>
          </div>
          <div>
            <div className="font-bold">Business Setup</div>
            <div className="text-sm opacity-80">Full Support</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
