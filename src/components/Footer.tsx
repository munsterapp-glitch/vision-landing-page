import { ChevronRight } from 'lucide-react';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (modal: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-ink text-white">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-3 md:px-10">
        <div className="flex flex-col items-start">
          <img
            src="/assets/aistudio/Screenshot_2026-11-14_110548-removebg-preview__1__c1c26b27.png"
            alt="Vision IT Systems"
            className="-ml-8 -mt-10 -mb-6 w-full max-w-[360px] h-auto object-contain"
          />
          <p className="relative z-10 max-w-[22rem] text-sm leading-relaxed text-white/65">
            Enterprise-KI, Prozessautomatisierung und Individualsoftware – DSGVO-konform entwickelt und in Deutschland gehostet.
          </p>
        </div>

        <nav aria-label="Footer Navigation">
          <p className="text-sm font-semibold text-amber-hl">Navigation</p>
          <ul className="mt-4 grid gap-2.5 text-sm text-white/80">
            <li>
              <a className="transition-colors hover:text-teal" href="#leistungen">
                Leistungen
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-teal" href="#apps">
                App- &amp; Backend-Entwicklung
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-teal" href="#komplettsystem">
                Komplettsystem
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-teal" href="#prozess">
                Prozess
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-teal" href="#faq">
                FAQ
              </a>
            </li>
            <li className="pt-2">
              <button
                type="button"
                onClick={() => onOpenLegal('impressum')}
                className="transition-colors hover:text-teal"
              >
                Impressum
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('datenschutz')}
                className="transition-colors hover:text-teal"
              >
                Datenschutz
              </button>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold text-amber-hl">Direkter Kontakt</p>
          <p className="mt-4 text-base text-white/80">
            Bereit für eine unverbindliche Einschätzung Ihrer Abläufe?
          </p>
          <div className="mt-3 flex flex-col gap-1.5 text-sm font-medium">
            <a
              href="mailto:kontakt@vision-it-systems.de"
              className="w-fit text-white/85 underline underline-offset-4 transition-colors hover:text-teal"
            >
              kontakt@vision-it-systems.de
            </a>
            <a
              href="mailto:info@vision-it-systems.de"
              className="w-fit text-white/85 underline underline-offset-4 transition-colors hover:text-teal"
            >
              info@vision-it-systems.de
            </a>
          </div>
          <div className="mt-3">
            <a
              href="https://maps.google.com/?q=An+der+Feuerwache,+48329"
              target="_blank"
              rel="noopener noreferrer"
              title="Navigation starten"
              aria-label="An der Feuerwache, 48329 – Navigation starten"
              className="group relative inline-block text-sm text-white/80 underline-offset-4 transition-colors hover:text-teal hover:underline"
            >
              <span>An der Feuerwache, 48329</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-0 rounded bg-white px-2.5 py-1 text-xs font-semibold text-ink opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 whitespace-nowrap"
              >
                Navigation starten
              </span>
            </a>
          </div>
          <div>
            <a
              href="#kontakt"
              className="mt-6 inline-flex min-h-[48px] items-center justify-between gap-4 rounded-md border border-teal px-6 py-3 text-sm font-bold text-teal transition-colors duration-150 hover:bg-teal hover:text-ink whitespace-nowrap"
            >
              <span>Erstanalyse anfragen</span>
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[1400px] px-5 py-6 text-xs text-white/50 tabular-nums md:px-10">
          © {year} Vision IT Systems. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
