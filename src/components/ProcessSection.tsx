import { PROCESS_STEPS } from '../data/landingData';

export function ProcessSection() {
  return (
    <section
      id="prozess"
      className="scroll-mt-[72px] bg-[#E9EEF1] py-20 md:py-28"
      style={{ fontFamily: 'var(--font-montserrat)' }}
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <h2
          className="text-[clamp(2.4rem,5vw,4.2rem)] font-extrabold leading-none tracking-[-0.02em] text-[#1B2530]"
          style={{ fontFamily: 'var(--font-montserrat)' }}
        >
          Unser Prozess
        </h2>

        <ol className="mt-14 grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <li key={step.index} className="border-l-2 border-[#5BB52F] pl-6">
              <p className="text-sm font-medium uppercase text-[#1B2530]">
                Schritt {step.index}
              </p>
              <h3
                className="mt-4 text-[1.7rem] font-extrabold leading-tight text-[#1B2530]"
                style={{ fontFamily: 'var(--font-montserrat)' }}
              >
                {step.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#1B2530]/70">
                {step.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
