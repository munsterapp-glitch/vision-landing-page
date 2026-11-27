import { useEffect, useRef, useState } from 'react';
import { CASE_METRICS } from '../data/landingData';

export function CaseStudySection() {
  const [count, setCount] = useState(90);
  const sectionRef = useRef<HTMLElement | null>(null);
  const animatedRef = useRef(false);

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
      className="scroll-mt-[72px] bg-white py-20 md:py-28"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-2">
        <div>
          <p className="text-sm font-bold uppercase text-[#0E8F8A]">
            Fallstudie · Mittelständischer Dienstleister, anonymisiert
          </p>
          <p
            className="mt-4 text-[clamp(5.5rem,17vw,13rem)] font-extrabold leading-[0.88] tracking-[-0.02em] text-[#0E8F8A] tabular-nums"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            {count} %
          </p>
          <h2
            className="mt-6 text-[clamp(2rem,4vw,3.4rem)] font-extrabold leading-none tracking-[-0.02em] text-[#1B2530]"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            weniger manueller Aufwand.
          </h2>
        </div>

        <div className="self-end">
          <p className="max-w-[36rem] text-lg leading-relaxed text-[#1B2530]/75">
            Anfragen, Angebote und Rechnungsabgleich liefen per E-Mail und Excel. Wir haben die Eingänge mit einem lokalen Sprachmodell klassifiziert, die Abläufe in n8n automatisiert und die Freigabe in eine Android-App auf PocketBase-Basis verlegt.
          </p>

          <ul
            className="mt-8 grid grid-cols-2 gap-4"
            aria-label="Kennzahlen"
          >
            {CASE_METRICS.map((metric) => (
              <li key={metric.label} className="bg-[#E9EEF1] p-6">
                <p
                  className="text-3xl font-extrabold text-[#1B2530] tabular-nums"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  {metric.value}
                </p>
                <p className="mt-1 text-sm text-[#1B2530]/70">{metric.label}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
