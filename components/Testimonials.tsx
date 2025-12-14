import React from 'react';
import { REVIEWS } from '../constants';
import { Star, Quote } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const Testimonials: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white">
      <div className="container mx-auto px-4 md:px-6">
        <Reveal>
          <div className="flex flex-col items-center text-center mb-16">
            <div className="w-12 h-12 bg-primary-600 rounded-full flex items-center justify-center mb-6">
              <Quote fill="currentColor" className="text-white" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Patient Stories</h2>
            <p className="text-slate-400 text-lg max-w-2xl">
              Don't just take our word for it. Here is what our community is saying about their experience at Little Rock Dentistry.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {REVIEWS.map((review, i) => (
            <Reveal key={review.id} delay={i * 150}>
              <div className="bg-slate-800 p-8 rounded-2xl relative border border-slate-700 h-full flex flex-col hover:bg-slate-750 transition-colors">
                <div className="flex gap-1 text-amber-400 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                  ))}
                </div>
                <p className="text-slate-300 italic mb-6 flex-grow">"{review.text}"</p>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-700/50">
                  <span className="font-bold text-white">{review.name}</span>
                  <span className="text-xs text-slate-500">{review.date}</span>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        
        <Reveal delay={400}>
          <div className="text-center mt-12">
            <a href="#" className="inline-block text-primary-400 hover:text-primary-300 border-b border-primary-400/30 pb-0.5 transition-colors">
              Read all 200+ reviews on Google
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
};
