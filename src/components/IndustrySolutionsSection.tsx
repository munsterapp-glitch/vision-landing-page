import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { TiltCard } from './TiltCard';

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
    badgeClass: 'bg-[#F0F9FF] text-[#0284C7] border border-sky-200/70',
    iconClass: 'text-[#0284C7]',
    buttonClass: 'text-white',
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
    badgeClass: 'bg-[#F0F9FF] text-[#0284C7] border border-sky-200/70',
    iconClass: 'text-[#0284C7]',
    buttonClass: 'text-white',
  },
];

export function IndustrySolutionsSection() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="app-entwicklung"
      className="scroll-mt-[80px] border-b border-slate-200/80 bg-[#F8FAFC] py-20 md:py-28"
      style={{ fontFamily: 'var(--font-display)' }}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-3xl">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">
            Eigene Software-Produkte
          </p>
          <h2 className="mt-3 text-[clamp(2.25rem,4.8vw,4rem)] font-extrabold leading-[1.05] tracking-[-0.03em] text-[#0F172A]">
            Fertige{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
              }}
            >
              Branchenlösungen.
            </span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-[#475569]">
            Neben individueller Entwicklung bieten wir{' '}
            <strong className="font-bold text-[#0F172A]">praxiserprobte Apps</strong>{' '}
            für Handwerk, Bauwesen und Facility Management – sofort einsatzbereit und{' '}
            <strong className="font-bold text-[#0F172A]">DSGVO-konform</strong>.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {SOLUTIONS.map((solution, idx) => (
            <motion.div
              key={solution.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="h-full"
            >
              <TiltCard maxTilt={4} className="h-full">
                <article className="flex h-full flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-8 shadow-sm transition-shadow duration-300 hover:border-[#0284C7]/40 hover:shadow-[0_22px_44px_-16px_rgba(2,132,199,0.16)] md:p-10">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      {solution.badges.map((badge) => (
                        <span
                          key={badge}
                          className={`rounded-full px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.06em] whitespace-nowrap ${solution.badgeClass}`}
                        >
                          {badge}
                        </span>
                      ))}
                    </div>

                    <h3 className="mt-8 text-3xl font-extrabold tracking-[-0.03em] text-[#0F172A] md:text-4xl">
                      {solution.title}
                    </h3>

                    <p className="mt-4 text-base leading-relaxed text-[#475569] md:text-lg">
                      {solution.description}
                    </p>

                    <ul className="mt-8 space-y-3.5 border-t border-[#E2E8F0] pt-6 text-sm text-[#475569] md:text-base">
                      {solution.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-3">
                          <Check
                            className={`mt-0.5 h-5 w-5 shrink-0 ${solution.iconClass}`}
                            strokeWidth={2.2}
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
                      className={`group inline-flex min-h-[46px] items-center gap-2.5 rounded-full px-7 py-3 text-[0.8rem] font-bold uppercase tracking-wide shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(6,182,212,0.5)] whitespace-nowrap shrink-0 ${solution.buttonClass}`}
                      style={{
                        backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
                      }}
                    >
                      <span>{solution.ctaLabel}</span>
                      <ArrowUpRight
                        className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>

                    {solution.secondaryLink && (
                      <a
                        href={solution.secondaryLink.href}
                        className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-semibold text-[#475569] underline-offset-4 transition-colors duration-150 hover:text-[#0284C7] hover:underline whitespace-nowrap shrink-0"
                      >
                        <span>{solution.secondaryLink.label}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </article>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
