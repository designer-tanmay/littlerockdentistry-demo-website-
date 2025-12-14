import React from 'react';
import { Facebook, Instagram, Twitter } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          
          <div className="text-center md:text-left">
            <span className="font-bold text-xl text-white">Little Rock <span className="text-primary-500">Dentistry</span></span>
            <p className="text-sm text-slate-500 mt-2">© {new Date().getFullYear()} All rights reserved.</p>
          </div>

          <div className="flex gap-6">
            <a href="#" className="hover:text-primary-400 transition-colors"><Facebook size={20} /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Instagram size={20} /></a>
            <a href="#" className="hover:text-primary-400 transition-colors"><Twitter size={20} /></a>
          </div>

        </div>
      </div>
    </footer>
  );
};
