import { useEffect, useRef, useState, type ReactNode } from 'react';

interface StackLogoItem {
  id: string;
  name: string;
  mark: ReactNode;
}

const LOGOS: StackLogoItem[] = [
  {
    id: 'n8n',
    name: 'n8n',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <circle cx="5.5" cy="14" r="2.75" stroke="currentColor" strokeWidth="2" />
        <circle cx="14" cy="7.5" r="2.75" stroke="currentColor" strokeWidth="2" />
        <circle cx="14" cy="20.5" r="2.75" stroke="currentColor" strokeWidth="2" />
        <circle cx="22.5" cy="14" r="2.75" stroke="currentColor" strokeWidth="2" />
        <path d="M8 12.6L11.5 9.2M8 15.4L11.5 18.8M16.5 9.2L20 12.6M16.5 18.8L20 15.4" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'pocketbase',
    name: 'PocketBase',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M5 6.5A2.5 2.5 0 0 1 7.5 4h13A2.5 2.5 0 0 1 23 6.5v8.2c0 4.9-4.1 8.6-9 9.8-4.9-1.2-9-4.9-9-9.8V6.5Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path d="M9.5 11.5h9M9.5 15.5h5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'flutterflow',
    name: 'FlutterFlow',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <path d="M15.5 4L6 13.5l3.2 3.2L21.9 4h-6.4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
        <path d="M15.5 14.5L10.8 19.2 15.5 24h6.4l-4.8-4.8 4.8-4.7h-6.4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'docker',
    name: 'Docker',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <rect x="6" y="11" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="10.5" y="11" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="15" y="11" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="10.5" y="6.5" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.7" />
        <rect x="15" y="6.5" width="3.5" height="3.5" stroke="currentColor" strokeWidth="1.7" />
        <path d="M3.5 16.5h17.8c1.4 0 2.6-.7 3.2-1.8.8.4 1.5.2 1.8-.3-.3-.9-1.2-1.4-2.1-1.3-.3-.9-1.1-1.6-2-1.8-.5 1-.3 2.1.2 2.9-.7.4-1.5.6-2.4.6H3.5c0 4.5 3.6 7.7 8.5 7.7 5.5 0 9.6-2.8 10.9-7.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'hetzner',
    name: 'Hetzner',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <rect x="4" y="4" width="20" height="20" rx="3" stroke="currentColor" strokeWidth="2" />
        <path d="M9.5 8.5v11M18.5 8.5v11M9.5 14h9" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'mistral',
    name: 'Mistral',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <rect x="4" y="6" width="4" height="4" fill="currentColor" />
        <rect x="20" y="6" width="4" height="4" fill="currentColor" />
        <rect x="4" y="10" width="8" height="4" fill="currentColor" />
        <rect x="16" y="10" width="8" height="4" fill="currentColor" />
        <rect x="4" y="14" width="20" height="4" fill="currentColor" />
        <rect x="4" y="18" width="4" height="4" fill="currentColor" />
        <rect x="12" y="18" width="4" height="4" fill="currentColor" />
        <rect x="20" y="18" width="4" height="4" fill="currentColor" />
      </svg>
    ),
  },
  {
    id: 'ollama',
    name: 'Ollama',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M9.5 11.5V6.8c0-.9 1.1-1.3 1.7-.7l2.1 2.2h1.4l2.1-2.2c.6-.6 1.7-.2 1.7.7v4.7c1.6 1.2 2.5 3 2.5 5.2 0 3.7-3 6.3-7 6.3s-7-2.6-7-6.3c0-2.2.9-4 2.5-5.2Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <circle cx="11.5" cy="14.5" r="1.1" fill="currentColor" />
        <circle cx="16.5" cy="14.5" r="1.1" fill="currentColor" />
        <path d="M12.5 18c.8.7 2.2.7 3 0" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'openai',
    name: 'OpenAI',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M14 4.2a4.6 4.6 0 0 1 4.2 2.6 4.6 4.6 0 0 1 5.1 4.5 4.6 4.6 0 0 1-1.1 5.8 4.6 4.6 0 0 1-4.1 6.7 4.6 4.6 0 0 1-4.1 0 4.6 4.6 0 0 1-4.1-6.7 4.6 4.6 0 0 1-1.1-5.8 4.6 4.6 0 0 1 5.1-4.5A4.6 4.6 0 0 1 14 4.2Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <polygon points="14,10.2 17.3,12.1 17.3,15.9 14,17.8 10.7,15.9 10.7,12.1" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'google-ai',
    name: 'Google AI',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <path
          d="M14 4c.9 5.3 4.7 9.1 10 10-5.3.9-9.1 4.7-10 10-.9-5.3-4.7-9.1-10-10 5.3-.9 9.1-4.7 10-10Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  {
    id: 'vapi',
    name: 'Vapi',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <path d="M5 11v6M9.5 8v12M14 5v18M18.5 8v12M23 11v6" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    id: 'livekit',
    name: 'LiveKit',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <rect x="5" y="5" width="7" height="7" stroke="currentColor" strokeWidth="1.9" />
        <rect x="16" y="5" width="7" height="7" stroke="currentColor" strokeWidth="1.9" />
        <rect x="5" y="16" width="7" height="7" stroke="currentColor" strokeWidth="1.9" />
        <rect x="12" y="12" width="4" height="4" fill="currentColor" />
        <rect x="16" y="16" width="7" height="7" stroke="currentColor" strokeWidth="1.9" />
      </svg>
    ),
  },
  {
    id: 'nginx',
    name: 'NGINX',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <polygon points="14,3.5 23,8.7 23,19.3 14,24.5 5,19.3 5,8.7" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M10.2 18.2V9.8l7.6 8.4V9.8" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'groq',
    name: 'Groq',
    mark: (
      <svg viewBox="0 0 28 28" className="h-7 w-7 shrink-0" fill="none" aria-hidden="true">
        <circle cx="14" cy="14" r="9.5" stroke="currentColor" strokeWidth="2" />
        <path d="M18.5 14a4.5 4.5 0 1 1-1.3-3.2M18.5 14v5.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    ),
  },
];

function LogoCard({ item }: { item: StackLogoItem }) {
  return (
    <div className="flex h-12 w-[176px] shrink-0 items-center justify-center gap-3 px-4 text-[#475569] transition-colors duration-200 hover:text-[#0284C7]">
      {item.mark}
      <span className="font-display text-sm font-semibold tracking-tight whitespace-nowrap">
        {item.name}
      </span>
    </div>
  );
}

export function TechStackCarousel() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [isInView, setIsInView] = useState(true);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        setIsInView(Boolean(entries[0]?.isIntersecting));
      },
      { rootMargin: '100px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={wrapRef}
      className={`border-y border-slate-200/90 bg-[#F8FAFC] py-6 text-[#0F172A] ${
        !isInView ? 'offscreen-pause' : ''
      }`}
      aria-label="Technologie-Stack"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-4 px-5 md:flex-row md:items-center md:gap-8 md:px-10">
        <span className="shrink-0 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1] whitespace-nowrap">
          Technologie-Stack
        </span>

        <div
          className="marquee-wrapper relative flex-1 overflow-hidden"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          }}
        >
          <div className="marquee-track">
            <div className="flex items-center gap-4 pr-4">
              {LOGOS.map((item) => (
                <LogoCard key={item.id} item={item} />
              ))}
            </div>
            <div className="flex items-center gap-4 pr-4" aria-hidden="true">
              {LOGOS.map((item) => (
                <LogoCard key={`${item.id}-dup`} item={item} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
