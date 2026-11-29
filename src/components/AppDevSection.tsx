import { ArrowRight, ChevronRight, Database, FileSpreadsheet, Layers, ShieldCheck, Smartphone } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { TiltCard } from './TiltCard';

const TECH_PILLS = [
  { label: 'Flutter Mobile & Web', icon: Smartphone, color: '#2563EB' },
  { label: 'Supabase / PocketBase', icon: Database, color: '#0284C7' },
  { label: '100 % EU-Hosting & DSGVO', icon: ShieldCheck, color: '#06B6D4' },
];

export function AppDevSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="apps"
      className="relative isolate scroll-mt-[72px] overflow-hidden border-b border-slate-200/80 bg-white py-20 text-[#0F172A] md:py-28"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Subtle Stripe / Attio Architectural Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(15, 23, 42, 0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(15, 23, 42, 0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Soft Sky-Blue & Cyan Light Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-10 -z-10 h-[440px] w-[440px] rounded-full opacity-70"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.12) 0%, rgba(6, 182, 212, 0.08) 45%, rgba(255, 255, 255, 0) 75%)',
        }}
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.02fr_0.98fr]"
      >
        {/* Left Column: Focus & Action */}
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">
            Individualsoftware
          </p>
          <h2
            className="mt-2.5 inline-block bg-clip-text text-[clamp(3rem,6.8vw,5.6rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-transparent"
            style={{
              backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
            }}
          >
            Entwickeln
          </h2>

          <p className="mt-7 max-w-[35rem] text-[clamp(1.15rem,1.8vw,1.45rem)] font-medium leading-snug text-[#475569]">
            <strong className="font-bold text-[#0F172A]">Maßgeschneiderte Web- und Mobile-Apps</strong>{' '}
            für Ihr Unternehmen: effizienter arbeiten, Kosten senken, volle Kontrolle behalten.
          </p>

          <div className="mt-9">
            <a
              href="#kontakt"
              className="group inline-flex min-h-[50px] items-center justify-between gap-4 rounded-full px-7 py-3.5 text-[0.8rem] font-bold uppercase tracking-wide text-white shadow-[0_10px_28px_-8px_rgba(37,99,235,0.48)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(37,99,235,0.55),0_6px_18px_-4px_rgba(6,182,212,0.45)]"
              style={{
                backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
              }}
            >
              <span>App- &amp; Backend-Entwicklung</span>
              <ChevronRight
                className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>

          {/* 3 Modern Tech Badges */}
          <div className="mt-8 flex flex-wrap gap-2.5">
            {TECH_PILLS.map((pill) => {
              const Icon = pill.icon;
              return (
                <span
                  key={pill.label}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200/90 bg-[#F8FAFC] px-3.5 py-2 text-xs font-semibold text-[#0F172A] shadow-[0_2px_10px_-4px_rgba(15,23,42,0.06)]"
                >
                  <Icon className="h-3.5 w-3.5 shrink-0" style={{ color: pill.color }} aria-hidden="true" />
                  <span>{pill.label}</span>
                </span>
              );
            })}
          </div>
        </div>

        {/* Right Column: Rich Bento Card with Mini Architecture UI Diagram */}
        <TiltCard maxTilt={3.5}>
          <div className="rounded-2xl border border-[#E2E8F0] bg-white p-7 shadow-[0_20px_40px_-15px_rgba(15,23,42,0.08)] md:p-9">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">
                App- &amp; Backend-Entwicklung
              </p>
              <div className="flex items-center gap-3 text-[11px] font-semibold text-[#475569]">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#06B6D4]" />
                  Live Sync
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                  EU-Server
                </span>
              </div>
            </div>

            <p className="mt-5 text-[clamp(1.1rem,1.55vw,1.35rem)] font-medium leading-snug text-[#475569]">
              Wir ersetzen Excel-Chaos und starre Standard-Software durch{' '}
              <strong className="font-bold text-[#0F172A]">
                individuelle Fach- und Workflow-Apps
              </strong>
              , die exakt zu Ihren Abläufen passen – mit klaren Benutzerrollen, Echtzeit-Datenabgleich und voller Datensouveränität auf Ihrem eigenen Server.
            </p>

            {/* Mini Software Product Architecture UI Diagram */}
            <div className="mt-7 rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-4 sm:p-5">
              <div className="mb-3 flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.08em] text-[#475569]">
                <span>System-Transformation</span>
                <span className="text-[#0284C7]">DSGVO-Pipeline</span>
              </div>

              <div className="relative grid gap-3 sm:grid-cols-[1fr_auto_1fr_auto_1fr] sm:items-center">
                {/* Step 1: Excel Chaos */}
                <div className="rounded-lg border border-slate-200 bg-white p-3.5 shadow-2xs">
                  <div className="flex items-center justify-between">
                    <FileSpreadsheet className="h-4 w-4 text-slate-400" aria-hidden="true" />
                    <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#0F172A]">Excel Chaos</p>
                  <p className="mt-0.5 text-[11px] text-[#475569]">Manuelle Tabellen</p>
                </div>

                {/* Connector 1 */}
                <div className="hidden items-center justify-center sm:flex" aria-hidden="true">
                  <ArrowRight className="h-4 w-4 text-[#2563EB]" />
                </div>

                {/* Step 2: Custom Workflow App */}
                <div className="rounded-lg border border-sky-200 bg-gradient-to-b from-white to-[#EFF6FF]/80 p-3.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <Layers className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-[#2563EB] ring-4 ring-blue-100" />
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#0F172A]">Custom Workflow App</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#0284C7]">Rollen &amp; Mobile UI</p>
                </div>

                {/* Connector 2 */}
                <div className="hidden items-center justify-center sm:flex" aria-hidden="true">
                  <ArrowRight className="h-4 w-4 text-[#06B6D4]" />
                </div>

                {/* Step 3: Echtzeit-Datenbank */}
                <div className="rounded-lg border border-cyan-200 bg-gradient-to-b from-white to-[#ECFEFF]/80 p-3.5 shadow-xs">
                  <div className="flex items-center justify-between">
                    <Database className="h-4 w-4 text-[#0284C7]" aria-hidden="true" />
                    <span className="h-2 w-2 rounded-full bg-[#06B6D4] ring-4 ring-cyan-100" />
                  </div>
                  <p className="mt-2.5 text-xs font-bold text-[#0F172A]">Echtzeit-Datenbank</p>
                  <p className="mt-0.5 text-[11px] font-semibold text-[#0891B2]">Eigener EU-Server</p>
                </div>
              </div>

              {/* Animated Progress Beam under the 3-step pipeline */}
              <div className="relative mt-4 h-1 w-full overflow-hidden rounded-full bg-slate-200/80" aria-hidden="true">
                {!prefersReducedMotion && (
                  <motion.div
                    className="h-full w-1/3 rounded-full"
                    style={{
                      background: 'linear-gradient(90deg, transparent, #2563EB, #06B6D4, transparent)',
                    }}
                    animate={{ x: ['-100%', '300%'] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
                  />
                )}
              </div>
            </div>
          </div>
        </TiltCard>
      </motion.div>
    </section>
  );
}
