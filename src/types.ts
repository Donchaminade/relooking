export type PageId = 'home' | 'collections' | 'bespoke' | 'image-consulting' | 'la-maison' | 'appointment';

export interface Product {
  id: string;
  name: string;
  category: 'costumes' | 'chemises' | 'cravates' | 'chaussures' | 'accessoires' | 'wax';
  categoryLabel: string;
  priceFCFA: number;
  description: string;
  image: string;
  tag?: string;
  fabric: string;
  origin: string;
  fit: string;
  deliveryEstimate: string;
  features: string[];
}

export interface CategoryItem {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  pieceCount: number;
  categoryKey: Product['category'];
  image?: string;
}

export interface ServicePillar {
  id: string;
  title: string;
  subtitle: string;
  icon: string;
}

export interface MetricStat {
  value: string;
  numericTarget: number;
  suffix: string;
  label: string;
}

export interface AppointmentData {
  fullName: string;
  phone: string;
  email: string;
  serviceType: 'sur-mesure' | 'conseil-image' | 'mariage-ceremonie' | 'vip-domicile';
  location: 'atelier-lome' | 'domicile-lome' | 'sous-region';
  city?: string;
  preferredDate: string;
  preferredTime: string;
  notes?: string;
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  city: string;
  quote: string;
  rating: number;
  avatarImage?: string;
  lookTitle: string;
  occasion?: string;
  date?: string;
  verifiedBespoke?: boolean;
  experienceHighlights?: string[];
  image?: string;
  tag?: string;
}
