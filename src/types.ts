export interface Service {
  id: string;
  name: string;
  description: string;
  icon: string;
  priceRange: 'Budget' | 'Standard' | 'Premium';
  brands: string[];
}

export interface Stat {
  label: string;
  value: number;
  suffix?: string;
  icon: string;
}

export interface GalleryImage {
  url: string;
  category: 'Bike' | 'Bajaj Auto' | 'Workshop' | 'In Progress';
  title: string;
}

export interface Testimonial {
  name: string;
  role: string;
  content: string;
  rating: number;
  image: string;
}
