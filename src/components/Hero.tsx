import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_PILLARS, TECH_STACK } from '../data/landingData';

export function Hero() {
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
    <section id="top" className="pt-[72px]">
      <div className="relative isolate flex min-h-[calc(100dvh-72px)] flex-col justify-between overflow-hidden bg-ink text-white">
        {/* Background video with measured contrast scrim */}
        {!reducedMotion && (
          <video
            className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-90' : 'opacity-0'
            }`}
            src="/assets/aistudio/hero1.mp4_5239d0c0.mp4"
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
              'linear-gradient(180deg, rgba(15, 23, 42, 0.72) 0%, rgba(11, 74, 78, 0.48) 48%, rgba(15, 23, 42, 0.92) 100%)',
          }}
        />

        {/* Main Hero Proposition */}
        <div className="mx-auto w-full max-w-[1400px] px-5 pt-14 md:px-10 md:pt-20 lg:pt-24">
          <p className="text-sm font-medium text-teal">
            Enterprise-KI · Prozessautomatisierung · Individualsoftware
          </p>

          <h1 className="mt-4 max-w-4xl text-[clamp(2.75rem,7.2vw,6.25rem)] font-extrabold leading-[0.98] tracking-tight text-white">
            Prozesse automatisieren.
          </h1>

          <p className="mt-6 max-w-[40rem] text-[clamp(1.125rem,1.75vw,1.375rem)] font-normal leading-relaxed text-white/90">
            Wir machen Organisationen fit für Enterprise-KI, Workflow-Automatisierung und maßgeschneiderte Software – DSGVO-konform und in der EU gehostet.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-5">
            <a
              href="#kontakt"
              className="inline-flex min-h-[48px] items-center gap-2.5 rounded-md bg-teal px-6 py-3 text-sm font-bold text-ink transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0"
            >
              Kostenlose Erstanalyse buchen
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#case"
              className="inline-flex min-h-[44px] items-center text-sm font-medium text-white/85 underline underline-offset-4 transition-colors duration-150 hover:text-teal whitespace-nowrap shrink-0"
            >
              Fallstudie ansehen (−90 % Aufwand)
            </a>
          </div>
        </div>

        {/* Bottom 3-Pillar Strategic Anchor Grid */}
        <div className="mx-auto mt-14 w-full max-w-[1400px] px-5 pb-12 md:px-10 md:pb-14">
          <div className="grid gap-8 md:grid-cols-3">
            {HERO_PILLARS.map((pillar) => (
              <a
                key={pillar.index}
                href={pillar.href}
                className="group block border-t border-white/25 pt-5 transition-colors duration-150 hover:border-teal"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-white/70">
                  <span className="font-mono tabular-nums text-teal">{pillar.index}</span>
                  <span aria-hidden="true">·</span>
                  <span>{pillar.label}</span>
                </div>
                <p className="mt-2 font-display text-2xl font-bold tracking-tight text-white transition-colors duration-150 group-hover:text-teal md:text-[1.75rem]">
                  {pillar.title}
                </p>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Unboxed Stack Strip */}
      <div className="border-b border-white/10 bg-ink text-sm text-white">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-4 gap-y-2 px-5 py-6 md:px-10">
          <span className="font-medium text-teal whitespace-nowrap">Technologie-Stack</span>
          <span className="text-white/30" aria-hidden="true">
            /
          </span>
          <p className="font-mono text-xs leading-relaxed text-white/85 md:text-sm">
            {TECH_STACK.join(' · ')}
          </p>
        </div>
      </div>
    </section>
  );
}
