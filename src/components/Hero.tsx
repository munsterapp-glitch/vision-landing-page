import { useRef, type PointerEvent } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { HERO_PILLARS } from '../data/landingData';
import { DataFlowDiagram } from './DataFlowDiagram';
import { HeroScene3D, type PointerTarget } from './HeroScene3D';
import { TechStackCarousel } from './TechStackCarousel';
import { TiltCard } from './TiltCard';

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const pointerRef = useRef<PointerTarget>({ x: 0, y: 0, active: false });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return;
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    pointerRef.current.x = Math.max(-1, Math.min(1, nx));
    pointerRef.current.y = Math.max(-1, Math.min(1, ny));
    pointerRef.current.active = true;
  };

  const handlePointerLeave = () => {
    pointerRef.current.x = 0;
    pointerRef.current.y = 0;
    pointerRef.current.active = false;
  };

  return (
    <section id="top" style={{ fontFamily: 'var(--font-display)' }}>
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="relative isolate flex min-h-[100dvh] flex-col justify-between overflow-hidden bg-white text-[#0F172A]"
      >
        {/* Subtle Stripe / Attio Architectural Hairline Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-30"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(15, 23, 42, 0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.04) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />

        {/* Soft Pastel Light-Blue & Cyan Ambient Glow on Visual Side */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 top-12 -z-20 h-[560px] w-[560px] rounded-full opacity-80"
          style={{
            background:
              'radial-gradient(circle, rgba(191, 219, 254, 0.5) 0%, rgba(165, 243, 252, 0.28) 45%, rgba(255, 255, 255, 0) 72%)',
          }}
        />

        {/* Interactive Three.js 3D Crystalline & Connected Node Network */}
        <HeroScene3D pointerRef={pointerRef} />

        {/* Readability Veil Behind Left Copy Column (keeps text 100% legible on white) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-[5]"
          style={{
            background:
              'linear-gradient(90deg, rgba(255, 255, 255, 0.96) 0%, rgba(255, 255, 255, 0.88) 44%, rgba(255, 255, 255, 0.12) 76%, rgba(255, 255, 255, 0) 100%)',
          }}
        />

        {/* Main Hero Proposition */}
        <div className="mx-auto w-full max-w-[1400px] px-5 pt-28 md:px-10 md:pt-36">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="max-w-4xl text-[clamp(3rem,8.4vw,7.6rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0F172A]">
              Prozesse
              <br />
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
                }}
              >
                automatisieren.
              </span>
            </h1>

            <p className="mt-8 max-w-[42rem] text-[clamp(1.125rem,1.8vw,1.4rem)] font-normal leading-relaxed text-[#475569]">
              Wir machen Organisationen fit für{' '}
              <strong className="font-bold text-[#0F172A]">Enterprise-KI</strong>,
              Prozessautomatisierung und Individualsoftware,{' '}
              <strong className="font-bold text-[#0F172A]">DSGVO-konform</strong> und
              in der EU gehostet.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#kontakt"
                className="group inline-flex min-h-[48px] items-center gap-2.5 rounded-full px-7 py-3 text-[0.8rem] font-bold uppercase tracking-wide text-white shadow-[0_10px_28px_-8px_rgba(37,99,235,0.48)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(37,99,235,0.55),0_6px_18px_-4px_rgba(6,182,212,0.45)] whitespace-nowrap shrink-0"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
                }}
              >
                <span>Erstanalyse buchen</span>
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom 3-Pillar 3D Tilt Hairline Cards aligned right on desktop */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto mt-14 grid w-full max-w-[1400px] gap-4 px-5 pb-12 md:grid-cols-3 md:px-10 lg:ml-auto lg:mr-0 lg:w-[74%] lg:pr-10"
        >
          {HERO_PILLARS.map((pillar) => (
            <TiltCard key={pillar.index} maxTilt={4}>
              <a
                href={pillar.href}
                className="group relative block h-full rounded-xl border border-slate-200/90 bg-white/95 p-5 shadow-[0_6px_24px_-12px_rgba(15,23,42,0.08)] transition-all duration-250 hover:border-[#0284C7]/45 hover:shadow-[0_18px_36px_-14px_rgba(2,132,199,0.2)]"
              >
                <div className="relative pl-4">
                  <span
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-[3px] rounded-full"
                    style={{
                      backgroundImage: 'linear-gradient(180deg, #2563EB 0%, #06B6D4 100%)',
                    }}
                  />
                  <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">
                    {pillar.label}
                  </p>
                  <p className="mt-2.5 text-[clamp(1.35rem,2.1vw,1.85rem)] font-extrabold leading-[1.1] tracking-[-0.03em] text-[#0F172A] transition-colors duration-200 group-hover:text-[#0284C7]">
                    {pillar.title}
                  </p>
                </div>
              </a>
            </TiltCard>
          ))}
        </motion.div>
      </div>

      {/* Infinite Left-Moving Technology Logo Carousel */}
      <TechStackCarousel />

      {/* Real-Time Animated SVG Data Flow for Flutter, Supabase, n8n, PocketBase & AI Bots */}
      <DataFlowDiagram />
    </section>
  );
}
