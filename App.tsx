
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Mission from './components/Mission';
import ContactForm from './components/ContactForm';
import ChatBot from './components/ChatBot';
import { SectionId } from './types';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<SectionId>(SectionId.Home);

  useEffect(() => {
    const handleScroll = () => {
      const sections = Object.values(SectionId);
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative min-h-screen">
      <Header activeSection={activeSection} />
      
      <main>
        <section id={SectionId.Home}>
          <Hero />
        </section>
        
        <section id={SectionId.Services} className="py-20 bg-white">
          <Services />
        </section>
        
        <section id={SectionId.WhyUs} className="py-20 bg-slate-50">
          <WhyChooseUs />
        </section>
        
        <section id={SectionId.Mission} className="py-20 bg-indigo-900 text-white">
          <Mission />
        </section>
        
        <section id={SectionId.Contact} className="py-20 bg-white">
          <ContactForm />
        </section>
      </main>

      <footer className="bg-slate-900 text-slate-400 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <h2 className="text-2xl font-bold text-white mb-2">Gujjar Retails</h2>
            <p className="max-w-xs">Building businesses, not just stores. Your partner in smarter eCommerce growth.</p>
          </div>
          <div className="flex gap-8">
            <a href={`#${SectionId.Services}`} className="hover:text-white transition-colors">Services</a>
            <a href={`#${SectionId.WhyUs}`} className="hover:text-white transition-colors">Why Us</a>
            <a href={`#${SectionId.Contact}`} className="hover:text-white transition-colors">Contact</a>
          </div>
          <div className="text-sm">
            © {new Date().getFullYear()} Gujjar Retails. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Persistent Floating AI Consultant */}
      <ChatBot />
    </div>
  );
};

export default App;
