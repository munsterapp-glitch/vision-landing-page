import { useEffect, useState } from 'react';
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
import { ChatWidgetButton } from './components/ChatWidgetButton';

function getLegalModalFromLocation(): LegalModalType {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');
  const hash = window.location.hash.toLowerCase();
  if (path === '/datenschutz' || hash === '#datenschutz') return 'datenschutz';
  if (path === '/impressum' || hash === '#impressum') return 'impressum';
  return null;
}

export default function App() {
  const [legalModal, setLegalModal] = useState<LegalModalType>(() =>
    getLegalModalFromLocation()
  );

  useEffect(() => {
    const syncFromUrl = () => setLegalModal(getLegalModalFromLocation());
    window.addEventListener('popstate', syncFromUrl);
    window.addEventListener('hashchange', syncFromUrl);
    return () => {
      window.removeEventListener('popstate', syncFromUrl);
      window.removeEventListener('hashchange', syncFromUrl);
    };
  }, []);

  const openLegal = (modal: Exclude<LegalModalType, null>) => {
    setLegalModal(modal);
    window.history.pushState(null, '', `/${modal}`);
  };

  const closeLegal = () => {
    setLegalModal(null);
    if (
      window.location.pathname === '/datenschutz' ||
      window.location.pathname === '/impressum' ||
      window.location.hash === '#datenschutz' ||
      window.location.hash === '#impressum'
    ) {
      window.history.pushState(null, '', '/');
    }
  };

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
        <ContactSection onOpenLegal={openLegal} />
      </main>
      <Footer onOpenLegal={openLegal} />
      <LegalModal activeModal={legalModal} onClose={closeLegal} />
      <ChatWidgetButton />
    </div>
  );
}
