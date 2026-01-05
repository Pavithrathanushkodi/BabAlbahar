
import React from 'react';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  const immigrationServices = SERVICES.filter(s => s.category === 'immigration');
  const businessServices = SERVICES.filter(s => s.category === 'business');

  return (
    <section className="bg-white overflow-hidden">
      {/* 1. The Elite PRO & Immigration Hub */}
      <div id="immigration" className="py-24 bg-[#0d0907] relative">
        {/* Subtle Luxury Pattern */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <span className="text-[#d4af37] font-extrabold tracking-[0.4em] uppercase text-xs mb-4 block">Official Government Liaison</span>
              <h2 className="font-serif text-4xl md:text-6xl text-white leading-tight">Elite Immigration & <br/><span className="text-[#d4af37]">PRO Solutions</span></h2>
            </div>
            <p className="text-gray-400 max-w-sm italic border-l-2 border-[#d4af37] pl-6 py-2">
              "Navigating UAE law with precision. From complex visa issues to commercial setups, we handle the details."
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Priority Cards for High-Importance Services */}
            {immigrationServices.map((service, index) => (
              <div 
                key={service.id} 
                className={`group relative overflow-hidden p-8 rounded-3xl transition-all duration-500 hover:-translate-y-2 ${
                  index % 2 === 0 
                  ? 'bg-white/5 border border-white/10' 
                  : 'bg-gradient-to-br from-[#1a1310] to-[#0d0907] border border-[#d4af37]/20 shadow-[0_10px_40px_rgba(0,0,0,0.5)]'
                }`}
              >
                {/* Glow Effect on Hover */}
                <div className="absolute -inset-1 bg-gradient-to-r from-[#d4af37] to-[#f1c40f] rounded-3xl opacity-0 group-hover:opacity-10 blur transition duration-500"></div>
                
                <div className="relative">
                  <div className="w-14 h-14 bg-[#d4af37]/10 rounded-2xl flex items-center justify-center text-3xl text-[#d4af37] mb-8 group-hover:bg-[#d4af37] group-hover:text-[#1a0f0a] transition-all duration-500">
                    <i className={`fa-solid ${service.icon}`}></i>
                  </div>
                  <h4 className="text-xl font-bold mb-4 text-white font-serif tracking-wide">{service.title}</h4>
                  <p className="text-gray-400 text-sm leading-relaxed mb-6">
                    {service.description}
                  </p>
                  <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                    <span className="text-[10px] text-[#d4af37] font-bold uppercase tracking-widest">Premium Service</span>
                    <i className="fa-solid fa-arrow-right text-[#d4af37] opacity-0 group-hover:opacity-100 transition-opacity"></i>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 2. Business Setup Luxury Panel */}
      <div id="business" className="py-24 bg-[#f8f5f2]">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[3rem] shadow-[0_30px_100px_rgba(0,0,0,0.08)] overflow-hidden border border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="p-12 lg:p-20 space-y-8 flex flex-col justify-center">
                <div className="inline-block px-4 py-1.5 bg-[#d4af37]/10 rounded-full text-[#d4af37] text-[10px] font-black uppercase tracking-[0.3em]">
                  Trade & Licensing
                </div>
                <h3 className="text-4xl md:text-5xl font-serif font-bold text-[#1a0f0a]">Corporate Setup <br/>In Dubai</h3>
                <p className="text-gray-500 text-lg leading-relaxed max-w-md">
                  We specialize in new business setups, license renewals, and corporate sponsorships. Let our experts handle the Amer & Tasheel paperwork while you scale your vision.
                </p>
                <div className="grid grid-cols-2 gap-6 pt-4">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 font-bold text-sm text-[#1a0f0a]">
                      <div className="w-6 h-6 rounded-full bg-[#d4af37] flex items-center justify-center text-white text-[10px]"><i className="fa-solid fa-check"></i></div>
                      Commercial License
                    </div>
                    <div className="flex items-center gap-3 font-bold text-sm text-[#1a0f0a]">
                      <div className="w-6 h-6 rounded-full bg-[#d4af37] flex items-center justify-center text-white text-[10px]"><i className="fa-solid fa-check"></i></div>
                      Professional License
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 font-bold text-sm text-[#1a0f0a]">
                      <div className="w-6 h-6 rounded-full bg-[#d4af37] flex items-center justify-center text-white text-[10px]"><i className="fa-solid fa-check"></i></div>
                      Industrial License
                    </div>
                    <div className="flex items-center gap-3 font-bold text-sm text-[#1a0f0a]">
                      <div className="w-6 h-6 rounded-full bg-[#d4af37] flex items-center justify-center text-white text-[10px]"><i className="fa-solid fa-check"></i></div>
                      E-Commerce
                    </div>
                  </div>
                </div>
                <div className="pt-8">
                  <button className="bg-[#1a0f0a] text-white px-10 py-5 rounded-2xl font-bold shadow-xl hover:bg-[#d4af37] hover:text-[#1a0f0a] transition-all transform hover:-translate-y-1">
                    Free Consultation Now
                  </button>
                </div>
              </div>
              <div className="relative min-h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1577412647305-991150c7d163?q=80&w=2000" 
                  alt="Business Setup" 
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-[#1a0f0a]/30"></div>
                <div className="absolute bottom-12 right-12 bg-white/10 backdrop-blur-xl p-8 rounded-3xl border border-white/20 text-white max-w-xs">
                  <div className="text-[#d4af37] text-3xl mb-4"><i className="fa-solid fa-quote-left"></i></div>
                  <p className="text-sm italic font-medium">"Bab Al Bahar made my company registration in Al Rigga seamless and fast."</p>
                  <p className="mt-4 font-bold text-xs uppercase tracking-widest">— CEO, Landmark Tech</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
