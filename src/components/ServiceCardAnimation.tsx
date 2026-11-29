import { useEffect, useRef } from 'react';
import type { ServiceItem } from '../data/landingData';

interface ServiceCardAnimationProps {
  id: ServiceItem['id'];
  reducedMotion?: boolean;
  inView?: boolean;
}

export function ServiceCardAnimation({
  id,
  reducedMotion = false,
  inView = true,
}: ServiceCardAnimationProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;
    if (inView && !reducedMotion) {
      svg.unpauseAnimations?.();
    } else {
      svg.pauseAnimations?.();
    }
  }, [inView, reducedMotion]);

  switch (id) {
    /* 1. Systemintegration & Automatisierung - n8n workflow */
    case 'integration':
      return (
        <div
          aria-hidden="true"
          className="relative flex flex-1 items-center justify-center py-2"
        >
          <div className="relative flex w-full max-w-[300px] items-center justify-between px-1">
            {/* Background SVG connector paths & traveling glowing data packets */}
            <svg
              ref={svgRef}
              viewBox="0 0 300 84"
              className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
              fill="none"
            >
              <defs>
                <filter id="n8n-packet-glow" x="-60%" y="-60%" width="220%" height="220%">
                  <feGaussianBlur stdDeviation="2.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <linearGradient id="n8n-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(147,197,253,0.4)" />
                  <stop offset="50%" stopColor="rgba(56,189,248,0.85)" />
                  <stop offset="100%" stopColor="rgba(165,243,252,0.45)" />
                </linearGradient>
              </defs>

              {/* Main forward workflow track: CRM -> n8n -> ERP */}
              <path
                id="n8n-loop-path"
                d="M 44 38 L 256 38 C 234 74, 66 74, 44 38 Z"
                stroke="rgba(255,255,255,0.16)"
                strokeWidth="1.25"
              />
              <path
                d="M 44 38 L 256 38"
                stroke="url(#n8n-line-grad)"
                strokeWidth="1.75"
                className="bento-dash-flow"
              />
              <path
                d="M 256 38 C 234 74, 66 74, 44 38"
                stroke="rgba(125,211,252,0.28)"
                strokeWidth="1.25"
                strokeDasharray="3 4"
              />

              {!reducedMotion && (
                <>
                  <circle r="3.6" fill="#38BDF8" filter="url(#n8n-packet-glow)">
                    <animateMotion
                      dur="3.2s"
                      repeatCount="indefinite"
                      path="M 44 38 L 256 38 C 234 74, 66 74, 44 38 Z"
                    />
                  </circle>
                  <circle r="2.6" fill="#FFFFFF" opacity="0.95" filter="url(#n8n-packet-glow)">
                    <animateMotion
                      dur="3.2s"
                      begin="-1.6s"
                      repeatCount="indefinite"
                      path="M 44 38 L 256 38 C 234 74, 66 74, 44 38 Z"
                    />
                  </circle>
                </>
              )}
            </svg>

            {/* Left Node: CRM */}
            <div className="relative z-10 flex flex-col items-center gap-1 rounded-xl border border-white/25 bg-white/15 px-3 py-2 shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-cyan-200/60 group-hover:bg-white/20">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
              <span className="text-[11px] font-bold tracking-wide text-white">CRM</span>
            </div>

            {/* Center Node: n8n (pulses as packet passes) */}
            <div className="bento-n8n-pulse relative z-10 flex items-center gap-1.5 rounded-xl border border-cyan-300/55 bg-slate-900/70 px-3.5 py-2.5 shadow-[0_0_16px_rgba(34,211,238,0.28)] transition-colors duration-300 group-hover:border-cyan-200 group-hover:bg-slate-900/85">
              <svg className="h-3.5 w-3.5 text-cyan-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <circle cx="6" cy="6" r="2.5" />
                <circle cx="18" cy="6" r="2.5" />
                <circle cx="12" cy="18" r="2.5" />
                <path d="M8.2 7.5 11 15.8M15.8 7.5 13 15.8M8.5 6h7" strokeLinecap="round" />
              </svg>
              <span className="text-xs font-extrabold tracking-tight text-white">n8n</span>
            </div>

            {/* Right Node: ERP */}
            <div className="relative z-10 flex flex-col items-center gap-1 rounded-xl border border-white/25 bg-white/15 px-3 py-2 shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-cyan-200/60 group-hover:bg-white/20">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
              <span className="text-[11px] font-bold tracking-wide text-white">ERP</span>
            </div>
          </div>
        </div>
      );

    /* 2. Web-Apps, Android-Apps & PocketBase */
    case 'apps':
      return (
        <div
          aria-hidden="true"
          className="relative flex flex-1 items-center justify-center py-1"
        >
          <div className="relative w-full max-w-[285px]">
            {/* Mini Web App Window */}
            <div className="w-[84%] rounded-xl border border-white/25 bg-slate-950/38 p-2.5 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.45)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/45 group-hover:bg-slate-950/48">
              <div className="flex items-center justify-between border-b border-white/15 pb-1.5">
                <div className="flex items-center gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-white/45" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/30" />
                  <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/35 bg-emerald-400/15 px-2 py-0.5 text-[9px] font-bold tracking-wide text-emerald-200 transition-all duration-300 group-hover:border-emerald-300/65 group-hover:bg-emerald-400/25">
                  <span className="relative flex h-1.5 w-1.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-300 opacity-75" />
                    <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-300" />
                  </span>
                  Echtzeit-Sync
                </span>
              </div>

              {/* Animated Table Rows */}
              <div className="mt-2 space-y-1.5">
                <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/8 px-2 py-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-8 rounded-full bg-white/55" />
                    <span className="h-1.5 w-6 rounded-full bg-sky-200/45" />
                  </div>
                  <span className="h-1.5 w-4 rounded-full bg-cyan-300/70" />
                </div>

                {/* Live refreshing row */}
                <div className="bento-row-refresh flex items-center justify-between rounded-md border border-emerald-300/45 bg-emerald-400/18 px-2 py-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-10 rounded-full bg-white/85" />
                    <span className="h-1.5 w-5 rounded-full bg-emerald-200/75" />
                  </div>
                  <span className="text-[8px] font-bold uppercase tracking-wider text-emerald-200">
                    Synced
                  </span>
                </div>

                <div className="flex items-center justify-between rounded-md border border-white/10 bg-white/8 px-2 py-1">
                  <div className="flex items-center gap-1.5">
                    <span className="h-1.5 w-7 rounded-full bg-white/45" />
                    <span className="h-1.5 w-8 rounded-full bg-white/25" />
                  </div>
                  <span className="h-1.5 w-4 rounded-full bg-white/35" />
                </div>
              </div>
            </div>

            {/* Overlapping Mobile App Mockup */}
            <div className="absolute -bottom-1.5 right-0 w-[76px] rounded-xl border border-white/35 bg-slate-900/88 p-2 shadow-[0_14px_26px_-8px_rgba(15,23,42,0.65)] transition-all duration-300 group-hover:-translate-y-2 group-hover:translate-x-0.5 group-hover:border-cyan-200/65">
              <div className="mx-auto mb-1.5 h-1 w-6 rounded-full bg-white/30" />
              <div className="space-y-1.5">
                <div className="rounded-md bg-gradient-to-r from-cyan-400/35 to-blue-500/35 p-1.5">
                  <div className="h-1.5 w-8 rounded-full bg-white/85" />
                  <div className="mt-1 h-1 w-5 rounded-full bg-cyan-200/75" />
                </div>
                <div className="flex items-center justify-between px-0.5">
                  <span className="h-1.5 w-6 rounded-full bg-white/40" />
                  <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_rgba(110,231,183,0.9)]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* 3. KI-Chatbots & Sprachassistenten - Vapi / LiveKit */
    case 'assistants':
      return (
        <div
          aria-hidden="true"
          className="relative flex flex-1 flex-col items-center justify-center gap-3 py-1"
        >
          {/* Floating Glass Speech Bubble with Mic & Animated Typing Dots */}
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/30 bg-white/20 px-3.5 py-1.5 shadow-[0_10px_24px_-8px_rgba(15,23,42,0.3)] transition-all duration-300 group-hover:-translate-y-1 group-hover:border-white/55 group-hover:bg-white/28">
            <span className="grid h-5 w-5 place-items-center rounded-full bg-white/20 text-white">
              <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <rect x="9" y="2" width="6" height="11" rx="3" />
                <path d="M5 10a7 7 0 0 0 14 0M12 17v5M8 22h8" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <div className="flex items-center gap-1" aria-hidden="true">
              <span className="bento-typing-dot h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: '0s' }} />
              <span className="bento-typing-dot h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: '0.2s' }} />
              <span className="bento-typing-dot h-1.5 w-1.5 rounded-full bg-white" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>

          {/* 9-Bar Live Voice Equalizer */}
          <div className="flex h-12 items-center justify-center gap-1.5 transition-transform duration-300 group-hover:scale-y-110">
            {[
              { height: '18px', delay: '0s', dur: '1.1s', opacity: 'bg-white/60' },
              { height: '30px', delay: '0.18s', dur: '0.95s', opacity: 'bg-white/80' },
              { height: '42px', delay: '0.08s', dur: '1.25s', opacity: 'bg-white/95' },
              { height: '24px', delay: '0.32s', dur: '1.0s', opacity: 'bg-cyan-100/90' },
              { height: '46px', delay: '0.14s', dur: '1.15s', opacity: 'bg-white' },
              { height: '28px', delay: '0.26s', dur: '0.9s', opacity: 'bg-cyan-100/90' },
              { height: '40px', delay: '0.05s', dur: '1.2s', opacity: 'bg-white/95' },
              { height: '26px', delay: '0.22s', dur: '1.05s', opacity: 'bg-white/80' },
              { height: '16px', delay: '0.12s', dur: '1.15s', opacity: 'bg-white/60' },
            ].map((bar, index) => (
              <span
                key={index}
                className={`bento-eq-bar w-1.5 rounded-full ${bar.opacity}`}
                style={{
                  height: bar.height,
                  animationDelay: bar.delay,
                  animationDuration: bar.dur,
                }}
              />
            ))}
          </div>
        </div>
      );

    /* 4. Enterprise-KI / RAG / Lokale LLMs - Ollama */
    case 'web-local-ai':
      return (
        <div
          aria-hidden="true"
          className="relative flex flex-1 items-center justify-between gap-4 py-1"
        >
          {/* Top-right DSGVO / EU-Server badge */}
          <span className="absolute right-0 top-0 inline-flex items-center gap-1.5 rounded-full border border-cyan-200/35 bg-white/16 px-2.5 py-1 text-[10px] font-bold tracking-wide text-cyan-100 transition-colors duration-300 group-hover:border-cyan-200/60 group-hover:bg-white/22">
            <svg className="h-3 w-3 text-cyan-300" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            DSGVO / EU-Server
          </span>

          <div className="relative mt-3 flex w-full max-w-[390px] items-center justify-between gap-3">
            {/* Glass Document with Laser Scanner Line */}
            <div className="relative h-[86px] w-[108px] shrink-0 overflow-hidden rounded-xl border border-white/25 bg-white/16 p-3 shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-cyan-200/50">
              <div className="flex items-center gap-1.5">
                <span className="h-2.5 w-2.5 rounded-sm bg-cyan-300/80" />
                <span className="h-1.5 w-11 rounded-full bg-white/80" />
              </div>
              <div className="mt-2.5 space-y-1.5">
                <span className="block h-1.5 w-full rounded-full bg-white/40" />
                <span className="block h-1.5 w-4/5 rounded-full bg-white/30" />
                <span className="block h-1.5 w-11/12 rounded-full bg-white/35" />
                <span className="block h-1.5 w-3/5 rounded-full bg-white/25" />
              </div>
              {/* Luminous Laser Scanner Sweep */}
              <div
                className="bento-laser-line pointer-events-none absolute inset-x-0 top-1 h-[2px] bg-gradient-to-r from-transparent via-cyan-300 to-transparent shadow-[0_0_10px_2px_rgba(34,211,238,0.8)]"
              />
            </div>

            {/* Thin Connector Lines Document -> Knowledge Nodes */}
            <svg
              viewBox="0 0 90 76"
              className="h-[76px] w-full max-w-[90px] shrink"
              fill="none"
            >
              <path d="M 2 38 C 34 38, 42 14, 86 14" stroke="rgba(125,211,252,0.45)" strokeWidth="1.4" className="bento-dash-flow" />
              <path d="M 2 38 L 86 38" stroke="rgba(56,189,248,0.7)" strokeWidth="1.6" className="bento-dash-flow" />
              <path d="M 2 38 C 34 38, 42 62, 86 62" stroke="rgba(125,211,252,0.45)" strokeWidth="1.4" className="bento-dash-flow" />
            </svg>

            {/* Structured Glowing Knowledge Nodes */}
            <div className="flex shrink-0 flex-col gap-2">
              <div
                className="bento-rag-node flex items-center gap-1.5 rounded-lg border border-cyan-200/35 bg-white/18 px-2.5 py-1 text-[10px] font-bold text-white"
                style={{ animationDelay: '0.2s' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-300" />
                Chunks
              </div>
              <div
                className="bento-rag-node flex items-center gap-1.5 rounded-lg border border-sky-200/45 bg-white/24 px-2.5 py-1 text-[10px] font-bold text-white"
                style={{ animationDelay: '1.0s' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                Vektoren
              </div>
              <div
                className="bento-rag-node flex items-center gap-1.5 rounded-lg border border-cyan-200/35 bg-white/18 px-2.5 py-1 text-[10px] font-bold text-white"
                style={{ animationDelay: '1.8s' }}
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300" />
                Ollama RAG
              </div>
            </div>
          </div>
        </div>
      );

    /* 5. Cloud, Betrieb & Monitoring */
    case 'cloud-devops':
      return (
        <div
          aria-hidden="true"
          className="relative flex flex-1 flex-col justify-center py-1"
        >
          <div className="w-full max-w-[400px] rounded-xl border border-white/25 bg-slate-950/38 p-3 shadow-[0_12px_28px_-10px_rgba(15,23,42,0.4)] transition-all duration-300 group-hover:-translate-y-0.5 group-hover:border-white/45 group-hover:bg-slate-950/46">
            {/* Top Status Row */}
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-bold uppercase tracking-[0.08em] text-sky-100/85">
                System-Monitor · EU-West
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-300/45 bg-cyan-400/18 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-2xs transition-all duration-300 group-hover:border-cyan-200/80 group-hover:bg-cyan-400/28">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-300 opacity-80" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-300" />
                </span>
                99.9% Uptime
              </span>
            </div>

            {/* Animated SVG Performance Line Graph */}
            <div className="mt-2 h-[54px] w-full">
              <svg
                viewBox="0 0 320 56"
                preserveAspectRatio="none"
                className="h-full w-full overflow-visible"
                fill="none"
              >
                <defs>
                  <linearGradient id="cloud-area-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="rgba(56, 189, 248, 0.35)" />
                    <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
                  </linearGradient>
                </defs>

                {/* Subtle monitor grid baselines */}
                <line x1="0" y1="14" x2="320" y2="14" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
                <line x1="0" y1="32" x2="320" y2="32" stroke="rgba(255,255,255,0.1)" strokeDasharray="3 3" />
                <line x1="0" y1="50" x2="320" y2="50" stroke="rgba(255,255,255,0.14)" />

                {/* Area gradient fill */}
                <path
                  d="M 0 42 L 38 38 L 68 41 L 105 24 L 138 30 L 175 18 L 210 26 L 246 13 L 284 20 L 320 11 L 320 54 L 0 54 Z"
                  fill="url(#cloud-area-grad)"
                />

                {/* Animated left-to-right glowing pulse waveform */}
                <path
                  d="M 0 42 L 38 38 L 68 41 L 105 24 L 138 30 L 175 18 L 210 26 L 246 13 L 284 20 L 320 11"
                  stroke="#E0F2FE"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="bento-chart-line"
                />

                {/* Static trailing anchor dot */}
                <circle cx="320" cy="11" r="3" fill="#22D3EE" />
              </svg>
            </div>
          </div>
        </div>
      );
  }
}
