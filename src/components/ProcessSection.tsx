import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/landingData';
import { TiltCard } from './TiltCard';

export function ProcessSection() {
  const [videoReady, setVideoReady] = useState(false);
  const [systemReducedMotion, setSystemReducedMotion] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setSystemReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setSystemReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  return (
    <section
      id="prozess"
      className="relative isolate scroll-mt-[72px] overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-20 md:py-28"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Background Video */}
      {!systemReducedMotion && !prefersReducedMotion && (
        <video
          className={`pointer-events-none absolute inset-0 -z-20 h-full w-full object-cover object-center transition-opacity duration-700 ${
            videoReady ? 'opacity-100' : 'opacity-0'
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

      {/* Light-mode Readability Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(180deg, rgba(248, 250, 252, 0.68) 0%, rgba(255, 255, 255, 0.28) 42%, rgba(248, 250, 252, 0.18) 100%)',
        }}
      />

      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">
          Methodik
        </p>
        <h2 className="mt-2.5 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A]">
          Unser{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
            }}
          >
            Prozess
          </span>
        </h2>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.li
              key={step.index}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltCard maxTilt={5} className="h-full">
                <div
                  className="h-full rounded-xl border border-white/80 p-6 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)] transition-all duration-250 hover:border-[#0284C7]/45 hover:shadow-[0_20px_40px_-14px_rgba(2,132,199,0.2)]"
                  style={{
                    background: 'rgba(255, 255, 255, 0.84)',
                    backdropFilter: 'blur(14px)',
                    WebkitBackdropFilter: 'blur(14px)',
                  }}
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
                      Schritt {step.index}
                    </p>
                    <h3 className="mt-2.5 text-[1.5rem] font-extrabold leading-tight tracking-[-0.03em] text-[#0F172A]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="mt-4 text-base leading-relaxed text-[#475569]">
                    {step.description}
                  </p>
                </div>
              </TiltCard>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
