import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'App-Entwicklung', href: '#app-entwicklung' },
  { label: 'Komplettsystem', href: '#komplettsystem' },
  { label: 'Prozess', href: '#prozess' },
  { label: 'FAQ', href: '#faq' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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
    <header
      className={`fixed top-0 left-0 z-50 w-full border-b transition-all duration-300 ${
        isScrolled
          ? 'border-slate-200/90 shadow-[0_4px_24px_-8px_rgba(15,23,42,0.08)]'
          : 'border-slate-200/60'
      }`}
      style={{
        backgroundColor: 'rgba(255, 255, 255, 0.85)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      <div className="mx-auto flex h-20 max-w-[1400px] items-center justify-between gap-8 px-5 md:px-10">
        {/* Zone 1: Brand logo */}
        <a
          href="#top"
          aria-label="Vision IT Systems – Startseite"
          className="flex items-center whitespace-nowrap shrink-0"
        >
          <img
            src="/assets/aistudio/Screenshot_2026-11-13_125037-removebg-preview-removebg-preview_c2768231.png"
            alt="Vision IT Systems"
            className="h-[64px] w-auto object-contain"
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
              className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#475569] underline-offset-4 transition-colors duration-200 hover:text-[#0284C7] hover:underline whitespace-nowrap shrink-0"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary CTA + mobile drawer button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#kontakt"
            className="hidden min-h-[42px] items-center justify-center rounded-full px-5 py-2 text-xs font-bold uppercase tracking-wide text-white shadow-[0_8px_20px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_26px_-6px_rgba(6,182,212,0.5)] whitespace-nowrap shrink-0 sm:inline-flex"
            style={{
              backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
            }}
          >
            Erstanalyse buchen
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="grid h-11 w-11 place-items-center rounded-md text-[#0F172A] transition-colors duration-200 hover:bg-[#F8FAFC] lg:hidden"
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
                className="py-3.5 text-sm font-bold uppercase tracking-[0.06em] text-[#0F172A] transition-colors hover:text-[#0284C7]"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <a
            href="#kontakt"
            onClick={() => setMobileOpen(false)}
            className="mt-4 flex min-h-[46px] w-full items-center justify-center rounded-full px-5 py-2.5 text-sm font-bold text-white shadow-[0_10px_24px_-6px_rgba(37,99,235,0.4)] transition-all"
            style={{
              backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
            }}
          >
            Erstanalyse buchen
          </a>
        </div>
      )}
    </header>
  );
}
