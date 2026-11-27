import { useState } from 'react';
import { Plus } from 'lucide-react';
import { FAQ_ITEMS } from '../data/landingData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="scroll-mt-[72px] bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[0.75fr_1.25fr]">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3.25rem)] font-extrabold tracking-tight text-ink">
            Häufige Fragen
          </h2>
          <p className="mt-4 max-w-sm text-base leading-relaxed text-ink/70">
            Klare Antworten zu Integration, Datensicherheit und Betrieb in der europäischen Cloud.
          </p>
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openId === item.id;
            const buttonId = `${item.id}-btn`;
            const panelId = `${item.id}-panel`;

            return (
              <div key={item.id}>
                <button
                  id={buttonId}
                  type="button"
                  onClick={() => toggle(item.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="flex min-h-[56px] w-full items-center justify-between gap-6 py-6 text-left text-base font-bold text-ink transition-colors duration-150 hover:text-teal-deep md:text-lg"
                >
                  <span>{item.question}</span>
                  <Plus
                    className={`h-5 w-5 shrink-0 text-teal-deep transition-transform duration-200 ${
                      isOpen ? 'rotate-45' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                <div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  data-open={isOpen}
                  className="accordion-panel"
                >
                  <div className="overflow-hidden">
                    <p className="max-w-[44rem] pb-6 text-base leading-relaxed text-ink/75">
                      {item.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
