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
      <div className="max-h-[85vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-7 text-[#0F172A] shadow-xl md:p-10">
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
          <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#475569] md:text-base">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-[#0F172A]">
              <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#0369A1]">
                Wichtiger Hinweis
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                Dies ist eine reine Testwebsite (Entwicklungsumgebung) zu Demonstrationszwecken. Die hier beschriebenen Funktionen und Systeme befinden sich in der Testphase.
              </p>
            </div>

            <div className="space-y-2 border-b border-slate-200 pb-5">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                Angaben gemäß § 5 TMG
              </h3>
              <p className="text-[#0F172A]">
                Vision IT Systems / Samir Demiri
                <br />
                An der Feuerwache
                <br />
                48329, Havixbeck
                <br />
                Deutschland
              </p>
            </div>

            <div className="space-y-2 border-b border-slate-200 pb-5">
              <h3 className="text-lg font-extrabold text-[#0F172A]">Kontakt</h3>
              <p>
                Telefon:
                <br />
                E-Mail: kontakt@vision-it-systems.de
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                Verantwortlich für den Inhalt nach § 55 Abs. 2 RStV
              </h3>
              <p className="text-[#0F172A]">
                Samir Demiri
                <br />
                An der Feuerwache
                <br />
                48329, Havixbeck
                <br />
                Deutschland
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-6 space-y-6 text-sm leading-relaxed text-[#475569] md:text-base">
            <div className="rounded-xl border border-sky-200 bg-sky-50/70 p-4 text-[#0F172A]">
              <p className="text-xs font-bold uppercase tracking-[0.06em] text-[#0369A1]">
                Wichtiger Hinweis
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                Dies ist eine reine Testwebsite (Entwicklungsumgebung) zu Demonstrationszwecken. Die hier beschriebenen Funktionen, Systeme (wie der KI-Chatbot, n8n-Automatisierungen und Google Maps) sowie die Server-Infrastruktur befinden sich in der Testphase. Es werden derzeit keine echten Kundendaten produktiv verarbeitet oder dauerhaft gespeichert.
              </p>
            </div>

            <div className="space-y-3 border-b border-slate-200 pb-5">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                1. Datenschutz auf einen Blick
              </h3>
              <p>
                <strong className="font-bold text-[#0F172A]">Allgemeine Hinweise</strong>
                <br />
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, wenn Sie diese Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert werden können.
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">Datenerfassung auf dieser Website</strong>
                <br />
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Die Kontaktdaten können Sie dem Impressum dieser Website entnehmen. Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen (z. B. durch Eingabe in unseren Chatbot oder ein Kontaktformular). Andere Daten werden automatisch oder nach Ihrer Einwilligung beim Besuch der Website durch unsere IT-Systeme erfasst (z. B. IP-Adresse, Browser oder Uhrzeit des Seitenaufrufs).
              </p>
            </div>

            <div className="space-y-3 border-b border-slate-200 pb-5">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                2. Hosting und Server-Infrastruktur
              </h3>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  Externes Hosting (Aktuelle Infrastruktur &amp; Hetzner Online)
                </strong>
                <br />
                Diese Website wird extern gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert.
              </p>
              <p>
                Wir weisen darauf hin, dass wir unsere Server-Infrastruktur im Rahmen der Optimierung auf die Hetzner Online GmbH (Industriestr. 25, 91710 Gunzenhausen, Deutschland) umstellen. Die Verarbeitung Ihrer Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO (unser berechtigtes Interesse an einer sicheren, schnellen und effizienten Bereitstellung unseres Online-Angebots durch einen professionellen Anbieter). Wir haben bzw. werden mit dem Hoster einen Vertrag über Auftragsverarbeitung (AVV) gemäß den Anforderungen des Art. 28 DSGVO schließen.
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  Name und Anschrift des Verantwortlichen
                </strong>
                <br />
                Der Verantwortliche im Sinne der Datenschutz-Grundverordnung (DSGVO) und anderer nationaler Datenschutzgesetze der Mitgliedsstaaten sowie sonstiger datenschutzrechtlicher Bestimmungen ist:
              </p>
              <p className="text-[#0F172A]">
                Vision IT Systems / Samir Demiri
                <br />
                An der Feuerwache
                <br />
                48329 Havixbeck
                <br />
                Deutschland
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">Kontakt:</strong>
                <br />
                E-Mail: kontakt@vision-it-systems.de
              </p>
            </div>

            <div className="space-y-3 border-b border-slate-200 pb-5">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                3. Allgemeine Erfassung und Funktionen der Website
              </h3>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  n8n Automatisierungs-Plattform
                </strong>
                <br />
                Wir nutzen für die interne Logik, Workflows und die Datenverarbeitung unserer Website die Automatisierungssoftware n8n (selbstgehostet auf unseren Servern). Über n8n werden Anfragen, System-Prozesse und Datenflüsse zwischen verschiedenen Diensten gesteuert. Da n8n auf unserer eigenen Server-Infrastruktur betrieben wird, verbleiben die Daten unter unserer direkten Kontrolle. Die Nutzung von n8n erfolgt zur Erfüllung von Verträgen (Art. 6 Abs. 1 lit. b DSGVO) sowie auf Grundlage unseres berechtigten Interesses an einer automatisierten und effizienten Gestaltung unserer Prozesse (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  KI-Chatbot-System (Groq API)
                </strong>
                <br />
                Auf unserer Website ist ein interaktiver KI-Chatbot (Chatbox) integriert, um Nutzeranfragen automatisiert zu beantworten. Wenn Sie den Chatbot nutzen, werden Ihre eingegebenen Textnachrichten (Prompts) sowie technisch notwendige Daten (z. B. IP-Adresse) verarbeitet. Zur Generierung der Antworten werden die Anfragen über eine gesicherte Schnittstelle (API) an die Groq, Inc. (Mountain View, Kalifornien, USA) weitergeleitet. Die Datenverarbeitung erfolgt auf Grundlage Ihrer ausdrücklichen Einwilligung (Art. 6 Abs. 1 lit. a DSGVO) beim Start des Chats bzw. zur Durchführung vorvertraglicher Maßnahmen (Art. 6 Abs. 1 lit. b DSGVO). Da Daten an ein Unternehmen in den USA übertragen werden können, wurden entsprechende Sicherheitsvorkehrungen (wie Standardvertragsklauseln der EU-Kommission) getroffen, um das Datenschutzniveau zu wahren.
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  KI-Sprachmodelle (Mistral AI)
                </strong>
                <br />
                Für ausgewählte KI-gestützte Textverarbeitungs-, Klassifizierungs- und Analysefunktionen nutzen wir zudem Modelle bzw. API-Dienste der Mistral AI SAS (15 rue des Halles, 75001 Paris, Frankreich). Soweit über diese Schnittstelle Anfragen verarbeitet werden, erfolgt die Verarbeitung auf Servern innerhalb der Europäischen Union auf Grundlage Ihrer Einwilligung (Art. 6 Abs. 1 lit. a DSGVO), zur Anbahnung oder Erfüllung eines Vertrags (Art. 6 Abs. 1 lit. b DSGVO) sowie unseres berechtigten Interesses an einer effizienten und DSGVO-konformen KI-Verarbeitung (Art. 6 Abs. 1 lit. f DSGVO) unter Abschluss eines Auftragsverarbeitungsvertrags gemäß Art. 28 DSGVO.
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  Live-Chat-System (Tawk.to)
                </strong>
                <br />
                Zur direkten Kommunikation und schnellen Beantwortung von Fragen nutzen wir auf dieser Website das Live-Chat-System der tawk.to inc. (187 East Warm Springs Rd, SB298, Las Vegas, NV 89119, USA). Beim Öffnen und Nutzen des Chat-Widgets werden Ihre Chat-Nachrichten, ggf. freiwillig angegebene Kontaktdaten (z. B. Name, E-Mail-Adresse), Ihre IP-Adresse, technische Browserdaten sowie funktional erforderliche Cookies verarbeitet, um die Chat-Sitzung aufrechtzuerhalten. Die Verarbeitung erfolgt auf Grundlage Ihrer Einwilligung beim Starten des Chats (Art. 6 Abs. 1 lit. a DSGVO) bzw. unseres berechtigten Interesses an einer schnellen Kundenkommunikation (Art. 6 Abs. 1 lit. f DSGVO). Eine Übermittlung von Daten in die USA ist durch geeignete Garantien wie die Standardvertragsklauseln der EU-Kommission abgesichert.
              </p>
              <p>
                <strong className="font-bold text-[#0F172A]">
                  E-Mail-Kommunikation (Google Gmail)
                </strong>
                <br />
                Wenn Sie uns per E-Mail kontaktieren, werden Ihre Angaben inklusive der von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Wir nutzen für die Abwicklung unseres E-Mail-Verkehrs den Dienst Gmail der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland). Die Verarbeitung dieser Daten erfolgt auf Grundlage von Art. 6 Abs. 1 lit. b DSGVO, sofern Ihre Anfrage mit der Erfüllung eines Vertrags zusammenhängt oder zur Durchführung vorvertraglicher Maßnahmen erforderlich ist. In allen übrigen Fällen beruht die Verarbeitung auf unserem berechtigten Interesse an der effektiven Bearbeitung der an uns gerichteten Anfragen (Art. 6 Abs. 1 lit. f DSGVO).
              </p>
            </div>

            <div className="space-y-3 border-b border-slate-200 pb-5">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                4. Plug-ins und Tools Third-Party
              </h3>
              <p>
                <strong className="font-bold text-[#0F172A]">Google Maps</strong>
                <br />
                Diese Seite nutzt über eine Schnittstelle (API) den Kartendienst Google Maps der Google Ireland Limited (Gordon House, Barrow Street, Dublin 4, Irland). Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP-Adresse zu speichern. Diese Informationen werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert. Der Anbieter dieser Seite hat keinen Einfluss auf diese Datenübertragung. Die Nutzung von Google Maps erfolgt im Interesse einer ansprechenden Darstellung unserer Online-Angebote und an einer leichten Auffindbarkeit der von uns auf der Website angegebenen Orte. Dies stellt ein berechtigtes Interesse im Sinne von Art. 6 Abs. 1 lit. f DSGVO dar. Sofern eine entsprechende Einwilligung abgefragt wurde, erfolgt die Verarbeitung ausschließlich auf Grundlage von Art. 6 Abs. 1 lit. a DSGVO.
              </p>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-extrabold text-[#0F172A]">
                5. Rechte der betroffenen Person (Ihre Rechte)
              </h3>
              <p>
                Sie haben das Recht, jederzeit unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung, Sperrung oder Löschung dieser Daten zu verlangen. Wenn Sie eine Einwilligung zur Datenverarbeitung erteilt haben, können Sie diese jederzeit für die Zukunft widerrufen. Zudem steht Ihnen ein Beschwerderecht bei der zuständigen Datenschutz-Aufsichtsbehörde zu.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
