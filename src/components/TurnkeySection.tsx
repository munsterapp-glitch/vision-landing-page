import { useState } from 'react';
import { BrainCircuit, ChevronRight, Server, Workflow } from 'lucide-react';

type AiDeploymentMode = 'local' | 'cloud';

const AI_MODES: Record<
  AiDeploymentMode,
  {
    label: string;
    model: string;
    residency: string;
    summary: string;
  }
> = {
  local: {
    label: 'Lokale KI (Ollama)',
    model: 'Self-Hosted Open-Weight LLMs',
    residency: '100 % auf Ihrer EU-Hardware',
    summary:
      'Sensible Verträge, Personaldaten und interne Dokumente verlassen Ihre eigene Server-Umgebung zu keinem Zeitpunkt.',
  },
  cloud: {
    label: 'Cloud KI (OpenAI)',
    model: 'API mit vorgeschalteter Pseudonymisierung',
    residency: 'EU-Gateway & AV-Vertrag',
    summary:
      'Maximale Sprachqualität für komplexe Analysen – Personen- und Kundendaten werden vor dem API-Aufruf automatisch maskiert.',
  },
};

export function TurnkeySection() {
  const [aiMode, setAiMode] = useState<AiDeploymentMode>('local');
  const [imgError, setImgError] = useState(false);

  const currentMode = AI_MODES[aiMode];

  return (
    <section
      id="komplettsystem"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-slate-surface py-20 text-white md:py-28"
    >
      {!imgError ? (
        <img
          src="/src/assets/images/eu_cloud_infrastructure_1795802199525.jpg"
          alt="Europäische Rechenzentrums-Infrastruktur mit strukturierten Serverracks"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35"
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-20 flex items-center justify-center bg-gradient-to-br from-ink to-slate-surface"
        >
          <Server className="h-24 w-24 text-teal/15" />
        </div>
      )}

      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(19, 27, 36, 0.94) 0%, rgba(19, 27, 36, 0.72) 100%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] items-stretch gap-12 px-5 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="flex flex-col justify-between">
          <div>
            <p className="text-sm font-medium text-teal">Schlüsselfertige Plattform</p>
            <h2 className="mt-3 text-[clamp(2.25rem,5vw,4.25rem)] font-extrabold leading-[1.05] tracking-tight">
              Komplettsystem
            </h2>
            <p className="mt-6 max-w-[34rem] text-lg font-medium leading-relaxed text-white/85">
              Hosting, n8n-Backend und KI-Integration aus einer Hand –{' '}
              <span className="text-amber-hl">betriebsbereit übergeben</span> und auf Wunsch langfristig von uns betrieben.
            </p>

            <ul className="mt-8 space-y-4 text-sm text-white/85 md:text-base">
              <li className="flex items-center gap-3">
                <Server className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <span>Docker-Hosting auf Hetzner Cloud, Standort Deutschland / EU</span>
              </li>
              <li className="flex items-center gap-3">
                <Workflow className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <span>n8n als zentrales Backend für Workflows und Fehlerüberwachung</span>
              </li>
              <li className="flex items-center gap-3">
                <BrainCircuit className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
                <span>KI lokal (Ollama) oder via OpenAI – passend zu Ihrer Datenlage</span>
              </li>
            </ul>
          </div>

          <div className="mt-10">
            <a
              href="#kontakt"
              className="inline-flex min-h-[48px] items-center gap-3 rounded-md bg-teal px-6 py-3 text-sm font-bold text-ink transition-colors duration-150 hover:bg-white whitespace-nowrap shrink-0"
            >
              Komplettsystem anfragen
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Interactive KI Deployment Comparison Card */}
        <div className="flex flex-col justify-between rounded-xl border border-white/15 bg-ink/80 p-7 backdrop-blur-md md:p-9">
          <div>
            <p className="text-sm font-medium text-white/70">KI-Betriebsmodell wählen</p>

            <div
              className="mt-4 inline-flex w-full rounded-lg border border-white/15 bg-white/5 p-1"
              role="group"
              aria-label="KI-Betriebsmodell"
            >
              {(['local', 'cloud'] as const).map((mode) => {
                const active = aiMode === mode;
                return (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setAiMode(mode)}
                    className={`min-h-[40px] flex-1 rounded-md px-3 py-2 text-xs font-semibold transition-colors duration-150 whitespace-nowrap ${
                      active
                        ? 'bg-teal text-ink'
                        : 'text-white/75 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {AI_MODES[mode].label}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 space-y-4">
              <div>
                <p className="font-mono text-xs text-teal">{currentMode.residency}</p>
                <h3 className="mt-1.5 text-xl font-bold text-white md:text-2xl">
                  {currentMode.model}
                </h3>
              </div>
              <p className="text-base leading-relaxed text-white/80">{currentMode.summary}</p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/15 pt-6 font-mono text-xs text-white/75">
            <div>
              <p className="text-white/50">Infrastruktur</p>
              <p className="mt-1 text-sm font-medium text-white">Docker · Hetzner EU</p>
            </div>
            <div>
              <p className="text-white/50">Datenschutz</p>
              <p className="mt-1 text-sm font-medium text-white">AVV &amp; Audit-Logs</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
