import { useEffect, useState, type FormEvent } from 'react';
import { Check, Mail, Send } from 'lucide-react';
import type { LegalModalType } from './LegalModal';

const CONTACT_EMAIL = 'kontakt@vision-it-systems.de';

interface ContactSectionProps {
  onOpenLegal: (modal: Exclude<LegalModalType, null>) => void;
}

interface FormState {
  name: string;
  firma: string;
  email: string;
  thema: string;
  nachricht: string;
  consent: boolean;
}

const INITIAL_FORM: FormState = {
  name: '',
  firma: '',
  email: '',
  thema: 'Prozessautomatisierung (n8n)',
  nachricht: '',
  consent: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ onOpenLegal }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<Omit<FormState, 'consent'> | null>(null);
  const [videoReady, setVideoReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!form.name.trim()) {
      setErrorMsg('Bitte geben Sie Ihren Namen an.');
      return;
    }
    if (!EMAIL_RE.test(form.email.trim())) {
      setErrorMsg('Bitte geben Sie eine gültige geschäftliche E-Mail-Adresse an.');
      return;
    }
    if (!form.nachricht.trim()) {
      setErrorMsg('Bitte beschreiben Sie kurz Ihr Anliegen.');
      return;
    }
    if (!form.consent) {
      setErrorMsg('Bitte bestätigen Sie die Datenschutzerklärung zur Bearbeitung Ihrer Anfrage.');
      return;
    }

    const payload = {
      name: form.name.trim(),
      firma: form.firma.trim(),
      email: form.email.trim(),
      thema: form.thema,
      nachricht: form.nachricht.trim(),
    };

    setSubmitting(true);
    try {
      // Optional webhook endpoint via Vite env var
      const webhookUrl = import.meta.env.VITE_CONTACT_WEBHOOK_URL as string | undefined;
      if (webhookUrl) {
        const res = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            recipient: CONTACT_EMAIL,
            ...payload,
          }),
        });
        if (!res.ok) {
          throw new Error('Übermittlung fehlgeschlagen');
        }
      }

      setSubmitted(true);
      setSubmittedPayload(payload);
      setForm(INITIAL_FORM);
    } catch {
      setErrorMsg(
        'Das Senden ist aktuell fehlgeschlagen. Bitte senden Sie Ihre Anfrage direkt an ' +
          CONTACT_EMAIL +
          '.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const mailtoHref = submittedPayload
    ? `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
        `Erstanalyse: ${submittedPayload.thema}`
      )}&body=${encodeURIComponent(
        `Name: ${submittedPayload.name}\nUnternehmen: ${
          submittedPayload.firma || '–'
        }\nE-Mail: ${submittedPayload.email}\nAnliegen: ${
          submittedPayload.thema
        }\n\nNachricht:\n${submittedPayload.nachricht}`
      )}`
    : `mailto:${CONTACT_EMAIL}`;

  return (
    <section
      id="kontakt"
      className="relative isolate scroll-mt-[72px] overflow-hidden bg-ink py-20 text-white md:py-28"
    >
      {!reducedMotion && (
        <video
          className={`absolute inset-0 -z-20 h-full w-full object-cover transition-opacity duration-700 ${
            videoReady ? 'opacity-85' : 'opacity-0'
          }`}
          src="/assets/aistudio/video_sarene_oluje_f3d42b5e.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-hidden="true"
          tabIndex={-1}
          onLoadedData={() => setVideoReady(true)}
        />
      )}

      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            'linear-gradient(90deg, rgba(15, 21, 30, 0.86) 0%, rgba(15, 21, 30, 0.44) 100%)',
        }}
      />

      <div className="mx-auto grid max-w-[1400px] gap-12 px-5 md:px-10 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="flex flex-col justify-center">
          <p className="text-sm font-medium text-teal">Erstgespräch</p>
          <h2 className="mt-3 text-[clamp(2.25rem,5vw,4rem)] font-extrabold leading-[1.05] tracking-tight">
            Kostenlose Erstanalyse
          </h2>
          <p className="mt-6 max-w-[30rem] text-lg leading-relaxed text-white/85">
            Schildern Sie uns Ihren operativen Engpass. Wir melden uns mit einer konkreten Einschätzung,{' '}
            <span className="font-semibold text-amber-hl">
              welche Prozesse sich wirtschaftlich automatisieren lassen
            </span>
            .
          </p>

          <ul className="mt-8 space-y-3.5 text-sm font-medium text-white/90 md:text-base">
            <li className="flex items-center gap-3">
              <Check className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <span>Unverbindlich und ohne Kosten</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <span>Technische Empfehlung statt Werbebroschüre</span>
            </li>
            <li className="flex items-center gap-3">
              <Check className="h-5 w-5 shrink-0 text-teal" aria-hidden="true" />
              <span>Vertrauliche Behandlung Ihrer Unternehmensdaten</span>
            </li>
          </ul>

          <div className="mt-8 grid gap-5 border-t border-white/15 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-white/65">Direkt per E-Mail</p>
              <div className="mt-1.5 flex flex-col gap-1.5">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex w-fit items-center gap-2.5 text-base font-semibold text-teal transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <a
                  href="mailto:info@vision-it-systems.de"
                  className="inline-flex w-fit items-center gap-2.5 text-base font-semibold text-white/85 transition-colors hover:text-teal"
                >
                  <Mail className="h-4 w-4 shrink-0 text-teal" aria-hidden="true" />
                  <span>info@vision-it-systems.de</span>
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-medium text-white/65">Standort</p>
              <div className="mt-1.5">
                <a
                  href="https://maps.google.com/?q=An+der+Feuerwache,+48329"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Navigation starten"
                  aria-label="An der Feuerwache, 48329 – Navigation starten"
                  className="group relative inline-block text-base font-semibold text-white underline-offset-4 transition-colors hover:text-teal hover:underline"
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
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-5 rounded-xl border border-white/15 bg-ink/80 p-6 backdrop-blur-md sm:grid-cols-2 md:p-9"
        >
          <label className="grid gap-2 text-sm font-medium text-white/90">
            <span>Name *</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              value={form.name}
              onChange={(e) => {
                setForm({ ...form, name: e.target.value });
                setSubmitted(false);
              }}
              placeholder="Vor- und Nachname"
              className="min-h-[46px] w-full rounded-lg border border-white/25 bg-white/5 px-3.5 py-2.5 text-base text-white placeholder:text-white/45 focus:border-teal focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-white/90">
            <span>Unternehmen</span>
            <input
              type="text"
              name="firma"
              autoComplete="organization"
              value={form.firma}
              onChange={(e) => setForm({ ...form, firma: e.target.value })}
              placeholder="Firma GmbH"
              className="min-h-[46px] w-full rounded-lg border border-white/25 bg-white/5 px-3.5 py-2.5 text-base text-white placeholder:text-white/45 focus:border-teal focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-white/90">
            <span>E-Mail *</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={form.email}
              onChange={(e) => {
                setForm({ ...form, email: e.target.value });
                setSubmitted(false);
              }}
              placeholder="name@firma.de"
              className="min-h-[46px] w-full rounded-lg border border-white/25 bg-white/5 px-3.5 py-2.5 text-base text-white placeholder:text-white/45 focus:border-teal focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-medium text-white/90">
            <span>Anliegen</span>
            <select
              name="thema"
              value={form.thema}
              onChange={(e) => setForm({ ...form, thema: e.target.value })}
              className="min-h-[46px] w-full rounded-lg border border-white/25 bg-slate-surface px-3.5 py-2.5 text-base text-white focus:border-teal focus:outline-none"
            >
              <option value="Prozessautomatisierung (n8n)">Prozessautomatisierung (n8n)</option>
              <option value="App- & Backend-Entwicklung">App- &amp; Backend-Entwicklung</option>
              <option value="KI-Chatbot / Sprachassistent">KI-Chatbot / Sprachassistent</option>
              <option value="Komplettsystem">Komplettsystem</option>
              <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
            </select>
          </label>

          <label className="grid gap-2 text-sm font-medium text-white/90 sm:col-span-2">
            <span>Nachricht *</span>
            <textarea
              name="nachricht"
              rows={4}
              required
              value={form.nachricht}
              onChange={(e) => {
                setForm({ ...form, nachricht: e.target.value });
                setSubmitted(false);
              }}
              placeholder="Welche Abläufe kosten Ihr Team aktuell am meisten Zeit?"
              className="w-full rounded-lg border border-white/25 bg-white/5 px-3.5 py-2.5 text-base text-white placeholder:text-white/45 focus:border-teal focus:outline-none"
            />
          </label>

          <label className="flex items-start gap-3 text-sm leading-relaxed text-white/80 sm:col-span-2">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 h-5 w-5 shrink-0 accent-[#14DDD6]"
            />
            <span>
              Ich habe die{' '}
              <button
                type="button"
                onClick={() => onOpenLegal('datenschutz')}
                className="font-medium text-white underline underline-offset-2 hover:text-teal"
              >
                Datenschutzerklärung
              </button>{' '}
              gelesen und stimme der Verarbeitung meiner Angaben zur Bearbeitung der Anfrage zu.
            </span>
          </label>

          <div className="sm:col-span-2">
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-md bg-teal px-6 py-3 text-sm font-bold text-ink transition-colors duration-150 hover:bg-white disabled:opacity-60 whitespace-nowrap"
              >
                <span>{submitting ? 'Wird gesendet …' : 'Anfrage senden'}</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-white/65">
                Empfänger: {CONTACT_EMAIL}
              </span>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-400/40 bg-red-950/50 px-4 py-3 text-sm text-red-200"
              >
                Fehler: {errorMsg}
              </p>
            )}

            {submitted && (
              <div
                role="status"
                className="mt-4 rounded-md border border-teal/40 bg-teal/15 px-4 py-3 text-sm text-teal"
              >
                <p>
                  Bestätigung: Danke für Ihre Anfrage an {CONTACT_EMAIL}. Wir melden uns zeitnah mit einer ersten Einschätzung.
                </p>
                <a
                  href={mailtoHref}
                  className="mt-2 inline-flex items-center gap-2 font-semibold text-white underline underline-offset-4 hover:text-teal"
                >
                  <Mail className="h-4 w-4" aria-hidden="true" />
                  <span>Alternativ im E-Mail-Programm an {CONTACT_EMAIL} öffnen</span>
                </a>
              </div>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
