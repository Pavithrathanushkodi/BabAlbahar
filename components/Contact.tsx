
import React from 'react';
import { BUSINESS_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          
          {/* Contact Details */}
          <div>
            <h2 className="font-serif text-4xl mb-8 text-[#2c1810]">Contact Us</h2>
            <p className="text-gray-600 mb-10">
              Visit our office in Dubai or reach out to us via phone or WhatsApp for immediate assistance with your property or visa needs.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#d4af37] flex-shrink-0">
                  <i className="fa-solid fa-location-dot text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Our Location</h4>
                  <p className="text-gray-600">{BUSINESS_INFO.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#d4af37] flex-shrink-0">
                  <i className="fa-solid fa-phone text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">Phone Call</h4>
                  <p className="text-gray-600">{BUSINESS_INFO.phone}</p>
                </div>
              </div>

              <div className="flex items-start gap-6">
                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-[#d4af37] flex-shrink-0">
                  <i className="fa-brands fa-whatsapp text-xl"></i>
                </div>
                <div>
                  <h4 className="font-bold text-lg mb-1">WhatsApp Chat</h4>
                  <p className="text-gray-600">{BUSINESS_INFO.whatsapp}</p>
                </div>
              </div>
            </div>

            <div className="mt-12 p-8 bg-[#2c1810] rounded-2xl text-white shadow-2xl">
              <h3 className="text-2xl font-serif mb-4">Book a Consultation</h3>
              <p className="text-gray-400 mb-6 text-sm">Need help with fine reduction or visa sponsorship? Send us a quick message.</p>
              <form className="space-y-4">
                <input type="text" placeholder="Your Name" className="w-full bg-white/5 border border-white/10 p-3 rounded focus:outline-none focus:border-[#d4af37]" />
                <input type="tel" placeholder="Phone Number" className="w-full bg-white/5 border border-white/10 p-3 rounded focus:outline-none focus:border-[#d4af37]" />
                <textarea placeholder="How can we help?" className="w-full bg-white/5 border border-white/10 p-3 rounded h-24 focus:outline-none focus:border-[#d4af37]"></textarea>
                <button className="w-full gold-gradient text-[#2c1810] font-bold py-3 rounded hover:opacity-90 transition-opacity">Submit Request</button>
              </form>
            </div>
          </div>

          {/* Map Integration (Placeholder using Iframe) */}
          <div className="h-full min-h-[500px] rounded-2xl overflow-hidden shadow-xl border border-gray-100">
            <iframe 
              title="Bab Al Bahar Location"
              width="100%" 
              height="100%" 
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3608.6666144576356!2d55.3262071752327!3d25.2647035776676!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f5ccf101375d5%3A0x868c6c5147866380!2sAl%20Fahad%20Plaza!5e0!3m2!1sen!2sae!4v1714856000000!5m2!1sen!2sae"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;
