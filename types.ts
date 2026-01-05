
export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  category: 'real-estate' | 'immigration' | 'business';
}

export interface Property {
  id: string;
  title: string;
  price: string;
  location: string;
  beds: number;
  baths: number;
  area: string;
  type: 'Residential' | 'Commercial';
  image: string;
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
