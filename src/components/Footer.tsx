import { ChevronRight } from 'lucide-react';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (modal: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 py-16 md:grid-cols-3 md:px-10">
        <div className="flex flex-col items-start">
          <img
            src="/assets/aistudio/Screenshot_2026-11-13_125037-removebg-preview-removebg-preview_c2768231.png"
            alt="Vision IT Systems"
            className="h-[84px] w-auto object-contain"
          />
          <p className="mt-4 max-w-[22rem] text-sm leading-relaxed text-[#475569]">
            <strong className="font-bold text-[#0F172A]">Enterprise-KI</strong>, Prozessautomatisierung und Individualsoftware –{' '}
            <strong className="font-bold text-[#0F172A]">DSGVO-konform</strong> entwickelt und in Deutschland gehostet.
          </p>
        </div>

        <nav aria-label="Footer Navigation">
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">Navigation</p>
          <ul className="mt-4 grid gap-2.5 text-sm font-medium text-[#475569]">
            <li>
              <a className="transition-colors hover:text-[#0284C7]" href="#leistungen">
                Leistungen
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#0284C7]" href="#apps">
                App- &amp; Backend-Entwicklung
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#0284C7]" href="#komplettsystem">
                Komplettsystem
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#0284C7]" href="#prozess">
                Prozess
              </a>
            </li>
            <li>
              <a className="transition-colors hover:text-[#0284C7]" href="#faq">
                FAQ
              </a>
            </li>
            <li className="pt-2">
              <button
                type="button"
                onClick={() => onOpenLegal('impressum')}
                className="transition-colors hover:text-[#0284C7]"
              >
                Impressum
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onOpenLegal('datenschutz')}
                className="transition-colors hover:text-[#0284C7]"
              >
                Datenschutz
              </button>
            </li>
          </ul>
        </nav>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#0284C7]">Direkter Kontakt</p>
          <p className="mt-4 text-base text-[#475569]">
            Bereit für eine unverbindliche Einschätzung Ihrer Abläufe?
          </p>
          <div className="mt-3 flex flex-col gap-1.5 text-sm font-semibold">
            <a
              href="mailto:kontakt@vision-it-systems.de"
              className="w-fit text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#0284C7]"
            >
              kontakt@vision-it-systems.de
            </a>
            <a
              href="mailto:info@vision-it-systems.de"
              className="w-fit text-[#0F172A] underline underline-offset-4 transition-colors hover:text-[#0284C7]"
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
              className="group relative inline-block text-sm font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#0284C7] hover:underline"
            >
              <span>An der Feuerwache, 48329</span>
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-9 left-0 rounded bg-[#0F172A] px-2.5 py-1 text-xs font-semibold text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 whitespace-nowrap"
              >
                Navigation starten
              </span>
            </a>
          </div>
          <div>
            <a
              href="#kontakt"
              className="group mt-6 inline-flex min-h-[48px] items-center justify-between gap-3 rounded-full px-7 py-3 text-xs font-bold uppercase tracking-wide text-white shadow-[0_10px_24px_-8px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(6,182,212,0.5)] whitespace-nowrap"
              style={{
                backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
              }}
            >
              <span>Erstanalyse anfragen</span>
              <ChevronRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-[1400px] px-5 py-6 text-xs text-[#475569] tabular-nums md:px-10">
          © {year} Vision IT Systems. Alle Rechte vorbehalten.
        </p>
      </div>
    </footer>
  );
}
