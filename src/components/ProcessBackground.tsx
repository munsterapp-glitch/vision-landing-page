import { useEffect, useRef } from 'react';

interface FlowParticle {
  t: number;
  speed: number;
  ribbonIndex: number;
  size: number;
  trailLength: number;
  color: string;
  glow: string;
}

interface MeshNode {
  bx: number;
  by: number;
  vx: number;
  vy: number;
  phase: number;
  radius: number;
  color: string;
}

export function ProcessBackground() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;

    let width = Math.max(container.clientWidth, 1);
    let height = Math.max(container.clientHeight, 1);
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      if (!container || !canvas) return;
      width = Math.max(container.clientWidth, 1);
      height = Math.max(container.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const ribbonConfigs = [
      {
        yRatio: 0.24,
        amp1: 44,
        amp2: 20,
        freq1: 0.0022,
        freq2: 0.0048,
        speed: 0.55,
        phase: 0.0,
        width: 1.8,
        colorStops: ['rgba(2, 132, 199, 0.04)', 'rgba(2, 132, 199, 0.34)', 'rgba(6, 182, 212, 0.28)', 'rgba(2, 132, 199, 0.04)'],
      },
      {
        yRatio: 0.36,
        amp1: 56,
        amp2: 24,
        freq1: 0.0018,
        freq2: 0.0039,
        speed: 0.42,
        phase: 1.4,
        width: 2.2,
        colorStops: ['rgba(29, 78, 216, 0.04)', 'rgba(29, 78, 216, 0.28)', 'rgba(2, 132, 199, 0.36)', 'rgba(29, 78, 216, 0.04)'],
      },
      {
        yRatio: 0.5,
        amp1: 62,
        amp2: 26,
        freq1: 0.002,
        freq2: 0.0044,
        speed: 0.68,
        phase: 2.7,
        width: 2.4,
        colorStops: ['rgba(6, 182, 212, 0.05)', 'rgba(6, 182, 212, 0.38)', 'rgba(37, 99, 235, 0.32)', 'rgba(6, 182, 212, 0.05)'],
      },
      {
        yRatio: 0.64,
        amp1: 48,
        amp2: 18,
        freq1: 0.0024,
        freq2: 0.0052,
        speed: 0.5,
        phase: 3.9,
        width: 1.7,
        colorStops: ['rgba(37, 99, 235, 0.04)', 'rgba(56, 189, 248, 0.34)', 'rgba(29, 78, 216, 0.24)', 'rgba(37, 99, 235, 0.04)'],
      },
      {
        yRatio: 0.78,
        amp1: 40,
        amp2: 16,
        freq1: 0.0019,
        freq2: 0.0041,
        speed: 0.38,
        phase: 5.1,
        width: 1.5,
        colorStops: ['rgba(2, 132, 199, 0.03)', 'rgba(2, 132, 199, 0.25)', 'rgba(6, 182, 212, 0.24)', 'rgba(2, 132, 199, 0.03)'],
      },
    ];

    const particles: FlowParticle[] = Array.from({ length: 18 }, (_, i) => ({
      t: (i / 18) + Math.random() * 0.04,
      speed: 0.075 + (i % 5) * 0.018,
      ribbonIndex: i % ribbonConfigs.length,
      size: 2.6 + (i % 3) * 0.9,
      trailLength: 0.07 + (i % 4) * 0.02,
      color: i % 3 === 0 ? '#06B6D4' : i % 3 === 1 ? '#0284C7' : '#1D4ED8',
      glow: i % 3 === 0 ? 'rgba(6, 182, 212, 0.55)' : 'rgba(2, 132, 199, 0.5)',
    }));

    const nodePalette = ['rgba(2, 132, 199, 0.42)', 'rgba(29, 78, 216, 0.36)', 'rgba(6, 182, 212, 0.44)', 'rgba(56, 189, 248, 0.42)'];
    const nodes: MeshNode[] = Array.from({ length: 34 }, (_, i) => ({
      bx: (i + 0.5) / 34 + (Math.random() - 0.5) * 0.03,
      by: 0.1 + ((i * 37) % 100) / 125,
      vx: (Math.random() - 0.5) * 0.018,
      vy: (Math.random() - 0.5) * 0.024,
      phase: i * 0.65,
      radius: i % 4 === 0 ? 3.2 : 2.1,
      color: nodePalette[i % nodePalette.length],
    }));

    const pointer = { x: -9999, y: -9999, active: false, smoothX: width * 0.5, smoothY: height * 0.5 };
    const sectionEl = container.closest('section');

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    if (sectionEl) {
      sectionEl.addEventListener('pointermove', onPointerMove, { passive: true });
      sectionEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    const getRibbonY = (x: number, time: number, cfg: (typeof ribbonConfigs)[number]) => {
      const baseY = height * cfg.yRatio;
      const wave1 = Math.sin(x * cfg.freq1 + time * cfg.speed + cfg.phase) * cfg.amp1;
      const wave2 = Math.cos(x * cfg.freq2 - time * (cfg.speed * 0.72) + cfg.phase * 1.3) * cfg.amp2;
      let pointerPull = 0;
      if (pointer.active) {
        const dx = x - pointer.smoothX;
        const distSq = dx * dx;
        const influence = Math.exp(-distSq / (2 * 220 * 220));
        const dy = pointer.smoothY - baseY;
        pointerPull = dy * 0.16 * influence;
      }
      return baseY + wave1 + wave2 + pointerPull;
    };

    let time = 0;
    let lastTs = performance.now();
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const drawFrame = (dt: number) => {
      time += dt;

      if (pointer.active) {
        pointer.smoothX += (pointer.x - pointer.smoothX) * Math.min(1, dt * 8);
        pointer.smoothY += (pointer.y - pointer.smoothY) * Math.min(1, dt * 8);
      } else {
        pointer.smoothX += (width * 0.5 - pointer.smoothX) * Math.min(1, dt * 2);
        pointer.smoothY += (height * 0.5 - pointer.smoothY) * Math.min(1, dt * 2);
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Soft atmospheric gradient sweep ribbons (filled subtle translucent bands)
      for (let i = 0; i < ribbonConfigs.length; i++) {
        const cfg = ribbonConfigs[i];
        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, cfg.colorStops[0]);
        grad.addColorStop(0.32, cfg.colorStops[1]);
        grad.addColorStop(0.68, cfg.colorStops[2]);
        grad.addColorStop(1, cfg.colorStops[3]);

        // Soft glowing ribbon aura below line
        ctx.save();
        ctx.beginPath();
        const step = Math.max(18, Math.floor(width / 48));
        ctx.moveTo(0, getRibbonY(0, time, cfg));
        for (let x = step; x <= width + step; x += step) {
          ctx.lineTo(x, getRibbonY(x, time, cfg));
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = cfg.width;
        ctx.stroke();

        // Subtle soft fill curtain under center ribbons
        if (i === 1 || i === 2) {
          ctx.lineTo(width + step, height);
          ctx.lineTo(0, height);
          ctx.closePath();
          const fillGrad = ctx.createLinearGradient(0, height * cfg.yRatio - 80, 0, height);
          fillGrad.addColorStop(0, i === 2 ? 'rgba(6, 182, 212, 0.045)' : 'rgba(2, 132, 199, 0.04)');
          fillGrad.addColorStop(1, 'rgba(248, 250, 252, 0)');
          ctx.fillStyle = fillGrad;
          ctx.fill();
        }
        ctx.restore();
      }

      // 2. Kinetic Constellation Nodes + Connecting Mesh Edges
      const computedNodes: Array<{ x: number; y: number; r: number; color: string }> = [];
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        const nx =
          ((n.bx + Math.sin(time * 0.28 + n.phase) * 0.022 + time * n.vx * 0.25) % 1 + 1) % 1;
        const ny =
          0.08 +
          (((n.by - 0.08 + Math.cos(time * 0.34 + n.phase) * 0.035) % 0.84 + 0.84) % 0.84);
        let px = nx * width;
        let py = ny * height;

        if (pointer.active) {
          const dx = px - pointer.smoothX;
          const dy = py - pointer.smoothY;
          const dist = Math.hypot(dx, dy);
          if (dist < 190 && dist > 1) {
            const push = (1 - dist / 190) * 20;
            px += (dx / dist) * push;
            py += (dy / dist) * push;
          }
        }
        computedNodes.push({ x: px, y: py, r: n.radius, color: n.color });
      }

      const maxEdgeDist = Math.min(210, Math.max(135, width * 0.16));
      ctx.lineWidth = 1;
      for (let i = 0; i < computedNodes.length; i++) {
        const a = computedNodes[i];
        for (let j = i + 1; j < computedNodes.length; j++) {
          const b = computedNodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < maxEdgeDist) {
            const alpha = (1 - dist / maxEdgeDist) * 0.22;
            ctx.strokeStyle = `rgba(2, 132, 199, ${alpha.toFixed(3)})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      for (let i = 0; i < computedNodes.length; i++) {
        const node = computedNodes[i];
        ctx.beginPath();
        ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
        ctx.fillStyle = node.color;
        ctx.fill();

        if (i % 4 === 0) {
          const pulseR = node.r + 3.5 + Math.sin(time * 2.2 + i) * 1.5;
          ctx.beginPath();
          ctx.arc(node.x, node.y, pulseR, 0, Math.PI * 2);
          ctx.strokeStyle = 'rgba(6, 182, 212, 0.22)';
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // 3. Travelling Energy Packets (Comet Trails) Along Ribbon Splines
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.t = (p.t + dt * p.speed) % 1.12;
        const cfg = ribbonConfigs[p.ribbonIndex];
        const headX = (p.t - 0.06) * width;
        const tailX = (p.t - 0.06 - p.trailLength) * width;
        const headY = getRibbonY(headX, time, cfg);

        // Draw luminous comet tail
        const segments = 10;
        ctx.save();
        ctx.beginPath();
        for (let s = 0; s <= segments; s++) {
          const sx = tailX + ((headX - tailX) * s) / segments;
          const sy = getRibbonY(sx, time, cfg);
          if (s === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        const trailGrad = ctx.createLinearGradient(tailX, headY, headX, headY);
        trailGrad.addColorStop(0, 'rgba(6, 182, 212, 0)');
        trailGrad.addColorStop(0.65, p.glow);
        trailGrad.addColorStop(1, p.color);
        ctx.strokeStyle = trailGrad;
        ctx.lineWidth = p.size * 0.9;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Glowing packet head
        const halo = ctx.createRadialGradient(headX, headY, 0, headX, headY, p.size * 4.2);
        halo.addColorStop(0, p.color);
        halo.addColorStop(0.4, p.glow);
        halo.addColorStop(1, 'rgba(2, 132, 199, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(headX, headY, p.size * 4.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(headX, headY, p.size * 0.65, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    const loop = (now: number) => {
      if (!isVisible || !isTabVisible || prefersReduced) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      drawFrame(dt);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawFrame(0);
        return;
      }
      if (!rafId && isVisible && isTabVisible) {
        lastTs = performance.now();
        rafId = requestAnimationFrame(loop);
      }
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const resizeObserver = new ResizeObserver(() => resize());
    resizeObserver.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && isTabVisible) startLoop();
        else stopLoop();
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isVisible && isTabVisible) startLoop();
      else stopLoop();
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    const onMotionChange = (e: MediaQueryListEvent) => {
      prefersReduced = e.matches;
      if (prefersReduced) {
        stopLoop();
        drawFrame(0);
      } else {
        startLoop();
      }
    };
    reducedMotionQuery.addEventListener('change', onMotionChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      reducedMotionQuery.removeEventListener('change', onMotionChange);
      if (sectionEl) {
        sectionEl.removeEventListener('pointermove', onPointerMove);
        sectionEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Subtle Architectural Precision Grid */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(2, 132, 199, 0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(2, 132, 199, 0.055) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, #000 55%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, #000 55%, transparent 100%)',
        }}
      />

      {/* Ambient Kinetic Aurora Mesh in Brand Blue / Cyan / Cobalt (soft radial falloffs without expensive CSS blur filters) */}
      <div
        className="process-aurora-a absolute -left-32 -top-24 h-[460px] w-[540px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(2, 132, 199, 0.14), rgba(6, 182, 212, 0.07) 48%, transparent 72%)',
        }}
      />
      <div
        className="process-aurora-b absolute -bottom-32 -right-24 h-[480px] w-[580px] rounded-full"
        style={{
          background:
            'radial-gradient(circle at 55% 55%, rgba(29, 78, 216, 0.12), rgba(56, 189, 248, 0.07) 48%, transparent 72%)',
        }}
      />
      <div
        className="process-aurora-c absolute left-1/3 top-1/4 h-[340px] w-[420px] rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(6, 182, 212, 0.1), rgba(129, 140, 248, 0.04) 52%, transparent 74%)',
        }}
      />

      {/* High-FPS Kinetic Ribbon Wave & Constellation Packet Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* Horizontal Light Pulse Sweep */}
      <div
        className="process-sweep-beam absolute inset-y-0 left-0 w-[38%] opacity-60"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(56, 189, 248, 0.07) 45%, rgba(2, 132, 199, 0.09) 50%, rgba(56, 189, 248, 0.05) 55%, transparent 100%)',
        }}
      />

      {/* Top & Bottom Edge Fade for Seamless Section Transitions */}
      <div
        className="absolute inset-x-0 top-0 h-20"
        style={{
          background: 'linear-gradient(to bottom, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-20"
        style={{
          background: 'linear-gradient(to top, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
    </div>
  );
}
