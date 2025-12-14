import React from 'react';
import { ArrowRight, Star } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden pt-20">
      {/* Background Decor */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 z-0">
            <img 
                src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?q=80&w=2670&auto=format&fit=crop" 
                alt="Smiling Background" 
                className="w-full h-full object-cover object-center"
            />
        </div>
        {/* Gradient overlay for text readability - stronger on left, transparent on right */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/90 to-slate-50/20 z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        
        {/* Content */}
        <div className="max-w-xl">
          <Reveal>
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-3 py-1 rounded-full border border-primary-100 mb-6 shadow-sm">
              <span className="flex text-amber-400"><Star size={14} fill="currentColor" /></span>
              <span className="text-xs font-semibold text-slate-600 uppercase tracking-wide">Voted #1 in Little Rock</span>
            </div>
          </Reveal>
          
          <Reveal delay={100}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight mb-6">
              Comprehensive Dental Care in <span className="text-primary-600 relative inline-block">
                Little Rock
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary-200 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                  <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
          </Reveal>

          <Reveal delay={200}>
            <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
              Experience gentle, advanced dentistry for the whole family. From preventive checkups to complete smile makeovers, we are dedicated to your long-term health.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-xl text-lg font-semibold shadow-xl shadow-primary-200 transition-all hover:scale-105 active:scale-95 flex items-center justify-center gap-2 group">
                Schedule Appointment
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="bg-white/80 hover:bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-xl text-lg font-semibold shadow-sm transition-all hover:border-primary-200 hover:text-primary-600 flex items-center justify-center backdrop-blur-sm">
                Call (501) 224-6333
              </button>
            </div>
          </Reveal>

          <Reveal delay={400}>
            <div className="mt-10 flex items-center gap-4 text-sm text-slate-600 font-medium">
              <div className="flex -space-x-2">
                {[1,2,3,4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://picsum.photos/id/${i + 50}/100/100`} alt="Patient" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <p>Trusted by 2,000+ local families</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};