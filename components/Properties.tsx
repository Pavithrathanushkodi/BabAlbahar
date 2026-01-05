
import React from 'react';
import { MOCK_PROPERTIES } from '../constants';

const Properties: React.FC = () => {
  return (
    <section id="real-estate" className="py-24 bg-gray-50">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-12">
          <div>
            <h2 className="font-serif text-4xl md:text-5xl mb-4 text-[#2c1810]">Featured Properties</h2>
            <p className="text-gray-600">Residential & Commercial listings across Dubai</p>
          </div>
          <div className="mt-6 md:mt-0 flex gap-4">
            <button className="px-6 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold hover:border-[#d4af37] transition-all">All</button>
            <button className="px-6 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold hover:border-[#d4af37] transition-all">Residential</button>
            <button className="px-6 py-2 bg-white border border-gray-200 rounded-full text-sm font-bold hover:border-[#d4af37] transition-all">Commercial</button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {MOCK_PROPERTIES.map(prop => (
            <div key={prop.id} className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all flex flex-col group">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={prop.image} 
                  alt={prop.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-[#d4af37] text-[#2c1810] px-3 py-1 rounded-md text-xs font-bold uppercase">
                  {prop.type}
                </div>
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="text-xl font-bold text-[#2c1810] line-clamp-1">{prop.title}</h4>
                  <span className="text-[#d4af37] font-bold whitespace-nowrap">{prop.price}</span>
                </div>
                <div className="flex items-center gap-2 text-gray-500 text-sm mb-6">
                  <i className="fa-solid fa-location-dot"></i>
                  {prop.location}
                </div>
                <div className="flex justify-between items-center py-4 border-t border-gray-100">
                  <div className="flex gap-4">
                    {prop.beds > 0 && (
                      <span className="flex items-center gap-1 text-sm text-gray-600">
                        <i className="fa-solid fa-bed"></i> {prop.beds}
                      </span>
                    )}
                    {prop.baths > 0 && (
                      <span className="flex items-center gap-1 text-sm text-gray-600">
                        <i className="fa-solid fa-bath"></i> {prop.baths}
                      </span>
                    )}
                    <span className="flex items-center gap-1 text-sm text-gray-600">
                      <i className="fa-solid fa-maximize"></i> {prop.area}
                    </span>
                  </div>
                  <button className="text-[#d4af37] font-bold hover:underline">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Properties;
