import { useEffect, useRef, useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { SERVICES, type ServiceCategory } from '../data/landingData';
import { ServiceCardAnimation } from './ServiceCardAnimation';
import { TiltCard } from './TiltCard';

const FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Alle Disziplinen' },
  { id: 'automation', label: 'Automatisierung & KI' },
  { id: 'platform', label: 'Apps & Cloud' },
];

export function ServicesSection() {
  const [filter, setFilter] = useState<ServiceCategory>('all');
  const [isInView, setIsInView] = useState(true);
  const sectionRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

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

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((item) => item.category === filter);

  return (
    <section
      ref={sectionRef}
      id="leistungen"
      className={`scroll-mt-[72px] border-b border-slate-200/80 bg-[#F8FAFC] py-20 md:py-28 ${
        !isInView ? 'offscreen-pause' : ''
      }`}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">
              Kernkompetenzen
            </p>
            <h2 className="mt-2.5 text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-[-0.03em] text-[#0F172A]">
              Leistungen
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[#475569]">
              Fünf Disziplinen, ein Verantwortlicher: Wir planen, entwickeln und betreiben Ihre Systeme{' '}
              <strong className="font-bold text-[#0F172A]">aus einer Hand</strong>, ohne Reibungsverluste zwischen Agenturen.
            </p>
          </div>

          {/* Interactive Discipline Filter Control */}
          <div
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-slate-200 bg-white p-1.5 shadow-xs"
            role="group"
            aria-label="Leistungen filtern"
          >
            {FILTERS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilter(tab.id)}
                  className={`min-h-[40px] rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 whitespace-nowrap shrink-0 ${
                    active
                      ? 'btn-enterprise-primary shadow-[0_6px_16px_-4px_rgba(29,78,216,0.4)]'
                      : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid in strict Light Mode + 3D Tilt */}
        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {visibleServices.map((service, idx) => {
            const spanClass = filter === 'all' ? service.spanClass : 'md:col-span-3';

            return (
              <motion.div
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
                className={spanClass}
              >
                <TiltCard maxTilt={4} className="h-full">
                  <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-slate-200/90 bg-white text-[#0F172A] shadow-[0_8px_28px_-14px_rgba(15,23,42,0.08)] transition-shadow duration-300 hover:border-[#0284C7]/35 hover:shadow-[0_22px_44px_-18px_rgba(2,132,199,0.16)]">
                    <div
                      className="relative flex min-h-[228px] flex-col justify-between gap-3 overflow-hidden p-5 text-white md:p-6"
                      style={{ backgroundImage: service.headerBg }}
                    >
                      {/* Subtle grid/glow accent */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 opacity-20 transition-opacity duration-300 group-hover:opacity-35"
                        style={{
                          backgroundImage:
                            'radial-gradient(rgba(255, 255, 255, 0.45) 1px, transparent 1px)',
                          backgroundSize: '18px 18px',
                        }}
                      />

                      <ServiceCardAnimation
                        id={service.id}
                        reducedMotion={Boolean(prefersReducedMotion)}
                        inView={isInView}
                      />

                      <div className="relative z-10 flex flex-wrap gap-2">
                        {service.stack.map((tag) => (
                          <span
                            key={tag}
                            className="rounded-full bg-white/95 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#0F172A] shadow-xs whitespace-nowrap"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-7">
                      <div>
                        <h3 className="text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#0F172A]">
                          {service.title}
                        </h3>
                        <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-[#475569]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  </article>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
