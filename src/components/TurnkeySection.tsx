import { BrainCircuit, ChevronRight, Server, Workflow } from 'lucide-react';

export function TurnkeySection() {
  return (
    <section
      id="komplettsystem"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-[#0B1120] py-20 text-[#F8FAFC] md:py-28"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      {/* Faint Architectural Grid Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-20"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(148, 163, 184, 0.07) 1px, transparent 1px), linear-gradient(to bottom, rgba(148, 163, 184, 0.07) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      {/* Subtle Radial Enterprise Blue Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(ellipse 75% 65% at 68% 42%, rgba(2, 132, 199, 0.22) 0%, rgba(29, 78, 216, 0.1) 45%, rgba(11, 17, 32, 0) 76%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
            Managed Infrastruktur
          </p>
          <h2 className="mt-3 text-[clamp(2.6rem,6.2vw,5.4rem)] font-extrabold leading-none tracking-[-0.03em] text-[#F8FAFC]">
            Komplettsystem
          </h2>

          <p className="mt-8 max-w-[36rem] text-[clamp(1.25rem,1.9vw,1.6rem)] font-semibold leading-snug text-slate-200">
            Schlüsselfertig: Hosting, n8n-Backend und KI-Integration{' '}
            <strong className="font-bold text-[#F8FAFC]">aus einer Hand</strong>.
          </p>

          <div className="mt-10">
            <a
              href="#kontakt"
              className="btn-enterprise-primary group inline-flex min-h-[52px] items-center justify-between gap-5 rounded-full px-8 py-3.5 text-sm font-semibold tracking-normal shadow-[0_12px_28px_-6px_rgba(2,132,199,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_16px_34px_-6px_rgba(30,64,175,0.55)]"
            >
              <span>Komplettsystem anfragen</span>
              <ChevronRight
                className="h-5 w-5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </a>
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#38BDF8]">
            Schlüsselfertige Plattform
          </p>

          <p className="mt-6 text-[clamp(1.35rem,2.1vw,1.9rem)] font-normal leading-snug text-slate-200">
            Wir liefern eine Plattform, die Ihre Abläufe ab dem ersten Tag trägt,{' '}
            <span
              className="bg-clip-text font-bold text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #38BDF8 0%, #60A5FA 100%)',
              }}
            >
              betriebsbereit übergeben
            </span>{' '}
            und auf Wunsch von uns weiterbetrieben.
          </p>

          <ul className="mt-8 grid gap-4 font-semibold text-[#F8FAFC]">
            <li className="flex items-center gap-3">
              <Server className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>Docker-Hosting auf Hetzner Cloud, EU-Standort</span>
            </li>
            <li className="flex items-center gap-3">
              <Workflow className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>n8n als zentrales Backend für Workflows</span>
            </li>
            <li className="flex items-center gap-3">
              <BrainCircuit className="h-5 w-5 shrink-0 text-[#38BDF8]" aria-hidden="true" />
              <span>KI lokal (Ollama) oder per OpenAI, je nach Datenlage</span>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
