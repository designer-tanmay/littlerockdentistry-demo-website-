import React, { useState, useEffect } from 'react';
import { Menu, X, Phone, Calendar } from 'lucide-react';
import { NAV_ITEMS } from '../constants';

export const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm py-3' : 'bg-transparent py-5'
      }`}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center text-white font-bold text-xl group-hover:bg-primary-600 transition-colors">
            L
          </div>
          <span className={`font-bold text-xl tracking-tight transition-colors ${isScrolled ? 'text-slate-800' : 'text-slate-900'}`}>
            Little Rock <span className="text-primary-600">Dentistry</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className={`text-sm font-medium hover:text-primary-600 transition-colors ${isScrolled ? 'text-slate-600' : 'text-slate-700'}`}
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center gap-4">
          <a href="tel:5012246333" className="flex items-center gap-2 text-slate-600 hover:text-primary-600 font-medium text-sm">
            <Phone size={16} />
            <span>(501) 224-6333</span>
          </a>
          <button className="bg-primary-600 hover:bg-primary-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg shadow-primary-200 transition-all hover:scale-105 active:scale-95 flex items-center gap-2">
            <Calendar size={16} />
            Schedule
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden p-2 text-slate-700"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-xl p-4 md:hidden flex flex-col gap-4 animate-fade-in-up">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-slate-600 font-medium py-2 border-b border-slate-50 hover:text-primary-600"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a href="tel:5012246333" className="flex items-center gap-2 text-slate-600 font-medium py-2">
            <Phone size={16} /> (501) 224-6333
          </a>
          <button className="bg-primary-600 text-white w-full py-3 rounded-lg font-semibold shadow-md">
            Schedule Appointment
          </button>
        </div>
      )}
    </header>
  );
};
