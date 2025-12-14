import React from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { FeaturedService } from './components/FeaturedService';
import { Staff } from './components/Staff';
import { NewPatients } from './components/NewPatients';
import { Testimonials } from './components/Testimonials';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen text-slate-900 font-sans">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <FeaturedService />
        <Staff />
        <NewPatients />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default App;