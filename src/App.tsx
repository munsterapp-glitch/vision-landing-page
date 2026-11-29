import { Suspense, lazy, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ChatWidgetButton } from './components/ChatWidgetButton';
import type { LegalModalType } from './components/LegalModal';

const ServicesSection = lazy(() =>
  import('./components/ServicesSection').then((m) => ({ default: m.ServicesSection }))
);
const AppDevSection = lazy(() =>
  import('./components/AppDevSection').then((m) => ({ default: m.AppDevSection }))
);
const IndustrySolutionsSection = lazy(() =>
  import('./components/IndustrySolutionsSection').then((m) => ({
    default: m.IndustrySolutionsSection,
  }))
);
const TurnkeySection = lazy(() =>
  import('./components/TurnkeySection').then((m) => ({ default: m.TurnkeySection }))
);
const CaseStudySection = lazy(() =>
  import('./components/CaseStudySection').then((m) => ({ default: m.CaseStudySection }))
);
const ProcessSection = lazy(() =>
  import('./components/ProcessSection').then((m) => ({ default: m.ProcessSection }))
);
const FaqSection = lazy(() =>
  import('./components/FaqSection').then((m) => ({ default: m.FaqSection }))
);
const ContactWireframeMesh = lazy(() =>
  import('./components/ContactWireframeMesh').then((m) => ({
    default: m.ContactWireframeMesh,
  }))
);
const ContactSection = lazy(() =>
  import('./components/ContactSection').then((m) => ({ default: m.ContactSection }))
);
const Footer = lazy(() =>
  import('./components/Footer').then((m) => ({ default: m.Footer }))
);
const LegalModal = lazy(() =>
  import('./components/LegalModal').then((m) => ({ default: m.LegalModal }))
);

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
        <Suspense fallback={<div className="min-h-[420px] bg-white" aria-hidden="true" />}>
          <ServicesSection />
          <AppDevSection />
          <IndustrySolutionsSection />
          <TurnkeySection />
          <CaseStudySection />
          <ProcessSection />
          <FaqSection />
        </Suspense>
      </main>
      <div className="relative overflow-hidden border-t border-slate-200/80 bg-[#F8FAFC]">
        <Suspense fallback={<div className="min-h-[540px] bg-[#F8FAFC]" aria-hidden="true" />}>
          <ContactWireframeMesh />
          <ContactSection onOpenLegal={openLegal} />
          <Footer onOpenLegal={openLegal} />
        </Suspense>
      </div>
      {legalModal && (
        <Suspense fallback={null}>
          <LegalModal activeModal={legalModal} onClose={closeLegal} />
        </Suspense>
      )}
      <ChatWidgetButton />
    </div>
  );
}
