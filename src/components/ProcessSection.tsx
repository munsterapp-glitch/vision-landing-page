import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { PROCESS_STEPS } from '../data/landingData';
import { ProcessBackground } from './ProcessBackground';
import { TiltCard } from './TiltCard';

export function ProcessSection() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="prozess"
      className={`relative scroll-mt-[72px] overflow-hidden border-b border-slate-200/80 bg-[#F8FAFC] py-20 md:py-28 ${
        !isInView ? 'offscreen-pause' : ''
      }`}
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <ProcessBackground />

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 md:px-10">
        <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">
          Methodik
        </p>
        <h2 className="mt-2.5 text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A]">
          Unser{' '}
          <span
            className="bg-clip-text text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #0284C7 0%, #1D4ED8 100%)',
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
                <div className="h-full rounded-xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_14px_34px_-16px_rgba(15,23,42,0.12)] transition-all duration-250 hover:border-[#0284C7]/50 hover:bg-white hover:shadow-[0_20px_40px_-14px_rgba(2,132,199,0.2)]">
                  <div className="relative pl-4">
                    <span
                      aria-hidden="true"
                      className="absolute inset-y-0 left-0 w-[3px] rounded-full"
                      style={{
                        backgroundImage: 'linear-gradient(180deg, #0284C7 0%, #1D4ED8 100%)',
                      }}
                    />
                    <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">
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
