import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Reveal } from './ui/Reveal';

export const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Thank you! We will contact you shortly.");
      setFormState({ name: '', email: '', message: '' });
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 bg-slate-50 scroll-mt-28">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-12 rounded-3xl overflow-hidden bg-white shadow-xl">
          
          {/* Contact Info & Map */}
          <div className="bg-slate-900 text-white p-10 lg:p-14 flex flex-col justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-8">Visit Us</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="text-primary-400 mt-1" />
                  <div>
                    <p className="font-semibold text-lg">Little Rock Dentistry</p>
                    <p className="text-slate-400">123 Chenal Parkway, Suite 100<br />Little Rock, AR 72211</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Phone className="text-primary-400" />
                  <p className="font-semibold">(501) 224-6333</p>
                </div>
                <div className="flex items-center gap-4">
                  <Mail className="text-primary-400" />
                  <p className="font-semibold">hello@littlerockdentistry.com</p>
                </div>
                <div className="flex items-start gap-4">
                  <Clock className="text-primary-400 mt-1" />
                  <div className="text-slate-400 text-sm">
                    <p className="flex justify-between w-48"><span className="text-white">Mon - Thu:</span> 8:00am - 5:00pm</p>
                    <p className="flex justify-between w-48"><span className="text-white">Fri:</span> 8:00am - 12:00pm</p>
                    <p className="flex justify-between w-48"><span className="text-white">Sat - Sun:</span> Closed</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-12 w-full h-48 bg-slate-800 rounded-xl overflow-hidden relative opacity-80 hover:opacity-100 transition-opacity">
              {/* Placeholder for real Google Maps Embed */}
              <iframe 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                loading="lazy" 
                allowFullScreen 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3278.4!2d-92.4!3d34.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDQyJzAwLjAiTiA5MsKwMjQnMDAuMCJX!5e0!3m2!1sen!2sus!4v1620000000000!5m2!1sen!2sus"
                className="grayscale hover:grayscale-0 transition-all duration-500"
              ></iframe>
            </div>
          </div>

          {/* Form */}
          <div className="p-10 lg:p-14">
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Get in Touch</h2>
            <p className="text-slate-500 mb-8">Questions? Ready to book? Send us a note.</p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  required
                  value={formState.name}
                  onChange={e => setFormState({...formState, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  placeholder="Jane Doe"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  value={formState.email}
                  onChange={e => setFormState({...formState, email: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                  placeholder="jane@example.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Message</label>
                <textarea 
                  rows={4}
                  required
                  value={formState.message}
                  onChange={e => setFormState({...formState, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                  placeholder="I'm interested in a check-up..."
                ></textarea>
              </div>
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-lg shadow-lg shadow-primary-200 transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-70"
              >
                {isSubmitting ? 'Sending...' : (
                  <>Send Message <Send size={18} /></>
                )}
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};