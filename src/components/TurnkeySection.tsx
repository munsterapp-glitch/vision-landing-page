import { useEffect, useState } from 'react';
import { BrainCircuit, ChevronRight, Server, Workflow } from 'lucide-react';

export function TurnkeySection() {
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
      id="komplettsystem"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-[#1B2530] py-20 text-white md:py-28"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      {!reducedMotion && (
        <video
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-65' : 'opacity-0'
          }`}
          src="/assets/aistudio/video_camac_i_jezero_magla_763e065e.mp4"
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
            'linear-gradient(90deg, rgba(20, 32, 42, 0.88) 0%, rgba(20, 32, 42, 0.45) 100%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <h2
            className="text-[clamp(2.6rem,6.2vw,5.4rem)] font-extrabold leading-none tracking-[-0.02em] text-white"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Komplettsystem
          </h2>

          <p className="mt-10 max-w-[36rem] text-[clamp(1.3rem,2vw,1.7rem)] font-bold leading-snug text-white">
            Schlüsselfertig: Hosting, n8n-Backend und KI-Integration aus einer Hand.
          </p>

          <a
            href="#kontakt"
            className="mt-10 flex max-w-[30rem] items-center justify-between gap-10 rounded-[44px] border-2 border-white px-9 py-6 text-base font-medium text-white transition-colors duration-200 hover:bg-white hover:text-[#1B2530]"
          >
            <span>Komplettsystem anfragen</span>
            <ChevronRight className="h-6 w-6 shrink-0" aria-hidden="true" />
          </a>
        </div>

        <div className="lg:pt-6">
          <p className="text-sm font-normal uppercase tracking-wide text-white/95">
            Schlüsselfertige Plattform
          </p>

          <p className="mt-8 text-[clamp(1.35rem,2.1vw,1.9rem)] font-light leading-snug text-white">
            Wir liefern eine Plattform, die Ihre Abläufe ab dem ersten Tag trägt,{' '}
            <span className="text-[#F5C400]">betriebsbereit übergeben</span> und auf Wunsch von uns weiterbetrieben.
          </p>

          <ul className="mt-8 grid gap-4 font-bold text-white">
            <li className="flex items-center gap-3">
              <Server className="h-6 w-6 shrink-0 text-[#14DDD6]" aria-hidden="true" />
              <span>Docker-Hosting auf Hetzner Cloud, EU-Standort</span>
            </li>
            <li className="flex items-center gap-3">
              <Workflow className="h-6 w-6 shrink-0 text-[#14DDD6]" aria-hidden="true" />
              <span>n8n als zentrales Backend für Workflows</span>
            </li>
            <li className="flex items-center gap-3">
              <BrainCircuit className="h-6 w-6 shrink-0 text-[#14DDD6]" aria-hidden="true" />
              <span>KI lokal (Ollama) oder per OpenAI, je nach Datenlage</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
