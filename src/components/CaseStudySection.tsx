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
          const duration = 1200;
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
      className="scroll-mt-[72px] border-b border-slate-200 bg-white py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid items-end gap-12 lg:grid-cols-2">
          <div>
            <p className="text-sm font-medium text-teal-deep">
              Fallstudie · Mittelständischer Dienstleister, anonymisiert
            </p>
            <p className="mt-4 font-display text-[clamp(4.5rem,13vw,9.5rem)] font-extrabold leading-[0.9] tracking-tight text-teal-deep tabular-nums">
              {count} %
            </p>
            <h2 className="mt-4 text-[clamp(1.85rem,3.5vw,3rem)] font-extrabold leading-tight tracking-tight text-ink">
              weniger manueller Aufwand.
            </h2>
          </div>

          <div className="max-w-[38rem]">
            <p className="text-lg leading-relaxed text-ink/75">
              Anfragen, Angebote und Rechnungsabgleich liefen bislang manuell über E-Mail-Postfächer und Excel-Tabellen. Wir haben die Eingänge mit einem lokalen Sprachmodell klassifiziert, die Abläufe in n8n automatisiert und die mobile Freigabe in eine Android-App auf PocketBase-Basis verlegt.
            </p>
          </div>
        </div>

        {/* 4-column full-width KPI grid */}
        <ul
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
          aria-label="Messbare Projektergebnisse"
        >
          {CASE_METRICS.map((metric) => (
            <li
              key={metric.label}
              className="rounded-xl border border-slate-200 bg-mist p-6 md:p-7"
            >
              <p className="font-mono text-2xl font-bold text-ink tabular-nums md:text-3xl">
                {metric.value}
              </p>
              <p className="mt-2 text-sm text-ink/70">{metric.label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
