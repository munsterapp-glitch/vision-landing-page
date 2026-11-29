import { useEffect } from 'react';
import { X } from 'lucide-react';

export type LegalModalType = 'impressum' | 'datenschutz' | null;

interface LegalModalProps {
  activeModal: LegalModalType;
  onClose: () => void;
}

export function LegalModal({ activeModal, onClose }: LegalModalProps) {
  useEffect(() => {
    if (!activeModal) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeModal, onClose]);

  if (!activeModal) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/65 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 text-[#0F172A] shadow-xl md:p-10">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <h2 id="legal-modal-title" className="text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A]">
            {activeModal === 'impressum' ? 'Impressum' : 'Datenschutzerklärung'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="grid h-11 w-11 shrink-0 place-items-center rounded-md border border-slate-200 text-[#0F172A] transition-colors hover:bg-[#F8FAFC] hover:text-[#0284C7]"
            aria-label="Schließen"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {activeModal === 'impressum' ? (
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#475569] md:text-base">
            <p>
              <strong className="font-bold text-[#0F172A]">Angaben gemäß § 5 DDG</strong>
              <br />
              Vision IT Systems
              <br />
              An der Feuerwache
              <br />
              48329 Havixbeck
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">Vertreten durch</strong>
              <br />
              [Name der vertretungsberechtigten Person]
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">Kontakt</strong>
              <br />
              E-Mail: kontakt@vision-it-systems.de / info@vision-it-systems.de
              <br />
              Telefon: [Telefonnummer]
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">Registereintrag und Umsatzsteuer</strong>
              <br />
              Registergericht und -nummer: [Angabe]
              <br />
              USt-IdNr. gemäß § 27a UStG: [Angabe]
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">Verantwortlich für den Inhalt gemäß § 18 Abs. 2 MStV</strong>
              <br />
              [Name und Anschrift]
            </p>
          </div>
        ) : (
          <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#475569] md:text-base">
            <p>
              <strong className="font-bold text-[#0F172A]">1. Verantwortlicher</strong>
              <br />
              Vision IT Systems, An der Feuerwache, 48329 Havixbeck, kontakt@vision-it-systems.de.
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">2. Kontaktformular</strong>
              <br />
              Wir verarbeiten Ihre Angaben (Name, Unternehmen, E-Mail, Nachricht) ausschließlich, um Ihre Anfrage zu beantworten. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b bzw. lit. f DSGVO. Die Daten werden gelöscht, sobald die Anfrage erledigt ist und keine Aufbewahrungspflichten entgegenstehen.
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">3. Hosting und Server-Logs</strong>
              <br />
              Beim Aufruf dieser Seite werden technisch notwendige Verbindungsdaten (u. a. IP-Adresse, Zeitpunkt) auf EU-Infrastruktur verarbeitet. [Hosting-Anbieter und Standort ergänzen.]
            </p>
            <p>
              <strong className="font-bold text-[#0F172A]">4. Ihre Rechte</strong>
              <br />
              Sie haben das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung, Datenübertragbarkeit und Widerspruch. Zudem können Sie sich bei der zuständigen Datenschutz-Aufsichtsbehörde beschweren.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
