import { 
  CreditCard, 
  FileText, 
  User, 
  Briefcase, 
  ShieldCheck, 
  Clock, 
  IndianRupee, 
  Headphones, 
  CheckCircle2,
  MapPin,
  Phone,
  Mail,
  Baby,
  Skull,
  Heart,
  FileCheck,
  Globe,
  Store,
  Utensils,
  Building2,
  Stamp
} from 'lucide-react';
import { Service, Testimonial } from './types';

export const SERVICES: Service[] = [
  // Personal
  {
    id: 'pan-card',
    title: 'PAN Card',
    description: 'New PAN application, corrections, and duplicate PAN card services.',
    category: 'personal',
    icon: 'CreditCard'
  },
  {
    id: 'birth-cert',
    title: 'Birth Certificate',
    description: 'Assistance in obtaining official birth certificates from municipal authorities.',
    category: 'personal',
    icon: 'Baby'
  },
  {
    id: 'death-cert',
    title: 'Death Certificate',
    description: 'Hassle-free process for obtaining death certificates.',
    category: 'personal',
    icon: 'Skull'
  },
  {
    id: 'marriage-cert',
    title: 'Marriage Certificate',
    description: 'Legal registration and documentation for marriage certificates.',
    category: 'personal',
    icon: 'Heart'
  },
  {
    id: 'income-cert',
    title: 'Income Certificate',
    description: 'Documentation for income proof required for various government schemes.',
    category: 'personal',
    icon: 'IndianRupee'
  },
  {
    id: 'domicile-cert',
    title: 'Domicile Certificate',
    description: 'Proof of residence documentation for state-level benefits.',
    category: 'personal',
    icon: 'MapPin'
  },
  {
    id: 'voter-id',
    title: 'Voter ID',
    description: 'New registration, address change, and correction in Voter ID cards.',
    category: 'personal',
    icon: 'User'
  },
  {
    id: 'passport',
    title: 'Passport Assistance',
    description: 'Expert guidance for fresh passport and renewal applications.',
    category: 'personal',
    icon: 'Globe'
  },
  // Business
  {
    id: 'udyam',
    title: 'Udyam Registration',
    description: 'MSME registration to avail government benefits and subsidies.',
    category: 'business',
    icon: 'Building2'
  },
  {
    id: 'gumasta',
    title: 'Gumasta License',
    description: 'Shop and Establishment Act registration for businesses in Maharashtra.',
    category: 'business',
    icon: 'Store'
  },
  {
    id: 'fssai',
    title: 'FSSAI Food License',
    description: 'Mandatory food safety registration for all food-related businesses.',
    category: 'business',
    icon: 'Utensils'
  },
  {
    id: 'msme',
    title: 'MSME Services',
    description: 'Comprehensive support for small and medium enterprise documentation.',
    category: 'business',
    icon: 'Briefcase'
  },
  {
    id: 'business-reg',
    title: 'Business Registration',
    description: 'Assistance in setting up and registering your new business venture.',
    category: 'business',
    icon: 'FileCheck'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Rajesh Mehta',
    role: 'Small Business Owner',
    content: 'SJE Money Saving Card helped me get my Gumasta license in record time. Very professional and helpful staff.',
    rating: 5
  },
  {
    id: '2',
    name: 'Priya Sharma',
    role: 'Individual Client',
    content: 'I was struggling with my PAN card correction for months. They solved it within a week. Highly recommended!',
    rating: 5
  },
  {
    id: '3',
    name: 'Amit Shah',
    role: 'Shopkeeper',
    content: 'Best document consultant in Mira Road. They handle everything from Udyam to FSSAI with complete transparency.',
    rating: 4
  }
];

export const CONTACT_INFO = {
  phone: '9773015191',
  whatsapp: '919773015191',
  email: 'sjemoneysavingcard@gmail.com',
  address: 'C-1, SHOP NO 39, SHANTI SHOPPING CENTER PREMISES CHS, SHANTI SHOPPING CENTER, OPP RAILWAY STATION, MIRA ROAD EAST, MIRA-BHAYANDAR, THANE, 401107',
  mapUrl: 'https://www.google.com/maps/search/?api=1&query=Shanti+Shopping+Center+Mira+Road+East'
};
