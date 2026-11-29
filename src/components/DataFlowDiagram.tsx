import { useEffect, useRef } from 'react';
import { Bot, Database, Layers, Smartphone, Workflow } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';

interface FlowNode {
  id: string;
  label: string;
  sublabel: string;
  accent: string;
  badgeBg: string;
  icon: 'flutter' | 'supabase' | 'pocketbase' | 'n8n' | 'ai';
}

const FLOW_NODES: FlowNode[] = [
  {
    id: 'flutter',
    label: 'Flutter',
    sublabel: 'Mobile & Web UI',
    accent: '#0284C7',
    badgeBg: '#F0F9FF',
    icon: 'flutter',
  },
  {
    id: 'supabase',
    label: 'Supabase',
    sublabel: 'PostgreSQL & Auth',
    accent: '#2563EB',
    badgeBg: '#EFF6FF',
    icon: 'supabase',
  },
  {
    id: 'n8n',
    label: 'n8n Engine',
    sublabel: 'Workflow-Automation',
    accent: '#0891B2',
    badgeBg: '#ECFEFF',
    icon: 'n8n',
  },
  {
    id: 'pocketbase',
    label: 'PocketBase',
    sublabel: 'Echtzeit-Backend',
    accent: '#0F172A',
    badgeBg: '#F8FAFC',
    icon: 'pocketbase',
  },
  {
    id: 'ai-bots',
    label: 'KI-Bots',
    sublabel: 'Ollama & Voice AI',
    accent: '#0284C7',
    badgeBg: '#F0F9FF',
    icon: 'ai',
  },
];

function NodeIcon({ icon, color }: { icon: FlowNode['icon']; color: string }) {
  switch (icon) {
    case 'flutter':
      return <Smartphone className="h-5 w-5" style={{ color }} aria-hidden="true" />;
    case 'supabase':
      return <Database className="h-5 w-5" style={{ color }} aria-hidden="true" />;
    case 'pocketbase':
      return <Layers className="h-5 w-5" style={{ color }} aria-hidden="true" />;
    case 'n8n':
      return <Workflow className="h-5 w-5" style={{ color }} aria-hidden="true" />;
    case 'ai':
      return <Bot className="h-5 w-5" style={{ color }} aria-hidden="true" />;
  }
}

export function DataFlowDiagram() {
  const prefersReducedMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const el = containerRef.current;
    const svg = svgRef.current;
    if (!el || !svg) return;
    const io = new IntersectionObserver(
      (entries) => {
        const visible = Boolean(entries[0]?.isIntersecting);
        if (visible && !prefersReducedMotion) {
          svg.unpauseAnimations?.();
        } else {
          svg.pauseAnimations?.();
        }
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [prefersReducedMotion]);

  return (
    <div ref={containerRef} className="border-b border-slate-200/80 bg-white py-14 md:py-16">
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#0369A1]">
              Echtzeit-Datenfluss &amp; Architektur
            </p>
            <h3 className="mt-2 text-2xl font-extrabold tracking-[-0.03em] text-[#0F172A] md:text-3xl">
              Vernetzte Systeme{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #2563EB 0%, #06B6D4 100%)',
                }}
              >
                ohne Medienbrüche.
              </span>
            </h3>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569]">
            <strong className="font-bold text-[#0F172A]">n8n</strong> orchestriert APIs, Datenbanken, mobile Apps und KI-Assistenten synchron in Echtzeit auf EU-Infrastruktur.
          </p>
        </div>

        {/* Desktop Interactive SVG Data Flow Canvas */}
        <div className="relative mt-10 overflow-hidden rounded-2xl border border-slate-200/90 bg-gradient-to-b from-[#F8FAFC] to-white p-6 shadow-[0_8px_30px_-16px_rgba(15,23,42,0.08)] md:p-10">
          {/* Subtle architectural dot background */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              backgroundImage: 'radial-gradient(rgba(148, 163, 184, 0.25) 1px, transparent 1px)',
              backgroundSize: '20px 20px',
            }}
          />

          {/* SVG Connecting Lines + Traveling Glowing Data Packets (Desktop) */}
          <svg
            ref={svgRef}
            viewBox="0 0 1200 180"
            className="pointer-events-none relative z-0 hidden h-44 w-full lg:block"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="flowGradBlue" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#0284C7" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#06B6D4" stopOpacity="0.55" />
              </linearGradient>
              <filter id="packetGlow" x="-50%" y="-50%" width="200%" height="200%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Base thin SVG lines connecting the 5 node columns */}
            <path
              id="path-1"
              d="M 110 90 C 200 38, 260 38, 355 90"
              stroke="url(#flowGradBlue)"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />
            <path
              id="path-2"
              d="M 355 90 C 445 142, 505 142, 600 90"
              stroke="url(#flowGradBlue)"
              strokeWidth="1.75"
            />
            <path
              id="path-3"
              d="M 600 90 C 695 38, 755 38, 845 90"
              stroke="url(#flowGradBlue)"
              strokeWidth="1.75"
            />
            <path
              id="path-4"
              d="M 845 90 C 935 142, 995 142, 1090 90"
              stroke="url(#flowGradBlue)"
              strokeWidth="1.75"
              strokeDasharray="4 4"
            />
            {/* Direct high-speed return bus from AI Bots to n8n */}
            <path
              id="path-return"
              d="M 1090 90 C 960 20, 740 20, 600 90"
              stroke="#7DD3FC"
              strokeWidth="1.25"
              strokeOpacity="0.65"
            />

            {/* Animated light packets traveling along the SVG paths */}
            {!prefersReducedMotion && (
              <>
                <circle r="4.5" fill="#2563EB" filter="url(#packetGlow)">
                  <animateMotion dur="2.6s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#path-1" />
                  </animateMotion>
                </circle>
                <circle r="4.5" fill="#0284C7" filter="url(#packetGlow)">
                  <animateMotion dur="2.4s" begin="0.5s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#path-2" />
                  </animateMotion>
                </circle>
                <circle r="4.5" fill="#06B6D4" filter="url(#packetGlow)">
                  <animateMotion dur="2.2s" begin="1.1s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#path-3" />
                  </animateMotion>
                </circle>
                <circle r="4.5" fill="#0284C7" filter="url(#packetGlow)">
                  <animateMotion dur="2.5s" begin="1.6s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#path-4" />
                  </animateMotion>
                </circle>
                <circle r="3.5" fill="#06B6D4" filter="url(#packetGlow)">
                  <animateMotion dur="3.4s" begin="0.8s" repeatCount="indefinite" rotate="auto">
                    <mpath href="#path-return" />
                  </animateMotion>
                </circle>
              </>
            )}
          </svg>

          {/* 5 Glass Nodes Grid */}
          <div className="relative z-10 grid gap-4 sm:grid-cols-2 lg:-mt-28 lg:grid-cols-5">
            {FLOW_NODES.map((node, idx) => (
              <motion.div
                key={node.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group relative flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white/95 p-5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-[#0284C7]/40 hover:shadow-[0_14px_30px_-12px_rgba(2,132,199,0.16)]"
              >
                <div className="flex items-center justify-between gap-3">
                  <div
                    className="grid h-10 w-10 place-items-center rounded-lg border border-slate-200/70"
                    style={{ backgroundColor: node.badgeBg }}
                  >
                    <NodeIcon icon={node.icon} color={node.accent} />
                  </div>
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#06B6D4] ring-4 ring-sky-50" />
                </div>

                <div className="mt-4">
                  <p className="text-base font-bold tracking-[-0.02em] text-[#0F172A]">
                    {node.label}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[#475569]">
                    {node.sublabel}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
