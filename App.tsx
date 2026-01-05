
import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Properties from './components/Properties';
import Contact from './components/Contact';
import AIChat from './components/AIChat';
import { BUSINESS_INFO } from './constants';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main>
        <Hero />
        
        {/* Trust Indicators - The Golden Bar */}
        <section className="bg-[#1a0f0a] py-20 relative overflow-hidden">
          {/* Subtle Grid Pattern */}
          <div className="absolute inset-0 opacity-5 pointer-events-none">
             <div className="absolute inset-0 bg-[radial-gradient(#d4af37_1px,transparent_1px)] [background-size:30px_30px]"></div>
          </div>
          
          <div className="container mx-auto px-6 relative z-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
              <div className="space-y-2 group">
                <div className="text-[#d4af37] text-4xl font-serif font-bold group-hover:scale-110 transition-transform">10+</div>
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">Golden Years</div>
              </div>
              <div className="space-y-2 group">
                <div className="text-[#d4af37] text-4xl font-serif font-bold group-hover:scale-110 transition-transform">5,000+</div>
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">Visas Granted</div>
              </div>
              <div className="space-y-2 group">
                <div className="text-[#d4af37] text-4xl font-serif font-bold group-hover:scale-110 transition-transform">250+</div>
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">Prime Properties</div>
              </div>
              <div className="space-y-2 group">
                <div className="text-[#d4af37] text-4xl font-serif font-bold group-hover:scale-110 transition-transform">100%</div>
                <div className="text-gray-500 text-[10px] font-black uppercase tracking-[0.3em]">Legal Success</div>
              </div>
            </div>
          </div>
        </section>

        <Services />
        
        {/* Real Estate Premium Section */}
        <Properties />
        
        {/* The VIP Call to Action */}
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="container mx-auto px-6">
            <div className="relative rounded-[3rem] overflow-hidden bg-[#d4af37] p-12 md:p-24 text-center group">
              {/* Dynamic Abstract Shapes */}
              <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-[20rem] h-[20rem] bg-black/5 rounded-full translate-y-1/2 -translate-x-1/2 blur-2xl"></div>
              
              <div className="relative z-10 max-w-3xl mx-auto">
                <h2 className="text-4xl md:text-6xl font-serif font-bold text-[#1a0f0a] mb-8 leading-tight">
                  Solve Your Visa & Legal Issues Today
                </h2>
                <p className="text-[#1a0f0a]/80 text-lg md:text-xl mb-12 font-medium">
                  We handle fine reductions, absconding issues, and all sponsorship types with absolute discretion and speed.
                </p>
                <div className="flex flex-col sm:flex-row justify-center gap-6">
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="bg-[#1a0f0a] text-white px-12 py-5 rounded-2xl font-bold shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3 group">
                    <i className="fa-solid fa-phone-volume group-hover:animate-bounce"></i> Call Now: {BUSINESS_INFO.phone}
                  </a>
                  <a href={`https://wa.me/${BUSINESS_INFO.whatsapp.replace('+', '')}`} className="bg-white text-[#1a0f0a] px-12 py-5 rounded-2xl font-bold shadow-2xl hover:scale-105 transition-all flex items-center justify-center gap-3">
                    <i className="fa-brands fa-whatsapp text-2xl text-green-500"></i> Open WhatsApp VIP
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <Contact />
      </main>

      <footer className="bg-[#fcfaf8] text-[#1a0f0a] py-20 border-t border-gray-100">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            {/* Logo Section - Clean and Unfiltered */}
            <div className="md:col-span-1 space-y-8">
              <div className="bg-transparent inline-block">
                <img 
                  src={BUSINESS_INFO.logoUrl} 
                  alt="Bab Al Bahar" 
                  className="h-28 w-auto object-contain" 
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200x100?text=BAB+AL+BAHAR';
                  }}
                />
              </div>
              <p className="text-gray-500 text-sm leading-relaxed font-medium italic">
                "Your gateway to Dubai. Elite services for residents, business owners, and property investors."
              </p>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-8 text-[#d4af37] uppercase tracking-widest">Properties</h4>
              <ul className="space-y-4 text-gray-500 text-sm font-bold">
                <li><a href="#real-estate" className="hover:text-[#d4af37] transition-colors">Residential Apartments</a></li>
                <li><a href="#real-estate" className="hover:text-[#d4af37] transition-colors">Commercial Offices</a></li>
                <li><a href="#real-estate" className="hover:text-[#d4af37] transition-colors">Retail Spaces</a></li>
                <li><a href="#real-estate" className="hover:text-[#d4af37] transition-colors">Villas & Townhouses</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif font-bold text-lg mb-8 text-[#d4af37] uppercase tracking-widest">Visa & PRO</h4>
              <ul className="space-y-4 text-gray-500 text-sm font-bold">
                <li><a href="#immigration" className="hover:text-[#d4af37] transition-colors">2-Year Resident Visas</a></li>
                <li><a href="#immigration" className="hover:text-[#d4af37] transition-colors">Fine Reduction Services</a></li>
                <li><a href="#immigration" className="hover:text-[#d4af37] transition-colors">Absconding Issues</a></li>
                <li><a href="#immigration" className="hover:text-[#d4af37] transition-colors">Amer & Tasheel Hub</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-serif font-bold text-lg mb-8 text-[#d4af37] uppercase tracking-widest">Connect</h4>
              <p className="text-gray-500 text-sm mb-8 font-medium leading-relaxed">
                {BUSINESS_INFO.address}
              </p>
              <div className="flex gap-4">
                <a href="#" className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center hover:bg-[#d4af37] hover:text-white transition-all"><i className="fa-brands fa-facebook-f"></i></a>
                <a href="#" className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center hover:bg-[#d4af37] hover:text-white transition-all"><i className="fa-brands fa-instagram"></i></a>
                <a href="#" className="w-12 h-12 rounded-xl bg-white shadow-sm border border-gray-100 flex items-center justify-center hover:bg-[#d4af37] hover:text-white transition-all"><i className="fa-brands fa-linkedin-in"></i></a>
              </div>
            </div>
          </div>
          <div className="pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest">© {new Date().getFullYear()} Bab Al Bahar Real Estate & Business Services.</p>
            <div className="flex gap-10 text-gray-400 text-[10px] font-black uppercase tracking-widest">
              <a href="#" className="hover:text-[#d4af37]">Privacy Policy</a>
              <a href="#" className="hover:text-[#d4af37]">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      <AIChat />
    </div>
  );
}

export default App;
