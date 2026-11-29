import { useEffect, useRef } from 'react';

export function ContactWireframeMesh() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReduced = reducedMotionQuery.matches;

    let width = Math.max(wrap.clientWidth, 1);
    let height = Math.max(wrap.clientHeight, 1);
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      if (!wrap || !canvas) return;
      width = Math.max(wrap.clientWidth, 1);
      height = Math.max(wrap.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const cols = 40;
    const rows = 22;

    // Smooth damped spring physics state for gravitational cursor warping
    const target = { x: width * 0.5, y: height * 0.42, active: false };
    const spring = {
      x: width * 0.5,
      y: height * 0.42,
      vx: 0,
      vy: 0,
      strength: 0,
      vStrength: 0,
    };

    // Listen on the unified Contact + Footer wrapper so cursor bends mesh across both sections
    const zoneEl = wrap.parentElement;
    const onPointerMove = (e: PointerEvent) => {
      const rect = wrap.getBoundingClientRect();
      target.x = e.clientX - rect.left;
      target.y = e.clientY - rect.top;
      target.active = true;
    };

    const onPointerLeave = () => {
      target.active = false;
    };

    if (zoneEl) {
      zoneEl.addEventListener('pointermove', onPointerMove, { passive: true });
      zoneEl.addEventListener('pointerleave', onPointerLeave, { passive: true });
    }

    const projectPoint = (ix: number, iz: number, time: number) => {
      const u = (ix / cols) * 2 - 1;
      const v = iz / rows;

      const worldX = u * 2.65;
      const worldZ = 1.15 + (1 - v) * 3.15;

      // Calm ambient space-time fabric curvature
      const saddleDip = u * u * 0.22 - 0.12;
      const waveA = Math.sin(u * 2.4 + time * 0.24 + v * 2.0) * 0.085;
      const waveB = Math.cos(v * 3.1 - time * 0.18 + u * 1.3) * 0.05;
      const horizonBend = -Math.pow(1 - v, 1.55) * 0.2;
      const worldY = 0.62 + saddleDip + waveA + waveB + horizonBend;

      const fov = 1.55;
      const scale = fov / worldZ;
      let screenX = width * 0.5 + worldX * scale * Math.max(width * 0.43, 360);
      let screenY = height * 0.18 + worldY * scale * Math.max(height * 0.72, 340);

      // Interactive gravitational bending around pointer
      if (spring.strength > 0.002) {
        const dx = screenX - spring.x;
        const dy = screenY - spring.y;
        const distSq = dx * dx + dy * dy;
        const sigma = Math.min(Math.max(width * 0.14, 130), 225);
        const falloff = Math.exp(-distSq / (2 * sigma * sigma)) * spring.strength;
        const dist = Math.sqrt(distSq) || 1;

        const depthScale = 0.48 + 0.52 * v;
        screenY += falloff * 44 * depthScale;
        screenX -= (dx / dist) * falloff * 15 * (1 - falloff * 0.35);
      }

      return { x: screenX, y: screenY, v, u };
    };

    // Vertical opacity profile: peaks (12%-15%) in transition zone between Contact & Footer,
    // softly fades out to ~3%-5% toward the bottom legal links of the Footer.
    const getRowOpacity = (v: number) => {
      if (v <= 0.38) {
        const t = v / 0.38;
        return 0.145 * Math.pow(Math.sin((t * Math.PI) / 2), 1.35);
      }
      const t = (v - 0.38) / 0.62;
      return 0.145 * (1 - t) + 0.036 * t;
    };

    let time = 0;
    let lastTs = performance.now();
    let rafId = 0;
    let isVisible = true;
    let isTabVisible = !document.hidden;

    const drawGrid = (dt: number) => {
      time += dt;

      const stepDt = Math.min(dt, 0.033);
      if (stepDt > 0) {
        const posK = 120;
        const posDamp = 15;
        const ax = (target.x - spring.x) * posK - spring.vx * posDamp;
        const ay = (target.y - spring.y) * posK - spring.vy * posDamp;
        spring.vx += ax * stepDt;
        spring.vy += ay * stepDt;
        spring.x += spring.vx * stepDt;
        spring.y += spring.vy * stepDt;

        const targetStrength = target.active ? 1 : 0;
        const aStr = (targetStrength - spring.strength) * 85 - spring.vStrength * 13;
        spring.vStrength += aStr * stepDt;
        spring.strength = Math.max(0, Math.min(1.15, spring.strength + spring.vStrength * stepDt));
      }

      ctx.clearRect(0, 0, width, height);

      const grid: Array<Array<{ x: number; y: number; v: number; u: number }>> = [];
      for (let r = 0; r <= rows; r++) {
        const rowPts: Array<{ x: number; y: number; v: number; u: number }> = [];
        for (let c = 0; c <= cols; c++) {
          rowPts.push(projectPoint(c, r, time));
        }
        grid.push(rowPts);
      }

      ctx.lineWidth = 1;

      // 1. Transverse curved horizon rows
      for (let r = 0; r <= rows; r++) {
        const v = r / rows;
        const alpha = getRowOpacity(v);
        if (alpha < 0.005) continue;

        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const p = grid[r][c];
          if (c === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            const prev = grid[r][c - 1];
            ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + p.x) * 0.5, (prev.y + p.y) * 0.5);
          }
        }
        const last = grid[r][cols];
        ctx.lineTo(last.x, last.y);

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, 'rgba(2, 132, 199, 0)');
        grad.addColorStop(0.14, `rgba(2, 132, 199, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(2, 132, 199, ${Math.min(0.15, alpha * 1.03).toFixed(3)})`);
        grad.addColorStop(0.86, `rgba(2, 132, 199, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(2, 132, 199, 0)');

        ctx.strokeStyle = grad;
        ctx.stroke();
      }

      // 2. Longitudinal perspective curves fading cleanly into 3%-4.5% at footer bottom
      for (let c = 0; c <= cols; c++) {
        const uNorm = Math.abs((c / cols) * 2 - 1);
        const sideFade = Math.max(0, 1 - Math.pow(uNorm, 1.85));
        const peakAlpha = sideFade * 0.14;
        if (peakAlpha < 0.01) continue;

        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const p = grid[r][c];
          if (r === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            const prev = grid[r - 1][c];
            ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + p.x) * 0.5, (prev.y + p.y) * 0.5);
          }
        }
        const bottom = grid[rows][c];
        ctx.lineTo(bottom.x, bottom.y);

        const topPt = grid[0][c];
        const vGrad = ctx.createLinearGradient(topPt.x, topPt.y, bottom.x, bottom.y);
        vGrad.addColorStop(0, 'rgba(2, 132, 199, 0)');
        vGrad.addColorStop(0.22, `rgba(2, 132, 199, ${(peakAlpha * 0.78).toFixed(3)})`);
        vGrad.addColorStop(0.4, `rgba(2, 132, 199, ${peakAlpha.toFixed(3)})`);
        vGrad.addColorStop(0.75, `rgba(2, 132, 199, ${(peakAlpha * 0.42).toFixed(3)})`);
        vGrad.addColorStop(1, `rgba(2, 132, 199, ${(peakAlpha * 0.25).toFixed(3)})`);

        ctx.strokeStyle = vGrad;
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      if (!isVisible || !isTabVisible || prefersReduced) {
        rafId = 0;
        return;
      }
      const dt = Math.min((now - lastTs) / 1000, 0.05);
      lastTs = now;
      drawGrid(dt);
      rafId = requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (prefersReduced) {
        drawGrid(0);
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
    resizeObserver.observe(wrap);

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isVisible = Boolean(entry?.isIntersecting);
        if (isVisible && isTabVisible) startLoop();
        else stopLoop();
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(wrap);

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
        drawGrid(0);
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
      if (zoneEl) {
        zoneEl.removeEventListener('pointermove', onPointerMove);
        zoneEl.removeEventListener('pointerleave', onPointerLeave);
      }
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[68%] overflow-hidden"
      style={{
        maskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.92) 22%, #000 52%, rgba(0, 0, 0, 0.65) 86%, rgba(0, 0, 0, 0.35) 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.92) 22%, #000 52%, rgba(0, 0, 0, 0.65) 86%, rgba(0, 0, 0, 0.35) 100%)',
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <div
        className="absolute inset-x-0 top-0 h-24"
        style={{
          background: 'linear-gradient(to bottom, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
    </div>
  );
}
