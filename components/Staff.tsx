import React from 'react';
import { Reveal } from './ui/Reveal';
import { DR_NGUYEN } from '../constants';
import { Award, GraduationCap } from 'lucide-react';

export const Staff: React.FC = () => {
  return (
    <section id="staff" className="py-24 bg-primary-50/50 scroll-mt-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          <div className="w-full lg:w-1/2">
            <Reveal>
               <div className="relative">
                 <div className="absolute -inset-4 bg-white rounded-full shadow-lg opacity-50 blur-lg animate-pulse-slow"></div>
                 <img 
                   src={DR_NGUYEN.image} 
                   alt={DR_NGUYEN.name} 
                   className="relative rounded-2xl shadow-xl w-full max-w-md mx-auto lg:mx-0 object-cover aspect-[4/5]"
                 />
                 <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-xl shadow-lg max-w-[200px] hidden md:block">
                    <p className="text-4xl font-bold text-primary-600 mb-1">15+</p>
                    <p className="text-sm text-slate-600 font-medium">Years of Clinical Excellence</p>
                 </div>
               </div>
            </Reveal>
          </div>

          <div className="w-full lg:w-1/2">
            <Reveal delay={200}>
              <h4 className="text-primary-600 font-bold uppercase tracking-wide mb-2">Meet the Dentist</h4>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">{DR_NGUYEN.name}</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                {DR_NGUYEN.bio}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="grid sm:grid-cols-2 gap-6 mb-10">
                 <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                    <GraduationCap className="text-primary-500 mt-1" />
                    <div>
                       <h5 className="font-bold text-slate-900">Education</h5>
                       <p className="text-sm text-slate-500">DDS, University of Tennessee College of Dentistry</p>
                    </div>
                 </div>
                 <div className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm flex items-start gap-3">
                    <Award className="text-primary-500 mt-1" />
                    <div>
                       <h5 className="font-bold text-slate-900">Certifications</h5>
                       <p className="text-sm text-slate-500">Fellow of the Academy of General Dentistry</p>
                    </div>
                 </div>
              </div>
            </Reveal>

            <Reveal delay={400}>
              <h5 className="font-bold text-slate-900 mb-4">Areas of Focus:</h5>
              <div className="flex flex-wrap gap-2">
                {DR_NGUYEN.specialties.map(spec => (
                  <span key={spec} className="bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-full text-sm font-medium hover:border-primary-300 hover:text-primary-700 transition-colors cursor-default">
                    {spec}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};