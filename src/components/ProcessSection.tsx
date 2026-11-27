import { PROCESS_STEPS } from '../data/landingData';

export function ProcessSection() {
  return (
    <section id="prozess" className="scroll-mt-[72px] bg-mist py-20 md:py-28">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="max-w-2xl">
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-ink">
            Unser Prozess
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-ink/70">
            In vier strukturierten Phasen von der ersten Bestandsaufnahme bis zum stabilen Produktivbetrieb.
          </p>
        </div>

        <ol className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li key={step.index} className="border-t border-slate-300 pt-6">
              <p className="font-mono text-xs font-medium text-teal-deep tabular-nums">
                Schritt {step.index}
              </p>
              <h3 className="mt-3 text-xl font-bold leading-snug tracking-tight text-ink md:text-2xl">
                {step.title}
              </h3>
              <p className="mt-3 text-base leading-relaxed text-ink/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
