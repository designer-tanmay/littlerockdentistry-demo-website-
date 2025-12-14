import React from 'react';
import { SERVICES } from '../constants';
import { Reveal } from './ui/Reveal';
import { ArrowRight } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-24 bg-white scroll-mt-28">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Header Section with Photo */}
        <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
          <div className="flex-1 text-left">
            <Reveal>
              <h2 className="text-primary-600 font-semibold tracking-wide uppercase mb-3">Our Expertise</h2>
            </Reveal>
            <Reveal delay={100}>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Complete Dentistry Under One Roof</h3>
            </Reveal>
            <Reveal delay={200}>
              <p className="text-slate-600 text-lg leading-relaxed">
                We focus on providing the highest quality care to keep your smile healthy for a lifetime. 
                Our modern approach combines advanced technology with a personal touch, ensuring every visit is comfortable and effective.
              </p>
            </Reveal>
          </div>
          
          <div className="flex-1 w-full max-w-lg">
             <Reveal delay={300}>
               <div className="relative">
                 <div className="absolute top-4 -right-4 w-full h-full bg-primary-100 rounded-2xl -z-10"></div>
                 <img 
                   src="https://images.unsplash.com/photo-1609840114035-3c981b782dfe?q=80&w=2670&auto=format&fit=crop" 
                   alt="Dental Expertise" 
                   className="rounded-2xl shadow-xl shadow-primary-100/20 object-cover aspect-video w-full" 
                 />
               </div>
             </Reveal>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 100} className="h-full">
              <div className="group h-full bg-slate-50 border border-slate-100 rounded-2xl p-8 hover:shadow-xl hover:shadow-primary-100/50 hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary-50 rounded-bl-full -mr-8 -mt-8 transition-transform group-hover:scale-110"></div>
                
                <div className="relative z-10">
                  <div className="w-14 h-14 bg-white rounded-xl shadow-sm flex items-center justify-center text-primary-600 mb-6 group-hover:bg-primary-600 group-hover:text-white transition-colors duration-300">
                    <service.icon size={28} strokeWidth={1.5} />
                  </div>
                  
                  <h4 className="text-xl font-bold text-slate-900 mb-3">{service.title}</h4>
                  <p className="text-slate-600 mb-6 leading-relaxed">
                    {service.description}
                  </p>
                  
                  <a href="#" className="inline-flex items-center text-primary-600 font-semibold text-sm hover:text-primary-700 transition-colors">
                    Learn more <ArrowRight size={16} className="ml-1" />
                  </a>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};