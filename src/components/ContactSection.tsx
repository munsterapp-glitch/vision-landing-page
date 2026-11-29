import { useState, type FormEvent } from 'react';
import { Send } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { ContactWireframeMesh } from './ContactWireframeMesh';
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

function GradientCheckIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-5 w-5 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="check-sky-teal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <path
        d="M4.5 10.5l3.5 3.5 7.5-8"
        stroke="url(#check-sky-teal)"
        strokeWidth="2.3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GradientMailIcon() {
  return (
    <svg
      viewBox="0 0 20 20"
      className="h-4 w-4 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id="mail-sky-teal" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#2563EB" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>
      <rect
        x="2.2"
        y="4.2"
        width="15.6"
        height="11.6"
        rx="2"
        stroke="url(#mail-sky-teal)"
        strokeWidth="1.8"
      />
      <path
        d="M3 5.5l7 5 7-5"
        stroke="url(#mail-sky-teal)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ContactSection({ onOpenLegal }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submittedPayload, setSubmittedPayload] = useState<Omit<FormState, 'consent'> | null>(null);
  const prefersReducedMotion = useReducedMotion();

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
      className="relative scroll-mt-[88px] overflow-hidden border-t border-slate-200/80 bg-[#F8FAFC] py-20 text-[#0F172A] md:py-28"
    >
      <ContactWireframeMesh />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 mx-auto grid max-w-[1400px] items-center gap-12 px-5 md:px-10 lg:grid-cols-[0.9fr_1.1fr]"
      >
        {/* Calm Corporate Left Side */}
        <div className="flex flex-col justify-center">
          <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">
            Erstgespräch
          </p>

          <h2
            className="mt-3 text-[clamp(2.35rem,5vw,4.1rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-[#0F172A]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
              }}
            >
              Kostenlose
            </span>{' '}
            <br />
            Erstanalyse
          </h2>

          <p className="mt-6 max-w-[31rem] text-lg leading-relaxed text-[#475569]">
            Schildern Sie uns Ihren operativen Engpass. Wir melden uns mit einer konkreten Einschätzung,{' '}
            <strong className="font-bold text-[#0F172A]">
              welche Prozesse sich wirtschaftlich automatisieren lassen
            </strong>
            .
          </p>

          <ul className="mt-8 space-y-3.5 text-sm font-medium text-[#475569] md:text-base">
            <li className="flex items-center gap-3">
              <GradientCheckIcon />
              <span>Unverbindlich und ohne Kosten</span>
            </li>
            <li className="flex items-center gap-3">
              <GradientCheckIcon />
              <span>Technische Empfehlung statt Werbebroschüre</span>
            </li>
            <li className="flex items-center gap-3">
              <GradientCheckIcon />
              <span>Vertrauliche Behandlung Ihrer Unternehmensdaten</span>
            </li>
          </ul>

          <div className="mt-8 grid gap-5 border-t border-slate-200/90 pt-6 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                Direkt per E-Mail
              </p>
              <div className="mt-2 flex flex-col gap-2">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="inline-flex w-fit items-center gap-2.5 text-base font-semibold text-[#0F172A] transition-colors hover:text-[#0284C7]"
                >
                  <GradientMailIcon />
                  <span>{CONTACT_EMAIL}</span>
                </a>
                <a
                  href="mailto:info@vision-it-systems.de"
                  className="inline-flex w-fit items-center gap-2.5 text-base font-semibold text-[#0F172A] transition-colors hover:text-[#0284C7]"
                >
                  <GradientMailIcon />
                  <span>info@vision-it-systems.de</span>
                </a>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-[#475569]">
                Standort
              </p>
              <div className="mt-2">
                <a
                  href="https://maps.google.com/?q=An+der+Feuerwache,+48329+Havixbeck"
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Navigation starten"
                  aria-label="An der Feuerwache, 48329 Havixbeck – Navigation starten"
                  className="group relative inline-block text-base font-semibold text-[#0F172A] underline-offset-4 transition-colors hover:text-[#0369A1] hover:underline"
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
            </div>
          </div>
        </div>

        {/* Clean Crisp White Contact Form Card */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="grid gap-5 rounded-2xl border border-slate-200/90 bg-white/95 p-6 shadow-[0_20px_48px_-16px_rgba(15,23,42,0.08)] backdrop-blur-sm sm:grid-cols-2 md:p-9"
        >
          <label className="grid gap-2 text-sm font-semibold text-[#0F172A]">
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
              className="min-h-[46px] w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[#0F172A]">
            <span>Unternehmen</span>
            <input
              type="text"
              name="firma"
              autoComplete="organization"
              value={form.firma}
              onChange={(e) => setForm({ ...form, firma: e.target.value })}
              placeholder="Firma GmbH"
              className="min-h-[46px] w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[#0F172A]">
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
              className="min-h-[46px] w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[#0F172A]">
            <span>Anliegen</span>
            <select
              name="thema"
              value={form.thema}
              onChange={(e) => setForm({ ...form, thema: e.target.value })}
              className="min-h-[46px] w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-base text-[#0F172A] focus:border-[#0284C7] focus:outline-none"
            >
              <option value="Prozessautomatisierung (n8n)">Prozessautomatisierung (n8n)</option>
              <option value="App- & Backend-Entwicklung">App- &amp; Backend-Entwicklung</option>
              <option value="KI-Chatbot / Sprachassistent">KI-Chatbot / Sprachassistent</option>
              <option value="Komplettsystem">Komplettsystem</option>
              <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
            </select>
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[#0F172A] sm:col-span-2">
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
              className="w-full rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-base text-[#0F172A] placeholder:text-slate-400 focus:border-[#0284C7] focus:outline-none"
            />
          </label>

          <label className="flex items-start gap-3 text-sm leading-relaxed text-[#475569] sm:col-span-2">
            <input
              type="checkbox"
              checked={form.consent}
              onChange={(e) => setForm({ ...form, consent: e.target.checked })}
              className="mt-1 h-5 w-5 shrink-0 accent-[#0284C7]"
            />
            <span>
              Ich habe die{' '}
              <button
                type="button"
                onClick={() => onOpenLegal('datenschutz')}
                className="font-semibold text-[#0F172A] underline underline-offset-2 hover:text-[#0284C7]"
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
                className="btn-enterprise-primary inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-full px-7 py-3 text-sm font-semibold tracking-normal shadow-[0_10px_28px_-8px_rgba(29,78,216,0.48)] transition-all duration-250 hover:-translate-y-0.5 hover:shadow-[0_14px_34px_-6px_rgba(30,64,175,0.55)] disabled:opacity-60 whitespace-nowrap"
              >
                <span>{submitting ? 'Wird gesendet …' : 'Anfrage senden'}</span>
                <Send className="h-4 w-4" aria-hidden="true" />
              </button>
              <span className="text-xs text-[#475569]">
                Empfänger: {CONTACT_EMAIL}
              </span>
            </div>

            {errorMsg && (
              <p
                role="alert"
                className="mt-4 rounded-md border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
              >
                Fehler: {errorMsg}
              </p>
            )}

            {submitted && (
              <div
                role="status"
                className="mt-4 rounded-md border border-sky-200 bg-sky-50 px-4 py-3 text-sm text-[#0F172A]"
              >
                <p>
                  Bestätigung: Danke für Ihre Anfrage an {CONTACT_EMAIL}. Wir melden uns zeitnah mit einer ersten Einschätzung.
                </p>
                <a
                  href={mailtoHref}
                  className="mt-2 inline-flex items-center gap-2 font-semibold text-[#0284C7] underline underline-offset-4 hover:text-[#0D9488]"
                >
                  <GradientMailIcon />
                  <span>Alternativ im E-Mail-Programm an {CONTACT_EMAIL} öffnen</span>
                </a>
              </div>
            )}
          </div>
        </form>
      </motion.div>
    </section>
  );
}
