import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { AboutSection } from './components/AboutSection';
import { LegalitySection } from './components/LegalitySection';
import { VisionSection } from './components/VisionSection';
import { ServicesSection } from './components/ServicesSection';
import { CargoSection } from './components/CargoSection';
import { LiveMaritimeTrafficWidget } from './components/LiveMaritimeTrafficWidget';
import { WorkflowSection } from './components/WorkflowSection';
import { InquiryCalculator } from './components/InquiryCalculator';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { Footer } from './components/Footer';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [lang, setLang] = useState<'ID' | 'EN'>('ID');

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500 selection:text-slate-950">
      {/* Top Navbar */}
      <Navbar 
        onOpenProfileModal={() => setIsModalOpen(true)} 
        lang={lang} 
        setLang={setLang} 
      />

      {/* Main Content Sections */}
      <main>
        <Hero 
          onOpenProfileModal={() => setIsModalOpen(true)} 
          lang={lang} 
        />

        <AboutSection lang={lang} />

        <LegalitySection 
          onOpenProfileModal={() => setIsModalOpen(true)} 
          lang={lang} 
        />

        <VisionSection lang={lang} />

        <ServicesSection lang={lang} />

        <CargoSection lang={lang} />

        <LiveMaritimeTrafficWidget lang={lang} />

        <WorkflowSection lang={lang} />

        <InquiryCalculator lang={lang} />

        <FaqSection lang={lang} />

        <ContactSection lang={lang} />
      </main>

      {/* Footer */}
      <Footer 
        onOpenProfileModal={() => setIsModalOpen(true)} 
        lang={lang} 
      />

      {/* Full 8-page PDF Profile Interactive Modal */}
      <CompanyProfileModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </div>
  );
}
