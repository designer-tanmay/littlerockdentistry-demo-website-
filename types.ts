import { LucideIcon } from 'lucide-react';

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
  details?: string[];
}

export interface Review {
  id: number;
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface DoctorProfile {
  name: string;
  title: string;
  bio: string;
  specialties: string[];
  image: string;
}

export interface NavItem {
  label: string;
  href: string;
}
