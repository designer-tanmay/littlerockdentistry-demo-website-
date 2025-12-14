import React from 'react';
import { Reveal } from './ui/Reveal';
import { Heart, Shield, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-primary-50 scroll-mt-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Reveal>
            <h2 className="text-primary-600 font-semibold tracking-wide uppercase mb-3">Our Mission</h2>
          </Reveal>
          <Reveal delay={100}>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8">
              Helping you maintain a healthy smile that lasts a lifetime.
            </h3>
          </Reveal>
          <Reveal delay={200}>
            <p className="text-lg text-slate-600 leading-relaxed mb-12">
              At Little Rock Dentistry, we believe that dental care is about more than just teeth—it's about people. 
              Our philosophy is rooted in listening to your needs, understanding your goals, and providing gentle, 
              personalized care in a comfortable environment.
            </p>
          </Reveal>

          <Reveal delay={300}>
            <div className="grid md:grid-cols-3 gap-8 text-left">
              <div className="bg-white p-6 rounded-xl shadow-sm border border-primary-100">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <Heart size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Patient-First Approach</h4>
                <p className="text-slate-500 text-sm">Your comfort is our priority. We take the time to explain every procedure and answer every question.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-primary-100">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <Shield size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Preventive Focus</h4>
                <p className="text-slate-500 text-sm">We emphasize prevention and education to help you avoid complex dental issues down the road.</p>
              </div>
              <div className="bg-white p-6 rounded-xl shadow-sm border border-primary-100">
                <div className="w-12 h-12 bg-primary-100 text-primary-600 rounded-lg flex items-center justify-center mb-4">
                  <Sparkles size={24} />
                </div>
                <h4 className="font-bold text-slate-900 mb-2">Modern Technology</h4>
                <p className="text-slate-500 text-sm">Utilizing the latest digital scanners and imaging for precise, minimally invasive treatments.</p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};