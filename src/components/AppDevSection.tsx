import { useState } from 'react';
import { ChevronRight, Code2 } from 'lucide-react';

const APP_FEATURES = [
  'Benutzerverwaltung, Rollenkonzept & Single Sign-On',
  'Echtzeit-Synchronisation für Web & native Android-Apps',
  'Strukturierte Dateiablage und verschlüsselte Backups auf Ihrem Server',
];

export function AppDevSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="apps"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-ink py-20 text-white md:py-28"
    >
      {/* Background image with fallback container */}
      {!imgError ? (
        <img
          src="/src/assets/images/app_architecture_backdrop_1795802199681.jpg"
          alt="Software-Architekturteam in einem europäischen Engineering-Studio"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-45"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 flex items-center justify-center bg-gradient-to-br from-slate-surface via-ink to-teal-deep/40"
        >
          <Code2 className="h-24 w-24 text-teal/15" />
        </div>
      )}

      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(19, 27, 36, 0.94) 0%, rgba(14, 72, 75, 0.80) 100%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] items-stretch gap-12 px-5 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-teal">App- &amp; Backend-Entwicklung</p>
            <h2 className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Schnell gebaut, wartbar, in Ihrer Hand.
            </h2>
            <p className="mt-6 max-w-[34rem] text-lg font-medium leading-relaxed text-white/85">
              Web- und Android-Apps mit PocketBase und FlutterFlow – maßgeschneidert für interne Workflows, Außendienst und Kundenportale.
            </p>
          </div>

          <div className="mt-10">
            <a
              href="#kontakt"
              className="inline-flex min-h-[48px] items-center gap-3 rounded-md border border-white/30 bg-white/10 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-teal hover:bg-teal hover:text-ink whitespace-nowrap shrink-0"
            >
              App-Architektur anfragen
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-ink/75 p-7 backdrop-blur-md md:p-9">
          <div>
            <p className="font-mono text-xs text-teal">
              PocketBase · FlutterFlow · REST &amp; Realtime API
            </p>
            <p className="mt-5 text-xl font-normal leading-relaxed text-white/90 md:text-2xl">
              Mit PocketBase als Datenkern und FlutterFlow als Oberfläche entstehen{' '}
              <span className="font-semibold text-amber-hl">
                individuelle Fach- und Workflow-Apps
              </span>{' '}
              in Wochen statt Quartalen.
            </p>
          </div>

          <ul className="mt-8 space-y-3.5 border-t border-white/15 pt-6 text-sm text-white/85 md:text-base">
            {APP_FEATURES.map((feat) => (
              <li key={feat} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-teal" aria-hidden="true" />
                <span>{feat}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
