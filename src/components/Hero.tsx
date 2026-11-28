import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_PILLARS } from '../data/landingData';
import { TechStackCarousel } from './TechStackCarousel';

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
    <section id="top" style={{ fontFamily: 'var(--font-montserrat)' }}>
      <div className="relative isolate flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-[#0E8F8A] text-white">
        {/* Background video with teal-tinted scrim */}
        {!reducedMotion && (
          <video
            className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ${
              videoReady ? 'opacity-90' : 'opacity-0'
            }`}
            src="/assets/aistudio/video_planine_zelene_3781afbd.mp4"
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
              'linear-gradient(180deg, rgba(14, 143, 138, 0.72), rgba(10, 90, 100, 0.35) 55%, rgba(10, 60, 70, 0.70))',
          }}
        />

        {/* Main Hero Proposition */}
        <div className="mx-auto w-full max-w-[1400px] px-5 pt-28 md:px-10 md:pt-36">
          <h1
            className="text-[clamp(3rem,9.2vw,8.6rem)] font-extrabold leading-none tracking-[-0.02em] text-white"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Prozesse
            <br />
            automatisieren.
          </h1>

          <p className="mt-8 max-w-[44rem] text-[clamp(1.15rem,2vw,1.6rem)] font-light leading-snug text-white">
            Wir machen Organisationen fit für Enterprise-KI, Prozessautomatisierung und Individualsoftware, DSGVO-konform und in der EU gehostet.
          </p>

          <a
            href="#kontakt"
            className="mt-8 inline-flex min-h-[44px] items-center gap-2.5 rounded-full bg-white px-6 py-3 text-[0.8rem] font-bold uppercase tracking-wide text-[#1B2530] transition-colors duration-200 hover:bg-[#14DDD6] whitespace-nowrap shrink-0"
          >
            <span>Erstanalyse buchen</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Bottom 3-Pillar Grid aligned right on desktop */}
        <div className="mx-auto mt-16 grid w-full max-w-[1400px] gap-8 px-5 pb-14 md:grid-cols-3 md:px-10 lg:ml-auto lg:mr-0 lg:w-[72%] lg:pr-10">
          {HERO_PILLARS.map((pillar) => (
            <a
              key={pillar.index}
              href={pillar.href}
              className="group block border-l-2 border-[#5BB52F] pl-5 transition-colors duration-200"
            >
              <p className="text-sm font-medium uppercase text-white">
                {pillar.label}
              </p>
              <p
                className="mt-3 text-[clamp(1.6rem,2.6vw,2.4rem)] font-extrabold leading-[1.08] text-white transition-colors duration-200 group-hover:text-[#14DDD6]"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                {pillar.title}
              </p>
            </a>
          ))}
        </div>
      </div>

      {/* Infinite Left-Moving Technology Logo Carousel */}
      <TechStackCarousel />
    </section>
  );
}
