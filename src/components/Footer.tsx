import { ChevronRight } from 'lucide-react';
import type { LegalModalType } from './LegalModal';

interface FooterProps {
  onOpenLegal: (modal: Exclude<LegalModalType, null>) => void;
}

export function Footer({ onOpenLegal }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="relative z-10 text-[#0F172A]">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 pb-14 pt-10 md:grid-cols-3 md:px-10 md:pt-14">
        <div className="flex flex-col items-start">
          <img
            src="/assets/aistudio/Screenshot_2026-11-13_125037-removebg-preview-removebg-preview_c2768231.png"
            alt="Vision IT Systems"
            width={357}
            height={185}
            loading="lazy"
            decoding="async"
            className="h-[84px] w-auto object-contain"
          />
          <p className="mt-4 max-w-[22rem] text-sm leading-relaxed text-[#475569]">
            <strong className="font-bold text-[#0F172A]">Enterprise-KI</strong>, Prozessautomatisierung und Individualsoftware –{' '}
            <strong className="font-bold text-[#0F172A]">DSGVO-konform</strong> entwickelt und in Deutschland gehostet.
          </p>
        </div>

        <nav aria-label="Footer Navigation">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">Navigation</p>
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
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">Direkter Kontakt</p>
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
              href="https://maps.google.com/?q=An+der+Feuerwache,+48329+Havixbeck"
              target="_blank"
              rel="noopener noreferrer"
              title="Navigation starten"
              aria-label="An der Feuerwache, 48329 Havixbeck – Navigation starten"
              className="group relative inline-block text-sm font-medium text-[#475569] underline-offset-4 transition-colors hover:text-[#0369A1] hover:underline"
            >
              <span>An der Feuerwache, 48329 Havixbeck</span>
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
              className="btn-enterprise-primary group mt-6 inline-flex min-h-[48px] items-center justify-between gap-3 rounded-full px-7 py-3 text-sm font-semibold tracking-normal shadow-[0_10px_24px_-8px_rgba(29,78,216,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_14px_30px_-6px_rgba(30,64,175,0.5)] whitespace-nowrap"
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
