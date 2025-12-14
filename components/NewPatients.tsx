import React, { useState } from 'react';
import { Reveal } from './ui/Reveal';
import { FileText, CalendarCheck, ChevronDown, ChevronUp, CreditCard } from 'lucide-react';
import { FAQS } from '../constants';

export const NewPatients: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <section id="new-patients" className="py-24 bg-white scroll-mt-28">
      <div className="container mx-auto px-4 md:px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Reveal>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Patient Resources</h2>
            <p className="text-slate-600 text-lg">
              We want your first visit to be seamless. Download forms ahead of time, check your insurance, or find answers to common questions.
            </p>
          </Reveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          
          {/* Left: Actions & Insurance */}
          <div>
            <Reveal>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8 mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">New Patient Forms</h3>
                <p className="text-slate-600 mb-6">Save time by filling out your health history before you arrive.</p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="flex-1 bg-white border border-slate-200 text-slate-700 hover:border-primary-400 hover:text-primary-600 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 group">
                    <FileText size={18} />
                    Download PDF
                  </button>
                  <button className="flex-1 bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 shadow-lg shadow-primary-200">
                    <CalendarCheck size={18} />
                    Request Visit
                  </button>
                </div>
              </div>
            </Reveal>

            <Reveal delay={200}>
              <div className="bg-slate-50 border border-slate-100 rounded-2xl p-8">
                <h3 className="text-xl font-bold text-slate-900 mb-6">Insurance & Financing</h3>
                <div className="space-y-6">
                  <div>
                    <p className="text-sm font-semibold text-slate-500 uppercase tracking-wide mb-3">We Accept</p>
                    <div className="flex flex-wrap gap-4 items-center opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
                       <span className="text-xl font-bold text-slate-800">Delta Dental</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                       <span className="text-xl font-bold text-blue-800">BCBS</span>
                       <span className="w-1.5 h-1.5 rounded-full bg-slate-300"></span>
                       <span className="text-xl font-bold text-orange-600">Cigna</span>
                    </div>
                  </div>
                  
                  <div className="border-t border-slate-200 pt-6">
                    <div className="flex items-center gap-3 mb-2">
                       <CreditCard className="text-primary-600" />
                       <h4 className="font-bold text-slate-900">Flexible Payment Options</h4>
                    </div>
                    <p className="text-slate-600 text-sm">
                      We offer CareCredit financing to make your treatment plan affordable. 0% interest options available for 12 months.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Right: FAQ */}
          <div>
            <Reveal delay={200}>
              <h3 className="text-2xl font-bold text-slate-900 mb-8">Frequently Asked Questions</h3>
              <div className="space-y-4">
                {FAQS.map((faq, index) => (
                  <div key={index} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                    <button 
                      onClick={() => toggleFaq(index)}
                      className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 transition-colors"
                    >
                      <span className="font-semibold text-slate-800 pr-4">{faq.question}</span>
                      {openFaq === index ? <ChevronUp size={20} className="text-primary-500" /> : <ChevronDown size={20} className="text-slate-400" />}
                    </button>
                    <div 
                      className={`overflow-hidden transition-all duration-300 ease-in-out ${openFaq === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="p-5 pt-0 text-slate-600 text-sm leading-relaxed border-t border-slate-100 mt-2">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};