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
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-[#0F172A] py-20 text-white md:py-28"
      style={{ fontFamily: 'var(--font-display)' }}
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
            'linear-gradient(90deg, rgba(15, 23, 42, 0.9) 0%, rgba(15, 23, 42, 0.52) 100%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#38BDF8]">
            Managed Infrastruktur
          </p>
          <h2 className="mt-3 text-[clamp(2.6rem,6.2vw,5.4rem)] font-extrabold leading-none tracking-[-0.03em] text-white">
            Komplettsystem
          </h2>

          <p className="mt-8 max-w-[36rem] text-[clamp(1.25rem,1.9vw,1.6rem)] font-semibold leading-snug text-slate-200">
            Schlüsselfertig: Hosting, n8n-Backend und KI-Integration{' '}
            <strong className="font-bold text-white">aus einer Hand</strong>.
          </p>

          <div className="mt-10">
            <a
              href="#kontakt"
              className="group inline-flex min-h-[52px] items-center justify-between gap-5 rounded-full px-8 py-3.5 text-sm font-bold uppercase tracking-wide text-white shadow-[0_12px_28px_-6px_rgba(37,99,235,0.5)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(6,182,212,0.55)]"
              style={{
                backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
              }}
            >
              <span>Komplettsystem anfragen</span>
              <ChevronRight
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#38BDF8]">
            Schlüsselfertige Plattform
          </p>

          <p className="mt-6 text-[clamp(1.35rem,2.1vw,1.9rem)] font-normal leading-snug text-slate-200">
            Wir liefern eine Plattform, die Ihre Abläufe ab dem ersten Tag trägt,{' '}
            <span
              className="bg-clip-text font-bold text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #38BDF8 0%, #06B6D4 100%)',
              }}
            >
              betriebsbereit übergeben
            </span>{' '}
            und auf Wunsch von uns weiterbetrieben.
          </p>

          <ul className="mt-8 grid gap-4 font-semibold text-white">
            <li className="flex items-center gap-3">
              <Server className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>Docker-Hosting auf Hetzner Cloud, EU-Standort</span>
            </li>
            <li className="flex items-center gap-3">
              <Workflow className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>n8n als zentrales Backend für Workflows</span>
            </li>
            <li className="flex items-center gap-3">
              <BrainCircuit className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>KI lokal (Ollama) oder per OpenAI, je nach Datenlage</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
