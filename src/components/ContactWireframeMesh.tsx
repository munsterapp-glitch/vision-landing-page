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
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      if (!wrap || !canvas) return;
      width = Math.max(wrap.clientWidth, 1);
      height = Math.max(wrap.clientHeight, 1);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    // 3D curved wireframe grid parameters (lightweight 2D projection)
    const cols = 38;
    const rows = 18;

    const projectPoint = (ix: number, iz: number, time: number) => {
      // Normalized grid coords: u in [-1, 1] across width, v in [0, 1] from far horizon to near bottom
      const u = (ix / cols) * 2 - 1;
      const v = iz / rows;

      // World space coordinates for perspective manifold
      const worldX = u * 2.55;
      const worldZ = 1.15 + (1 - v) * 3.1; // far horizon at v=0, near foreground at v=1

      // Gentle warped space-time saddle + calm travelling wave curvature
      const saddleDip = (u * u) * 0.24 - 0.14;
      const waveA = Math.sin(u * 2.6 + time * 0.35 + v * 2.2) * 0.11;
      const waveB = Math.cos(v * 3.4 - time * 0.25 + u * 1.4) * 0.065;
      const horizonBend = -Math.pow(1 - v, 1.6) * 0.22;
      const worldY = 0.72 + saddleDip + waveA + waveB + horizonBend;

      // Perspective projection
      const fov = 1.55;
      const scale = fov / worldZ;
      const screenX = width * 0.5 + worldX * scale * Math.max(width * 0.42, 340);
      const screenY = height * 0.22 + worldY * scale * Math.max(height * 0.68, 280);

      return { x: screenX, y: screenY, v, u };
    };

    let time = 0;
    let lastTs = performance.now();
    let rafId = 0;
    let isVisible = true;

    const drawGrid = (dt: number) => {
      time += dt;
      ctx.clearRect(0, 0, width, height);

      // Precompute grid vertices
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
        // Opacity within 10% - 15% range, fading gently at far edge (v->0) and near edge (v->1)
        const edgeFade = Math.sin(Math.min(1, Math.max(0, v)) * Math.PI);
        const alpha = 0.06 + edgeFade * 0.09; // peaks cleanly around 0.15

        ctx.beginPath();
        for (let c = 0; c <= cols; c++) {
          const p = grid[r][c];
          if (c === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            const prev = grid[r][c - 1];
            const midX = (prev.x + p.x) * 0.5;
            const midY = (prev.y + p.y) * 0.5;
            ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
          }
        }
        const last = grid[r][cols];
        ctx.lineTo(last.x, last.y);

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, 'rgba(2, 132, 199, 0)');
        grad.addColorStop(0.18, `rgba(2, 132, 199, ${alpha.toFixed(3)})`);
        grad.addColorStop(0.5, `rgba(2, 132, 199, ${(alpha * 1.05).toFixed(3)})`);
        grad.addColorStop(0.82, `rgba(2, 132, 199, ${alpha.toFixed(3)})`);
        grad.addColorStop(1, 'rgba(2, 132, 199, 0)');

        ctx.strokeStyle = grad;
        ctx.stroke();
      }

      // 2. Longitudinal perspective curves
      for (let c = 0; c <= cols; c++) {
        const uNorm = Math.abs((c / cols) * 2 - 1);
        const sideFade = Math.max(0, 1 - Math.pow(uNorm, 1.8));
        const alpha = sideFade * 0.135;
        if (alpha < 0.01) continue;

        ctx.beginPath();
        for (let r = 0; r <= rows; r++) {
          const p = grid[r][c];
          if (r === 0) {
            ctx.moveTo(p.x, p.y);
          } else {
            const prev = grid[r - 1][c];
            const midX = (prev.x + p.x) * 0.5;
            const midY = (prev.y + p.y) * 0.5;
            ctx.quadraticCurveTo(prev.x, prev.y, midX, midY);
          }
        }
        const bottom = grid[rows][c];
        ctx.lineTo(bottom.x, bottom.y);

        const topPt = grid[0][c];
        const vGrad = ctx.createLinearGradient(topPt.x, topPt.y, bottom.x, bottom.y);
        vGrad.addColorStop(0, 'rgba(2, 132, 199, 0)');
        vGrad.addColorStop(0.28, `rgba(2, 132, 199, ${alpha.toFixed(3)})`);
        vGrad.addColorStop(0.78, `rgba(2, 132, 199, ${(alpha * 0.92).toFixed(3)})`);
        vGrad.addColorStop(1, 'rgba(2, 132, 199, 0)');

        ctx.strokeStyle = vGrad;
        ctx.stroke();
      }
    };

    const loop = (now: number) => {
      if (!isVisible || prefersReduced) {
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
      if (!rafId && isVisible) {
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
        if (isVisible) startLoop();
        else stopLoop();
      },
      { rootMargin: '120px 0px' }
    );
    io.observe(wrap);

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
      reducedMotionQuery.removeEventListener('change', onMotionChange);
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[78%] overflow-hidden"
      style={{
        maskImage:
          'radial-gradient(ellipse 92% 84% at 50% 64%, #000 35%, rgba(0, 0, 0, 0.5) 68%, transparent 100%)',
        WebkitMaskImage:
          'radial-gradient(ellipse 92% 84% at 50% 64%, #000 35%, rgba(0, 0, 0, 0.5) 68%, transparent 100%)',
      }}
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <div
        className="absolute inset-x-0 top-0 h-24"
        style={{
          background: 'linear-gradient(to bottom, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
      <div
        className="absolute inset-x-0 bottom-0 h-16"
        style={{
          background: 'linear-gradient(to top, #F8FAFC 0%, rgba(248, 250, 252, 0) 100%)',
        }}
      />
    </div>
  );
}
