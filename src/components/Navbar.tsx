import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'App-Entwicklung', href: '#apps' },
  { label: 'Komplettsystem', href: '#komplettsystem' },
  { label: 'Prozess', href: '#prozess' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-[72px] max-w-[1400px] items-center justify-between gap-8 px-5 md:px-10">
        {/* Zone 1: Brand logo */}
        <a
          href="#top"
          aria-label="Vision IT Systems – Startseite"
          className="flex items-center whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/Screenshot_2026-11-13_125037-removebg-preview-removebg-preview_c2768231.png"
            alt="Vision IT Systems"
            className="h-11 w-auto object-contain md:h-12"
          />
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="Hauptnavigation"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-ink/75 underline-offset-4 transition-colors duration-150 hover:text-teal-deep hover:underline whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontakt"
            className="hidden min-h-[40px] items-center justify-center rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-teal hover:text-ink whitespace-nowrap shrink-0 sm:inline-flex"
          >
            Erstanalyse buchen
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid h-11 w-11 place-items-center rounded-md text-ink transition-colors hover:bg-mist lg:hidden"
            aria-label={mobileOpen ? 'Menü schließen' : 'Menü öffnen'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="border-t border-slate-200 bg-white px-5 pb-6 pt-2 lg:hidden"
        >
          <nav className="flex flex-col divide-y divide-slate-100" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-3.5 text-base font-medium text-ink transition-colors hover:text-teal-deep"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#kontakt"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex min-h-[44px] w-full items-center justify-center rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-teal hover:text-ink"
          >
            Erstanalyse buchen
          </a>
        </div>
      )}
    </header>
  );
}
