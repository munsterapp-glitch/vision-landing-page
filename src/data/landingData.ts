export type ServiceCategory = 'all' | 'automation' | 'platform';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  description: string;
  stack: string[];
  category: Exclude<ServiceCategory, 'all'>;
  spanClass: string;
  headerBg: string;
  headerDarkText: boolean;
  iconName: 'workflow' | 'smartphone' | 'mic' | 'monitor' | 'cloud';
}

export interface PillarItem {
  index: string;
  label: string;
  title: string;
  href: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CaseMetric {
  value: string;
  label: string;
}

export const TECH_STACK: string[] = [
  'n8n',
  'PocketBase',
  'FlutterFlow',
  'Docker',
  'Hetzner Cloud',
  'Ollama',
  'OpenAI',
  'Vapi',
  'LiveKit',
];

export const HERO_PILLARS: PillarItem[] = [
  {
    index: '01',
    label: 'Entdecken',
    title: 'Analyse & Strategie',
    href: '#leistungen',
  },
  {
    index: '02',
    label: 'Entwickeln',
    title: 'Apps, Backend & KI',
    href: '#apps',
  },
  {
    index: '03',
    label: 'Beschleunigen',
    title: 'Betrieb & Cloud',
    href: '#komplettsystem',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'integration',
    index: '01',
    title: 'Systemintegration & Automatisierung',
    description:
      'ERP, CRM, E-Mail und Fachanwendungen werden über n8n-Workflows verknüpft und überwacht.',
    stack: ['n8n', 'Integration'],
    category: 'automation',
    spanClass: 'md:col-span-2',
    headerBg: 'linear-gradient(135deg, #0F172A 0%, #1E3A8A 100%)',
    headerDarkText: false,
    iconName: 'workflow',
  },
  {
    id: 'apps',
    index: '02',
    title: 'Web-Apps, Android-Apps & PocketBase',
    description:
      'Individuelle Fach- und Workflow-Apps mit eigenem Backend, Anmeldung, Datenhaltung und Echtzeit-Sync.',
    stack: ['PocketBase', 'Android'],
    category: 'platform',
    spanClass: 'md:col-span-2',
    headerBg: 'linear-gradient(135deg, #1D4ED8 0%, #0284C7 100%)',
    headerDarkText: false,
    iconName: 'smartphone',
  },
  {
    id: 'assistants',
    index: '03',
    title: 'KI-Chatbots & Sprachassistenten',
    description:
      'Assistenten, die Ihr Wissen kennen und Aufgaben ausführen, im Chat, am Telefon und im Echtzeit-Dialog.',
    stack: ['Vapi', 'LiveKit'],
    category: 'automation',
    spanClass: 'md:col-span-2',
    headerBg: 'linear-gradient(135deg, #0284C7 0%, #06B6D4 100%)',
    headerDarkText: false,
    iconName: 'mic',
  },
  {
    id: 'web-local-ai',
    index: '04',
    title: 'Webdesign & lokale KI',
    description:
      'Klare, schnelle Websites und Portale, kombiniert mit Sprachmodellen auf Ihrer eigenen Hardware. Vertrauliche Daten verlassen Ihr Haus nicht.',
    stack: ['Webdesign', 'Ollama'],
    category: 'automation',
    spanClass: 'md:col-span-3',
    headerBg: 'linear-gradient(135deg, #0F172A 0%, #0284C7 100%)',
    headerDarkText: false,
    iconName: 'monitor',
  },
  {
    id: 'cloud-devops',
    index: '05',
    title: 'Cloud & DevOps, DSGVO-konform',
    description:
      'Containerisierte Plattformen auf EU-Infrastruktur mit Backups, Monitoring und dokumentierten Datenflüssen.',
    stack: ['Docker', 'Hetzner Cloud', 'DSGVO'],
    category: 'platform',
    spanClass: 'md:col-span-3',
    headerBg: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
    headerDarkText: false,
    iconName: 'cloud',
  },
];

export const CASE_METRICS: CaseMetric[] = [
  { value: '−90 %', label: 'manuelle Bearbeitung' },
  { value: '4 Min.', label: 'statt 45 Min. je Vorgang' },
  { value: '6 Wochen', label: 'bis zum Go-live' },
  { value: '100 %', label: 'Datenhaltung in der EU' },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    index: '1',
    title: 'Analyse & Strategie',
    description:
      'Wir erfassen Abläufe, Systeme und Datenlage und priorisieren, was sich zuerst rechnet.',
  },
  {
    index: '2',
    title: 'Architektur & Entwicklung',
    description:
      'Wir entwerfen die Zielarchitektur und liefern in kurzen Iterationen testbare Ergebnisse.',
  },
  {
    index: '3',
    title: 'Deployment & Go-live',
    description:
      'Rollout auf Ihrer EU-Infrastruktur, inklusive Schulung, Dokumentation und Übergabe.',
  },
  {
    index: '4',
    title: 'Wartung & Optimierung',
    description:
      'Wir überwachen, aktualisieren und erweitern das System, sobald sich Ihre Anforderungen ändern.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-n8n',
    question: 'Lässt sich n8n in unsere bestehende Systemlandschaft integrieren?',
    answer:
      'In aller Regel ja. n8n bringt mehrere hundert Anbindungen mit. Was fehlt, schließen wir über REST-Schnittstellen, Webhooks oder direkten Datenbankzugriff an – etwa bei ERP, CRM, Ticketing oder E-Mail. Im Erstgespräch klären wir, welche Systeme betroffen sind.',
  },
  {
    id: 'faq-pocketbase',
    question: 'Kann PocketBase eine produktive Android-App tragen?',
    answer:
      'Ja. PocketBase liefert Anmeldung, Datenbank, Dateiablage und Echtzeit-Updates über eine schlanke API; FlutterFlow baut darauf native Android- und Web-Oberflächen. Für Fach- und Workflow-Apps ist das ideal. Bei sehr hoher Last prüfen wir vorab, ob eine skalierte Datenbank sinnvoller ist.',
  },
  {
    id: 'faq-knowledge',
    question: 'Brauchen wir technisches Vorwissen im Team?',
    answer:
      'Nein. Sie beschreiben das Problem in Ihrer Fachsprache, wir übersetzen es in saubere Technik. Zur Übergabe gehören eine praxisnahe Schulung und verständliche Dokumentation. Betrieb und Weiterentwicklung können Sie bei uns belassen oder intern übernehmen.',
  },
  {
    id: 'faq-gdpr',
    question: 'Ist die Lösung vollständig DSGVO-konform?',
    answer:
      'Wir bauen auf EU-Hosting, Auftragsverarbeitungsverträge und lokale Modelle über Ollama, damit sensible Daten Ihre Infrastruktur nicht verlassen. Wo Cloud-Modelle wie OpenAI sinnvoll sind, setzen wir Pseudonymisierung ein und dokumentieren alle Datenflüsse für Ihren Datenschutzbeauftragten.',
  },
];
