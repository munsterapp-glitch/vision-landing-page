import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CASE_METRICS } from '../data/landingData';
import { TiltCard } from './TiltCard';

export function CaseStudySection() {
  const [count, setCount] = useState(90);
  const sectionRef = useRef<HTMLElement | null>(null);
  const animatedRef = useRef(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches || !('IntersectionObserver' in window) || !sectionRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          observer.disconnect();
          const duration = 1600;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(90 * eased));
            if (progress < 1) {
              requestAnimationFrame(step);
            }
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="case"
      ref={sectionRef}
      className="scroll-mt-[72px] border-b border-slate-200/80 bg-white py-20 md:py-28"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-2"
      >
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">
            Fallstudie · Mittelständischer Dienstleister, anonymisiert
          </p>
          <p
            className="mt-4 inline-block bg-clip-text text-[clamp(5.5rem,17vw,13rem)] font-extrabold leading-[0.88] tracking-[-0.03em] text-transparent tabular-nums"
            style={{
              backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
            }}
          >
            {count} %
          </p>
          <h2 className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-none tracking-[-0.03em] text-[#0F172A]">
            weniger manueller Aufwand.
          </h2>
        </div>

        <div className="self-end">
          <p className="max-w-[36rem] text-lg leading-relaxed text-[#475569]">
            Anfragen, Angebote und Rechnungsabgleich liefen per E-Mail und Excel. Wir haben die Eingänge mit einem{' '}
            <strong className="font-bold text-[#0F172A]">lokalen Sprachmodell</strong> klassifiziert, die Abläufe in{' '}
            <strong className="font-bold text-[#0F172A]">n8n</strong> automatisiert und die Freigabe in eine Android-App auf PocketBase-Basis verlegt.
          </p>

          <ul
            className="mt-8 grid grid-cols-2 gap-4"
            aria-label="Kennzahlen"
          >
            {CASE_METRICS.map((metric) => (
              <li key={metric.label}>
                <TiltCard maxTilt={5} className="h-full">
                  <div className="h-full rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-6 shadow-xs transition-all duration-200 hover:border-[#0284C7]/45 hover:bg-white hover:shadow-[0_14px_30px_-12px_rgba(2,132,199,0.16)]">
                    <p className="text-3xl font-extrabold tracking-[-0.03em] text-[#0F172A] tabular-nums">
                      {metric.value}
                    </p>
                    <p className="mt-1 text-sm text-[#475569]">{metric.label}</p>
                  </div>
                </TiltCard>
              </li>
            ))}
          </ul>
        </div>
      </motion.div>
    </section>
  );
}
