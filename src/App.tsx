import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { AppDevSection } from './components/AppDevSection';
import { IndustrySolutionsSection } from './components/IndustrySolutionsSection';
import { TurnkeySection } from './components/TurnkeySection';
import { CaseStudySection } from './components/CaseStudySection';
import { ProcessSection } from './components/ProcessSection';
import { FaqSection } from './components/FaqSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { LegalModal, type LegalModalType } from './components/LegalModal';

export default function App() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(null);

  return (
    <div className="min-h-screen bg-white text-ink">
      <Navbar />
      <main>
        <Hero />
        <ServicesSection />
        <AppDevSection />
        <IndustrySolutionsSection />
        <TurnkeySection />
        <CaseStudySection />
        <ProcessSection />
        <FaqSection />
        <ContactSection onOpenLegal={(modal) => setLegalModal(modal)} />
      </main>
      <Footer onOpenLegal={(modal) => setLegalModal(modal)} />
      <LegalModal activeModal={legalModal} onClose={() => setLegalModal(null)} />
    </div>
  );
}
