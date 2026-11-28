import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';

interface SolutionCard {
  id: string;
  badges: string[];
  title: string;
  description: string;
  features: string[];
  href: string;
  ctaLabel: string;
  secondaryLink?: {
    label: string;
    href: string;
  };
  badgeClass: string;
  iconClass: string;
  buttonClass: string;
}

const SOLUTIONS: SolutionCard[] = [
  {
    id: 'hausmeister-pro',
    badges: ['FACILITY MANAGEMENT', 'ANDROID & WEB', 'PDF-AUTOMATION'],
    title: 'Hausmeister Pro',
    description:
      'Die digitale All-in-One-Lösung für Hausmeisterservices. Erfassen Sie Arbeitszeiten mobil und erstellen Sie rechtssichere PDF-Protokolle direkt vor Ort.',
    features: [
      'Winterdienst-Protokoll inkl. Temperatur-Log, GPS & Fotobeweis',
      'Automatisierte PDF-Berichte für Wohnungsübergabe, Reinigung & Aufgaben',
      'Digitale Arbeitszeiterfassung für Teams im Außendienst',
    ],
    href: 'https://demo.hausmeisterpro.vision-it-systems.de/',
    ctaLabel: 'DETAILS & DEMO',
    secondaryLink: {
      label: 'App-Login',
      href: 'https://hausmeister.pro.vision-it-systems.de/',
    },
    badgeClass: 'bg-[#F0FDFA] text-[#0F766E]',
    iconClass: 'text-[#0F766E]',
    buttonClass: 'bg-[#0F766E] text-white hover:bg-[#0D625C]',
  },
  {
    id: 'baumeister-app',
    badges: ['BAUWESEN & HANDWERK', 'BAUTAGEBUCH', 'LIVE-DOKUMENTATION'],
    title: 'Baumeister App',
    description:
      'Effiziente Baustellendokumentation und Projektsteuerung für Bauunternehmen und Handwerksbetriebe – strukturiert, nachvollziehbar und ohne Papierchaos.',
    features: [
      'Digitales Bautagebuch & lückenlose Baufortschritt-Dokumentation',
      'Mängelerfassung mit GPS-Position und Fotodokumentation',
      'Schneller PDF-Export für Bauherren, Architekten und Auftraggeber',
    ],
    href: 'https://bauapp.vision-it-systems.de/',
    ctaLabel: 'MEHR ERFAHREN',
    badgeClass: 'bg-[#F0F9FF] text-[#0369A1]',
    iconClass: 'text-[#0369A1]',
    buttonClass: 'bg-[#0F172A] text-white hover:bg-[#1E293B]',
  },
];

export function IndustrySolutionsSection() {
  return (
    <section
      id="app-entwicklung"
      className="scroll-mt-[80px] bg-[#E9EEF1] py-20 md:py-28"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-sm font-bold uppercase tracking-wider text-[#0F766E]">
            EIGENE SOFTWARE-PRODUKTE
          </p>
          <h2
            className="mt-3 text-[clamp(2.25rem,4.8vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.02em] text-[#111827]"
            style={{ fontFamily: 'var(--font-montserrat)' }}
          >
            Fertige Branchenlösungen.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">
            Neben individueller Entwicklung bieten wir praxiserprobte Apps für Handwerk, Bauwesen und Facility Management – sofort einsatzbereit und DSGVO-konform.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {SOLUTIONS.map((solution) => (
            <article
              key={solution.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm md:p-10"
            >
              <div>
                <div className="flex flex-wrap gap-2">
                  {solution.badges.map((badge) => (
                    <span
                      key={badge}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold uppercase tracking-wide whitespace-nowrap ${solution.badgeClass}`}
                    >
                      {badge}
                    </span>
                  ))}
                </div>

                <h3
                  className="mt-8 text-3xl font-extrabold tracking-tight text-[#0F172A] md:text-4xl"
                  style={{ fontFamily: 'var(--font-montserrat)' }}
                >
                  {solution.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#475569] md:text-lg">
                  {solution.description}
                </p>

                <ul className="mt-8 space-y-3.5 border-t border-[#E2E8F0] pt-6 text-sm text-[#334155] md:text-base">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check
                        className={`mt-0.5 h-5 w-5 shrink-0 ${solution.iconClass}`}
                        strokeWidth={2}
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-6">
                <a
                  href={solution.href}
                  className={`inline-flex min-h-[44px] items-center gap-2.5 rounded-full px-6 py-3 text-[0.8rem] font-bold uppercase tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 ${solution.buttonClass}`}
                >
                  <span>{solution.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>

                {solution.secondaryLink && (
                  <a
                    href={solution.secondaryLink.href}
                    className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#475569] underline-offset-4 transition-colors duration-150 hover:text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{solution.secondaryLink.label}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
