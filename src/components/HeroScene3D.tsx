import { useEffect, useRef, type MutableRefObject } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface PointerTarget {
  x: number;
  y: number;
  active: boolean;
}

interface HeroScene3DProps {
  pointerRef: MutableRefObject<PointerTarget>;
}

function detectSoftwareWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2') || canvas.getContext('webgl');
    if (!gl) return false;
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    let software = false;
    if (dbg) {
      const rendererStr = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '');
      software = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(rendererStr);
    }
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return software;
  } catch {
    return false;
  }
}

export function HeroScene3D({ pointerRef }: HeroScene3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let disposed = false;
    let rafId = 0;
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareWebGL();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    renderer.setClearColor(0x000000, 0);

    const width = Math.max(container.clientWidth, 1);
    const height = Math.max(container.clientHeight, 1);
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(35, width / height, 0.1, 100);
    camera.position.set(0, 0.1, 8.2);

    // Bright studio lighting tailored for pastel blue, cool gray & pastel purple on white
    const hemiLight = new THREE.HemisphereLight(0xf8fafc, 0xdbeafe, 1.2);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.35);
    keyLight.position.set(4.5, 6, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xbfdbfe, 0.9);
    fillLight.position.set(-5, -2.5, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight(0xddd6fe, 0.85);
    rimLight.position.set(1.5, -4, -4);
    scene.add(rimLight);

    // Composite 3D Network & Crystalline Architecture Group
    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const disposables: Array<{ dispose: () => void }> = [];

    // 1. Translucent Pastel Glass Icosahedral Core
    const glassGeo = new THREE.IcosahedronGeometry(1.12, 1);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xeff6ff,
      transmission: isSoftwareGl ? 0 : 0.88,
      ior: 1.45,
      thickness: 0.85,
      roughness: 0.08,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.06,
      envMapIntensity: 1.25,
      transparent: true,
      opacity: isSoftwareGl ? 0.38 : 1,
    });
    const glassCore = new THREE.Mesh(glassGeo, glassMat);
    rootGroup.add(glassCore);
    disposables.push(glassGeo, glassMat);

    // 2. Inner Pastel Lavender/Blue Octahedral Prism
    const innerGeo = new THREE.OctahedronGeometry(0.58, 0);
    const innerMat = new THREE.MeshPhysicalMaterial({
      color: 0xc4b5fd,
      emissive: 0x93c5fd,
      emissiveIntensity: 0.12,
      roughness: 0.18,
      metalness: 0.12,
      clearcoat: 0.9,
      clearcoatRoughness: 0.08,
    });
    const innerPrism = new THREE.Mesh(innerGeo, innerMat);
    rootGroup.add(innerPrism);
    disposables.push(innerGeo, innerMat);

    // 3. Outer Precision Wireframe Geodesic Cage (Cool Gray + Light Blue)
    const cageSource = new THREE.IcosahedronGeometry(1.76, 1);
    const cageEdges = new THREE.EdgesGeometry(cageSource, 1);
    cageSource.dispose();
    const cageMat = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.42,
    });
    const cageLines = new THREE.LineSegments(cageEdges, cageMat);
    rootGroup.add(cageLines);
    disposables.push(cageEdges, cageMat);

    // 4. Three Precision Orbital Rings (Light Blue, Cool Gray, Pastel Purple)
    const ringConfigs = [
      { radius: 2.08, tube: 0.011, color: 0x93c5fd, rot: [0.46, 0.24, 0.12] as const },
      { radius: 2.38, tube: 0.009, color: 0xddd6fe, rot: [-0.62, 0.38, -0.28] as const },
      { radius: 1.52, tube: 0.012, color: 0xcbd5e1, rot: [1.04, -0.32, 0.52] as const },
    ];
    const orbitalRings: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const torusGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 16, 128);
      const torusMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        roughness: 0.25,
        metalness: 0.18,
        transparent: true,
        opacity: 0.78,
      });
      const ring = new THREE.Mesh(torusGeo, torusMat);
      ring.rotation.set(cfg.rot[0], cfg.rot[1], cfg.rot[2]);
      rootGroup.add(ring);
      orbitalRings.push(ring);
      disposables.push(torusGeo, torusMat);
    });

    // 5. Connected 3D Node Graph (Light Blue, Slate Gray, Pastel Purple)
    const nodeCount = 28;
    const nodePositions: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < nodeCount; i++) {
      const t = (i + 0.5) / nodeCount;
      const y = 1 - 2 * t;
      const radiusAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const shellRadius = i % 2 === 0 ? 1.66 : 2.18;
      nodePositions.push(
        new THREE.Vector3(
          Math.cos(theta) * radiusAtY * shellRadius,
          y * shellRadius,
          Math.sin(theta) * radiusAtY * shellRadius
        )
      );
    }

    const networkGroup = new THREE.Group();
    rootGroup.add(networkGroup);

    const nodeGeo = new THREE.SphereGeometry(0.052, 16, 16);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.12,
    });
    const nodeInstances = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const palette = [
      new THREE.Color(0x60a5fa), // Light blue
      new THREE.Color(0xa78bfa), // Pastel purple
      new THREE.Color(0x94a3b8), // Cool gray
      new THREE.Color(0x93c5fd), // Soft sky
      new THREE.Color(0xc4b5fd), // Soft lavender
    ];
    const tempMatrix = new THREE.Matrix4();
    for (let i = 0; i < nodeCount; i++) {
      const p = nodePositions[i];
      const scale = i % 3 === 0 ? 1.25 : 0.88;
      tempMatrix.makeScale(scale, scale, scale);
      tempMatrix.setPosition(p.x, p.y, p.z);
      nodeInstances.setMatrixAt(i, tempMatrix);
      nodeInstances.setColorAt(i, palette[i % palette.length]);
    }
    nodeInstances.instanceMatrix.needsUpdate = true;
    if (nodeInstances.instanceColor) {
      nodeInstances.instanceColor.needsUpdate = true;
    }
    networkGroup.add(nodeInstances);
    disposables.push(nodeGeo, nodeMat);

    const lineCoords: number[] = [];
    for (let i = 0; i < nodeCount; i++) {
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 1.55) {
          lineCoords.push(
            nodePositions[i].x,
            nodePositions[i].y,
            nodePositions[i].z,
            nodePositions[j].x,
            nodePositions[j].y,
            nodePositions[j].z
          );
        }
      }
    }
    const edgeGeo = new THREE.BufferGeometry();
    edgeGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x94a3b8,
      transparent: true,
      opacity: 0.28,
    });
    const edgeSegments = new THREE.LineSegments(edgeGeo, edgeMat);
    networkGroup.add(edgeSegments);
    disposables.push(edgeGeo, edgeMat);

    // 6. Three Orbiting Accent Beads on Rings
    const beadGeo = new THREE.SphereGeometry(0.072, 20, 20);
    const beadColors = [0x60a5fa, 0xa78bfa, 0x0e8f8a];
    const beads: Array<{ mesh: THREE.Mesh; radius: number; speed: number; phase: number }> = [];
    ringConfigs.forEach((cfg, idx) => {
      const beadMat = new THREE.MeshStandardMaterial({
        color: beadColors[idx],
        roughness: 0.16,
        metalness: 0.18,
        emissive: beadColors[idx],
        emissiveIntensity: 0.12,
      });
      const bead = new THREE.Mesh(beadGeo, beadMat);
      orbitalRings[idx].add(bead);
      beads.push({
        mesh: bead,
        radius: cfg.radius,
        speed: 0.55 + idx * 0.22,
        phase: idx * 2.1,
      });
      disposables.push(beadMat);
    });
    disposables.push(beadGeo);

    const applyLayout = (w: number, h: number) => {
      const aspect = w / Math.max(h, 1);
      camera.aspect = aspect;
      camera.updateProjectionMatrix();

      if (w >= 1024) {
        rootGroup.position.set(1.85, 0.18, 0);
        rootGroup.scale.setScalar(1.04);
      } else if (w >= 768) {
        rootGroup.position.set(1.05, 0.25, 0);
        rootGroup.scale.setScalar(0.86);
      } else {
        rootGroup.position.set(0.35, 0.45, -0.4);
        rootGroup.scale.setScalar(0.72);
      }
    };

    applyLayout(width, height);

    const resizeObserver = new ResizeObserver((entries) => {
      if (disposed) return;
      const entry = entries[0];
      if (!entry) return;
      const nextW = Math.max(Math.round(entry.contentRect.width), 1);
      const nextH = Math.max(Math.round(entry.contentRect.height), 1);
      renderer.setSize(nextW, nextH, false);
      applyLayout(nextW, nextH);
    });
    resizeObserver.observe(container);

    let lastTime = performance.now();
    let elapsed = 0;
    let pointerOffsetX = 0;
    let pointerOffsetY = 0;
    let isInViewport = true;
    let isTabVisible = !document.hidden;
    let isRunning = false;

    const gl = renderer.getContext();
    const hasFenceSync = !!(gl && 'fenceSync' in gl);

    const stopLoop = () => {
      isRunning = false;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
    };

    const scheduleNext = (cb: () => void) => {
      if (disposed || !isInViewport || !isTabVisible) {
        isRunning = false;
        return;
      }
      if (isSoftwareGl && hasFenceSync) {
        const gl2 = gl as WebGL2RenderingContext;
        const sync = gl2.fenceSync(gl2.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl2.flush();
        const poll = () => {
          if (disposed || !isInViewport || !isTabVisible) {
            isRunning = false;
            return;
          }
          if (!sync || gl2.getSyncParameter(sync, gl2.SYNC_STATUS) === gl2.SIGNALED) {
            if (sync) gl2.deleteSync(sync);
            timeoutId = setTimeout(cb, 80);
          } else {
            timeoutId = setTimeout(poll, 16);
          }
        };
        timeoutId = setTimeout(poll, 32);
      } else if (isSoftwareGl) {
        timeoutId = setTimeout(cb, 80);
      } else {
        rafId = requestAnimationFrame(cb);
      }
    };

    const tick = () => {
      if (disposed || !isInViewport || !isTabVisible) {
        isRunning = false;
        return;
      }

      const now = performance.now();
      const dt = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;
      elapsed += dt;

      const targetX = pointerRef.current.active ? pointerRef.current.x : 0;
      const targetY = pointerRef.current.active ? pointerRef.current.y : 0;

      pointerOffsetX = THREE.MathUtils.damp(pointerOffsetX, targetX, 3.8, dt);
      pointerOffsetY = THREE.MathUtils.damp(pointerOffsetY, targetY, 3.8, dt);

      rootGroup.rotation.y = elapsed * 0.14 + pointerOffsetX * 0.44;
      rootGroup.rotation.x = Math.sin(elapsed * 0.25) * 0.08 - pointerOffsetY * 0.3;

      glassCore.rotation.y = elapsed * 0.18;
      glassCore.rotation.z = elapsed * 0.09;

      innerPrism.rotation.y = -elapsed * 0.34;
      innerPrism.rotation.x = elapsed * 0.22;

      cageLines.rotation.y = -elapsed * 0.08;
      networkGroup.rotation.y = elapsed * 0.06;
      networkGroup.rotation.z = Math.sin(elapsed * 0.2) * 0.05;

      for (let i = 0; i < beads.length; i++) {
        const b = beads[i];
        const angle = elapsed * b.speed + b.phase;
        b.mesh.position.set(
          Math.cos(angle) * b.radius,
          Math.sin(angle) * b.radius,
          0
        );
      }

      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerOffsetX * 0.35, 3.2, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.1 + pointerOffsetY * 0.25, 3.2, dt);
      camera.lookAt(0.4, 0, 0);

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        scheduleNext(tick);
      } else {
        isRunning = false;
      }
    };

    const startLoop = () => {
      if (disposed || prefersReducedMotion || !isInViewport || !isTabVisible || isRunning) return;
      isRunning = true;
      lastTime = performance.now();
      tick();
    };

    for (let i = 0; i < beads.length; i++) {
      const b = beads[i];
      b.mesh.position.set(
        Math.cos(b.phase) * b.radius,
        Math.sin(b.phase) * b.radius,
        0
      );
    }

    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        isInViewport = Boolean(entry?.isIntersecting);
        if (isInViewport && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { rootMargin: '100px 0px' }
    );
    io.observe(container);

    const onVisibilityChange = () => {
      isTabVisible = !document.hidden;
      if (isInViewport && isTabVisible) {
        startLoop();
      } else {
        stopLoop();
      }
    };
    document.addEventListener('visibilitychange', onVisibilityChange);

    if (prefersReducedMotion) {
      camera.lookAt(0.4, 0, 0);
      renderer.render(scene, camera);
    } else {
      startLoop();
    }

    return () => {
      disposed = true;
      stopLoop();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [pointerRef]);

  return (
    <div
      ref={mountRef}
      className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
      aria-hidden="true"
    />
  );
}
