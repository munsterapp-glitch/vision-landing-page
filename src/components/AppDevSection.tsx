import { useEffect, useState } from 'react';
import { ChevronRight } from 'lucide-react';

export function AppDevSection() {
  const [videoReady, setVideoReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section
      id="apps"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-[#0E8F8A] py-20 text-white md:py-28"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      {!reducedMotion && (
        <video
          className={`absolute inset-0 -z-20 h-full w-full object-cover mix-blend-screen transition-opacity duration-700 ${
            videoReady ? 'opacity-80' : 'opacity-0'
          }`}
          src="/assets/aistudio/218489_medium_ffc94152.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setVideoReady(true)}
        />
      )}

      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(10, 100, 105, 0.80) 0%, rgba(14, 143, 138, 0.35) 100%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2
            className="text-[clamp(3rem,7vw,6rem)] font-extrabold leading-none tracking-[-0.02em] text-white"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Entwickeln
          </h2>

          <p className="mt-10 max-w-[36rem] text-[clamp(1.3rem,2vw,1.7rem)] font-bold leading-snug text-white">
            Maßgeschneiderte Web- und Mobile-Apps für Ihr Unternehmen: effizienter arbeiten, Kosten senken, volle Kontrolle behalten.
          </p>

          <a
            href="#kontakt"
            className="mt-10 flex max-w-[30rem] items-center justify-between gap-10 rounded-[44px] border-2 border-white px-9 py-6 text-base font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#1B2530]"
          >
            <span>App- &amp; Backend-Entwicklung</span>
            <ChevronRight className="h-6 w-6 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="lg:pt-6">
          <p className="text-sm font-normal uppercase tracking-wide text-white/95">
            App- &amp; Backend-Entwicklung
          </p>

          <p className="mt-8 text-[clamp(1.35rem,2.1vw,1.9rem)] font-light leading-snug text-white">
            Wir ersetzen Excel-Chaos und starre Standard-Software durch{' '}
            <span className="text-[#F5C400]">
              individuelle Fach- und Workflow-Apps
            </span>
            , die exakt zu Ihren Abläufen passen – inklusive klarer Benutzerrollen, Echtzeit-Datenabgleich und voller Datensouveränität auf Ihrem eigenen Server.
          </p>
        </div>
      </div>
    </section>
  );
}
