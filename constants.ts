
import { ServiceItem, Property } from './types';

export const BUSINESS_INFO = {
  name: "Bab Al Bahar Real Estate",
  whatsapp: "+971554553914",
  phone: "+971551151701",
  address: "Al Fahad Plaza building, Al Rigga road, Dubai",
  email: "info@babalbahar.com",
  // Edit this file name in VS Code to match your actual logo file name
  logoUrl: "input_file_0.png"
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'res-re',
    title: 'Residential Real Estate',
    description: 'Find your dream home in Dubai. We offer luxury villas, modern apartments, and exclusive penthouses.',
    icon: 'fa-house-chimney',
    category: 'real-estate'
  },
  {
    id: 'com-re',
    title: 'Commercial Real Estate',
    description: 'Strategic office spaces, warehouses, and retail shops optimized for business growth.',
    icon: 'fa-building',
    category: 'real-estate'
  },
  {
    id: 'visa-2yr',
    title: '2-Year Residential Visa',
    description: 'Fast-track processing for new and renewal 2-year residency visas with full documentation support.',
    icon: 'fa-passport',
    category: 'immigration'
  },
  {
    id: 'fine-red',
    title: 'Fine Reduction',
    description: 'Expert legal assistance in reducing overstay and immigration-related fines significantly.',
    icon: 'fa-file-invoice-dollar',
    category: 'immigration'
  },
  {
    id: 'absconding',
    title: 'Solve Absconding Issues',
    description: 'Professional legal solutions to clear absconding cases and regularize your UAE status.',
    icon: 'fa-shield-halved',
    category: 'immigration'
  },
  {
    id: 'biz-setup',
    title: 'Business Setup',
    description: 'End-to-end support for new company registration, licensing, and trade renewals.',
    icon: 'fa-briefcase',
    category: 'business'
  },
  {
    id: 'family-visa',
    title: 'Family Sponsorship',
    description: 'Wife, husband, and parents sponsorship visa services handled with care and speed.',
    icon: 'fa-people-group',
    category: 'immigration'
  },
  {
    id: 'newborn-visa',
    title: 'New Born Baby Visa',
    description: 'Seamless first residency processing for your newborn, ensuring peace of mind for parents.',
    icon: 'fa-baby',
    category: 'immigration'
  },
  {
    id: 'amer-tasheel',
    title: 'Amer & Tasheel Services',
    description: 'Direct government documentation, attestation, and official clearing services.',
    icon: 'fa-stamp',
    category: 'immigration'
  }
];

export const MOCK_PROPERTIES: Property[] = [
  {
    id: '1',
    title: 'Elite Apartment in Downtown',
    price: 'AED 135,000 / Year',
    location: 'Downtown Dubai',
    beds: 2,
    baths: 2,
    area: '1,500 sqft',
    type: 'Residential',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1200'
  },
  {
    id: '2',
    title: 'Premium Corporate Office',
    price: 'AED 90,000 / Year',
    location: 'Business Bay',
    beds: 0,
    baths: 1,
    area: '1,200 sqft',
    type: 'Commercial',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1200'
  },
  {
    id: '3',
    title: 'Luxury Retail Space',
    price: 'AED 220,000 / Year',
    location: 'Al Rigga Road',
    beds: 0,
    baths: 0,
    area: '950 sqft',
    type: 'Commercial',
    image: 'https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?q=80&w=1200'
  }
];
