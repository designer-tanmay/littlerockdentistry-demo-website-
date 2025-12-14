import React from 'react';
import { Reveal } from './ui/Reveal';
import { Scan, Monitor, CheckCircle2 } from 'lucide-react';

export const FeaturedService: React.FC = () => {
  return (
    <section id="featured" className="py-24 bg-slate-900 text-white overflow-hidden relative scroll-mt-28">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ccd6e0 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <Reveal>
              <div className="inline-block bg-primary-900/50 border border-primary-700 text-primary-300 px-4 py-1.5 rounded-full text-sm font-medium mb-6">
                Advanced Technology
              </div>
            </Reveal>
            
            <Reveal delay={100}>
              <h2 className="text-3xl md:text-5xl font-bold mb-6">Same-Day Crowns with CEREC®</h2>
            </Reveal>
            
            <Reveal delay={200}>
              <p className="text-slate-300 text-lg mb-8 leading-relaxed">
                Forget temporary crowns and multiple visits. Using advanced CAD/CAM technology, 
                we design, mill, and place your permanent ceramic crown in a single appointment.
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary-400 border border-slate-700">
                    <Scan size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">1. Digital Scan</h4>
                    <p className="text-slate-400 text-sm">No goopy impressions. We take a precise 3D digital scan of your tooth.</p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary-400 border border-slate-700">
                    <Monitor size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">2. Custom Design</h4>
                    <p className="text-slate-400 text-sm">Your crown is designed digitally to match your bite and smile perfectly.</p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-primary-400 border border-slate-700">
                    <CheckCircle2 size={24} />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold mb-1">3. Immediate Placement</h4>
                    <p className="text-slate-400 text-sm">We mill the crown onsite and place it securely. You leave with your new smile.</p>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          <div className="relative">
            <Reveal delay={400}>
              <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl">
                 {/* Abstract representation of CAD/CAM software */}
                 <div className="bg-slate-800 aspect-video w-full relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-32 h-32 border-2 border-primary-500 rounded-lg animate-pulse absolute"></div>
                        <img src="https://picsum.photos/id/119/800/600" alt="Digital Dentistry" className="opacity-50 object-cover w-full h-full mix-blend-overlay" />
                        <div className="relative z-10 text-center">
                           <div className="text-4xl font-mono text-primary-400 mb-2">3D MODEL</div>
                           <div className="text-xs text-slate-400 uppercase tracking-widest">Processing...</div>
                        </div>
                    </div>
                 </div>
                 <div className="bg-slate-900 p-6 border-t border-slate-800">
                    <div className="flex justify-between items-center text-sm text-slate-400">
                       <span>Status: <span className="text-primary-400">Ready for Milling</span></span>
                       <span>Est. Time: <span className="text-white">45 mins</span></span>
                    </div>
                 </div>
              </div>
            </Reveal>
          </div>

        </div>
      </div>
    </section>
  );
};