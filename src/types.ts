export interface Service {
  id: string;
  title: string;
  description: string;
  category: 'personal' | 'business' | 'other';
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  rating: number;
}
