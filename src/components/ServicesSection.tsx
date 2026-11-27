import { useState } from 'react';
import { Cloud, Mic, Monitor, Smartphone, Workflow } from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/landingData';

const FILTERS: { id: ServiceCategory; label: string }[] = [
  { id: 'all', label: 'Alle Disziplinen' },
  { id: 'automation', label: 'Automatisierung & KI' },
  { id: 'platform', label: 'Apps & Cloud' },
];

function ServiceIcon({ name, className }: { name: ServiceItem['iconName']; className?: string }) {
  switch (name) {
    case 'workflow':
      return <Workflow className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'smartphone':
      return <Smartphone className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'mic':
      return <Mic className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'monitor':
      return <Monitor className={className} strokeWidth={1.5} aria-hidden="true" />;
    case 'cloud':
      return <Cloud className={className} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  const [filter, setFilter] = useState<ServiceCategory>('all');

  const visibleServices =
    filter === 'all' ? SERVICES : SERVICES.filter((item) => item.category === filter);

  return (
    <section id="leistungen" className="scroll-mt-[72px] bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-ink">
              Leistungen
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink/70">
              Fünf Disziplinen, ein Verantwortlicher: Wir planen, entwickeln und betreiben Ihre Systeme aus einer Hand, ohne Reibungsverluste zwischen Agenturen.
            </p>
          </div>

          {/* Interactive Discipline Filter Control */}
          <div
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-white p-1"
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
                  className={`min-h-[40px] rounded-md px-3.5 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-ink text-white'
                      : 'text-ink/70 hover:bg-mist hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetric Bento Grid matching user screenshot colors */}
        <div className="mt-12 grid gap-6 md:grid-cols-6">
          {visibleServices.map((service) => {
            const spanClass = filter === 'all' ? service.spanClass : 'md:col-span-3';

            return (
              <article
                key={service.id}
                className={`flex flex-col bg-[#1B2530] text-white ${spanClass}`}
              >
                <div
                  className={`flex h-56 flex-col justify-between p-6 ${
                    service.headerDarkText ? 'text-[#1B2530]' : 'text-white'
                  }`}
                  style={{ backgroundColor: service.headerBg }}
                >
                  <ServiceIcon name={service.iconName} className="h-14 w-14" />

                  <div className="flex flex-wrap gap-2">
                    {service.stack.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-[#E9EEF1] px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#1B2530] whitespace-nowrap"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-7">
                  <div>
                    <h3 className="text-2xl font-bold leading-tight text-white">
                      {service.title}
                    </h3>
                    <p className="mt-4 max-w-[34rem] text-base leading-relaxed text-white/75">
                      {service.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
