import { 
  ShieldCheck, 
  Smile, 
  Drill, 
  Sparkles, 
  Clock, 
  Activity,
  HeartPulse
} from 'lucide-react';
import { ServiceItem, Review, FAQItem, DoctorProfile, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Same-Day Crowns', href: '#featured' },
  { label: 'Our Team', href: '#staff' },
  { label: 'New Patients', href: '#new-patients' },
  { label: 'Contact', href: '#contact' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'preventive',
    title: 'Preventive Care',
    description: 'Routine cleanings, exams, and sealants to keep your smile healthy and prevent future issues.',
    icon: ShieldCheck,
  },
  {
    id: 'cosmetic',
    title: 'Cosmetic Dentistry',
    description: 'Transform your smile with veneers, whitening, and aesthetic bonding tailored to you.',
    icon: Sparkles,
  },
  {
    id: 'restorative',
    title: 'Restorative Care',
    description: 'Repair damaged teeth with fillings, bridges, and expert root canal therapy.',
    icon: Drill,
  },
  {
    id: 'implants',
    title: 'Implants & Aligners',
    description: 'Permanent solutions for missing teeth and clear aligner therapy for straighter smiles.',
    icon: Smile,
  },
];

export const DR_NGUYEN: DoctorProfile = {
  name: "Dr. Alan Nguyen, DDS",
  title: "Lead Dentist",
  bio: "Dr. Nguyen believes that every patient deserves a smile they can be proud of. With over 15 years of experience in restorative and cosmetic dentistry, he combines advanced technology with a gentle, compassionate approach to care.",
  specialties: ["Cosmetic Dentistry", "Implantology", "Sedation Dentistry"],
  image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=1000&auto=format&fit=crop", // Real doctor photo
};

export const REVIEWS: Review[] = [
  {
    id: 1,
    name: "Sarah Jenkins",
    rating: 5,
    text: "I've always been anxious about the dentist, but Dr. Nguyen and his team made me feel completely at ease. The same-day crown service was a game changer!",
    date: "2 weeks ago"
  },
  {
    id: 2,
    name: "Michael Ross",
    rating: 5,
    text: "Clean, modern office and incredibly friendly staff. They explained my insurance coverage clearly before doing any work. Highly recommended.",
    date: "1 month ago"
  },
  {
    id: 3,
    name: "Elena Rodriguez",
    rating: 5,
    text: "Best dental experience in Little Rock. My invisalign results are amazing. Thank you Little Rock Dentistry!",
    date: "2 months ago"
  }
];

export const FAQS: FAQItem[] = [
  {
    question: "Do you accept my insurance?",
    answer: "We accept most major insurance plans including Delta Dental, BlueCross BlueShield, and Cigna. Our team will happily verify your benefits before your appointment."
  },
  {
    question: "What if I have a dental emergency?",
    answer: "We reserve time daily for emergency appointments. Please call us immediately at 501-224-6333 if you are experiencing severe pain or trauma."
  },
  {
    question: "How long does a same-day crown take?",
    answer: "With our CEREC technology, the entire process—from preparation to final placement—typically takes about 2 hours in a single visit."
  },
  {
    question: "Are you accepting new patients?",
    answer: "Yes! We are always happy to welcome new smiles to our Little Rock Dentistry family."
  }
];