import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { ThemePalette } from '../data/kineticData';

interface MorphStage3DProps {
  theme: ThemePalette;
  activeIndex: number;
  totalSections: number;
}

const _target = new THREE.Color();

function detectSoftwareGl(): boolean {
  try {
    const gl = document.createElement('canvas').getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param));
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function createDotSprite(): THREE.CanvasTexture {
  const s = 64;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const ctx = c.getContext('2d');
  if (ctx) {
    const g = ctx.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2);
    g.addColorStop(0, 'rgba(255,255,255,1)');
    g.addColorStop(0.22, 'rgba(255,255,255,0.92)');
    g.addColorStop(0.55, 'rgba(255,255,255,0.22)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Synchronized 3D Luxury Connected Constellation & Architectural Ribbon Stage.
 * Moves, tilts, and breathes in exact lockstep with the active section slide (0..4)
 * so the background and foreground typography feel physically attached as one space.
 */
export function MorphStage3D({ theme, activeIndex, totalSections }: MorphStage3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const themeRef = useRef<ThemePalette>(theme);
  const sectionRef = useRef<number>(activeIndex);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    sectionRef.current = activeIndex;
  }, [activeIndex]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSoftwareGl = detectSoftwareGl();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const initial = themeRef.current;
    scene.background = new THREE.Color(initial.threeBg);
    scene.fog = new THREE.FogExp2(initial.threeBg, 0.04);

    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 100);
    camera.position.set(0, 0, 12.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const stage = new THREE.Group();
    scene.add(stage);

    const sprite = createDotSprite();

    // ------------------------------------------------------------------
    // 1. Crisp Interactive 3D Connected Constellation Network
    // ------------------------------------------------------------------
    const nodeCount = 68;
    const basePos = new Float32Array(nodeCount * 3);
    const livePos = new Float32Array(nodeCount * 3);
    const phase = new Float32Array(nodeCount * 2);

    for (let i = 0; i < nodeCount; i++) {
      const seed = Math.sin(i * 12.9898 + 4.1) * 43758.5453;
      const frac = (n: number) => n - Math.floor(n);
      // Distribute gracefully across a wide cinematic 3D field
      const x = (frac(seed) - 0.5) * 20;
      const y = (frac(seed * 1.7) - 0.5) * 12;
      const z = (frac(seed * 2.3) - 0.5) * 8 - 1.5;
      basePos[i * 3] = x;
      basePos[i * 3 + 1] = y;
      basePos[i * 3 + 2] = z;
      livePos[i * 3] = x;
      livePos[i * 3 + 1] = y;
      livePos[i * 3 + 2] = z;
      phase[i * 2] = frac(seed * 3.1) * Math.PI * 2;
      phase[i * 2 + 1] = 0.25 + frac(seed * 4.3) * 0.45;
    }

    const nodeGeo = new THREE.BufferGeometry();
    const nodeAttr = new THREE.BufferAttribute(livePos, 3);
    nodeGeo.setAttribute('position', nodeAttr);

    const nodeMat = new THREE.PointsMaterial({
      size: 0.22,
      map: sprite,
      color: initial.threeAccent,
      transparent: true,
      opacity: 0.85,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const nodes = new THREE.Points(nodeGeo, nodeMat);
    stage.add(nodes);

    // Pre-allocate max line pairs buffer for smooth zero-GC connection updates
    const maxSegments = 220;
    const linePos = new Float32Array(maxSegments * 2 * 3);
    const lineGeo = new THREE.BufferGeometry();
    const lineAttr = new THREE.BufferAttribute(linePos, 3);
    lineGeo.setAttribute('position', lineAttr);
    lineGeo.setDrawRange(0, 0);

    const lineMat = new THREE.LineBasicMaterial({
      color: initial.threeAccent,
      transparent: true,
      opacity: 0.28,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const links = new THREE.LineSegments(lineGeo, lineMat);
    stage.add(links);

    // ------------------------------------------------------------------
    // 2. Sculptural Minimalist Luxury Wireframe Ribbon Rings (sync with sections)
    // ------------------------------------------------------------------
    const ringGroup = new THREE.Group();
    const ringMatA = new THREE.LineBasicMaterial({
      color: initial.threeAccent,
      transparent: true,
      opacity: 0.34,
    });
    const ringMatB = new THREE.LineBasicMaterial({
      color: initial.threeSecondary,
      transparent: true,
      opacity: 0.16,
    });

    const makeCircleGeo = (radius: number, segs: number) => {
      const pts: THREE.Vector3[] = [];
      for (let i = 0; i <= segs; i++) {
        const a = (i / segs) * Math.PI * 2;
        pts.push(new THREE.Vector3(Math.cos(a) * radius, Math.sin(a) * radius, 0));
      }
      return new THREE.BufferGeometry().setFromPoints(pts);
    };

    const g1 = makeCircleGeo(4.8, 128);
    const g2 = makeCircleGeo(5.6, 128);
    const g3 = makeCircleGeo(6.9, 144);
    const r1 = new THREE.Line(g1, ringMatA);
    const r2 = new THREE.Line(g2, ringMatB);
    const r3 = new THREE.Line(g3, ringMatA);
    r1.rotation.set(1.12, 0.25, 0);
    r2.rotation.set(0.88, -0.52, 0.3);
    r3.rotation.set(1.38, 0.15, -0.2);
    ringGroup.add(r1, r2, r3);
    ringGroup.position.set(2.2, 0, -3.2);
    stage.add(ringGroup);

    // ------------------------------------------------------------------
    // 3. Subtle Horizon Perspective Grid anchored gently at bottom
    // ------------------------------------------------------------------
    const hGridGeo = new THREE.BufferGeometry();
    const hgVerts: number[] = [];
    const extent = 18;
    const step = 1.8;
    for (let v = -extent; v <= extent; v += step) {
      hgVerts.push(v, -5.2, -10, v, -5.2, 6);
      hgVerts.push(-extent, -5.2, v - 2, extent, -5.2, v - 2);
    }
    hGridGeo.setAttribute('position', new THREE.Float32BufferAttribute(hgVerts, 3));
    const hGridMat = new THREE.LineBasicMaterial({
      color: initial.threeMetal,
      transparent: true,
      opacity: 0.11,
    });
    const hGrid = new THREE.LineSegments(hGridGeo, hGridMat);
    scene.add(hGrid);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let smoothSection = sectionRef.current;
    let targetPx = 0;
    let targetPy = 0;
    let smoothPx = 0;
    let smoothPy = 0;

    const onPointer = (e: PointerEvent) => {
      targetPx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      targetPy = -(e.clientY / Math.max(1, window.innerHeight)) * 2 + 1;
    };
    const onResize = () => {
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('pointermove', onPointer, { passive: true });
    window.addEventListener('resize', onResize);

    // Camera choreography targets per section (0=Home, 1=About, 2=Experience, 3=Skills, 4=Projects, 5=Contact)
    const sectionPoses = [
      { rx: 2.2, ry: 0.1, rz: -3.0, cx: 0, cy: 0.2, cz: 12.6, rotY: 0.0, rotX: 0.04 },
      { rx: -2.6, ry: 0.2, rz: -3.1, cx: -0.6, cy: 0.15, cz: 11.8, rotY: 0.42, rotX: -0.05 },
      { rx: 2.8, ry: -0.25, rz: -2.7, cx: 0.7, cy: 0.05, cz: 11.2, rotY: 0.92, rotX: 0.06 },
      { rx: -1.8, ry: 0.1, rz: -2.5, cx: 0.4, cy: 0.25, cz: 10.6, rotY: 1.4, rotX: 0.08 },
      { rx: 0.0, ry: 0.35, rz: -3.4, cx: 0, cy: 0.4, cz: 11.8, rotY: 2.0, rotX: -0.08 },
      { rx: 0.0, ry: -0.15, rz: -2.6, cx: 0, cy: -0.1, cz: 12.2, rotY: 2.6, rotX: 0.05 },
    ];

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    const tick = () => {
      if (disposed) return;
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = prefersReduced ? 0 : clock.getElapsedTime();

      smoothSection = THREE.MathUtils.damp(smoothSection, sectionRef.current, 3.2, dt);
      smoothPx = THREE.MathUtils.damp(smoothPx, targetPx, 3.4, dt);
      smoothPy = THREE.MathUtils.damp(smoothPy, targetPy, 3.4, dt);

      const pal = themeRef.current;
      _target.setHex(pal.threeBg);
      (scene.background as THREE.Color).lerp(_target, Math.min(1, dt * 4.5));
      (scene.fog as THREE.FogExp2).color.copy(scene.background as THREE.Color);

      _target.setHex(pal.threeAccent);
      nodeMat.color.lerp(_target, Math.min(1, dt * 4.5));
      lineMat.color.lerp(_target, Math.min(1, dt * 4.5));
      ringMatA.color.lerp(_target, Math.min(1, dt * 4.5));

      _target.setHex(pal.threeSecondary);
      ringMatB.color.lerp(_target, Math.min(1, dt * 4.5));

      _target.setHex(pal.threeMetal);
      hGridMat.color.lerp(_target, Math.min(1, dt * 4.5));

      // Interpolate between adjacent section poses smoothly
      const maxIdx = Math.max(0, Math.min(sectionPoses.length - 1, totalSections - 1));
      const clamped = Math.max(0, Math.min(maxIdx, smoothSection));
      const i0 = Math.floor(clamped);
      const i1 = Math.min(maxIdx, i0 + 1);
      const alpha = clamped - i0;
      const p0 = sectionPoses[i0];
      const p1 = sectionPoses[i1];

      const rx = THREE.MathUtils.lerp(p0.rx, p1.rx, alpha);
      const ry = THREE.MathUtils.lerp(p0.ry, p1.ry, alpha);
      const rz = THREE.MathUtils.lerp(p0.rz, p1.rz, alpha);
      const cx = THREE.MathUtils.lerp(p0.cx, p1.cx, alpha);
      const cy = THREE.MathUtils.lerp(p0.cy, p1.cy, alpha);
      const cz = THREE.MathUtils.lerp(p0.cz, p1.cz, alpha);
      const rotY = THREE.MathUtils.lerp(p0.rotY, p1.rotY, alpha);
      const rotX = THREE.MathUtils.lerp(p0.rotX, p1.rotX, alpha);

      // Update constellation node drift & subtle mouse gravity
      for (let i = 0; i < nodeCount; i++) {
        const bx = basePos[i * 3];
        const by = basePos[i * 3 + 1];
        const bz = basePos[i * 3 + 2];
        const ph = phase[i * 2];
        const sp = phase[i * 2 + 1];
        livePos[i * 3] = bx + Math.sin(t * sp + ph) * 0.52;
        livePos[i * 3 + 1] = by + Math.cos(t * sp * 0.8 + ph) * 0.44;
        livePos[i * 3 + 2] = bz + Math.sin(t * 0.25 + ph) * 0.38;
      }
      nodeAttr.needsUpdate = true;

      // Connect nearby constellation nodes into crisp geometric gold lines
      let seg = 0;
      const maxDistSq = 15.2;
      for (let i = 0; i < nodeCount && seg < maxSegments; i++) {
        const ix = livePos[i * 3];
        const iy = livePos[i * 3 + 1];
        const iz = livePos[i * 3 + 2];
        for (let j = i + 1; j < nodeCount && seg < maxSegments; j++) {
          const dx = ix - livePos[j * 3];
          const dy = iy - livePos[j * 3 + 1];
          const dz = iz - livePos[j * 3 + 2];
          if (dx * dx + dy * dy + dz * dz < maxDistSq) {
            const o = seg * 6;
            linePos[o] = ix;
            linePos[o + 1] = iy;
            linePos[o + 2] = iz;
            linePos[o + 3] = livePos[j * 3];
            linePos[o + 4] = livePos[j * 3 + 1];
            linePos[o + 5] = livePos[j * 3 + 2];
            seg++;
          }
        }
      }
      lineGeo.setDrawRange(0, seg * 2);
      lineAttr.needsUpdate = true;

      // Entire stage subtly glides in sync with the active section slide
      stage.rotation.y = THREE.MathUtils.damp(stage.rotation.y, rotY * 0.28 + smoothPx * 0.14, 3.0, dt);
      stage.rotation.x = THREE.MathUtils.damp(stage.rotation.x, rotX + smoothPy * 0.1, 3.0, dt);

      ringGroup.position.x = THREE.MathUtils.damp(ringGroup.position.x, rx + smoothPx * 0.4, 3.0, dt);
      ringGroup.position.y = THREE.MathUtils.damp(ringGroup.position.y, ry + smoothPy * 0.3, 3.0, dt);
      ringGroup.position.z = THREE.MathUtils.damp(ringGroup.position.z, rz, 3.0, dt);
      ringGroup.rotation.z = t * 0.045 + smoothSection * 0.48;
      r1.rotation.x = 1.12 + Math.sin(t * 0.22) * 0.12 + smoothSection * 0.25;
      r2.rotation.y = -0.52 + Math.cos(t * 0.18) * 0.14 - smoothSection * 0.22;
      r3.rotation.x = 1.38 - Math.sin(t * 0.16) * 0.1;

      hGrid.position.z = (smoothSection * 2.2) % step;

      camera.position.x = THREE.MathUtils.damp(camera.position.x, cx + smoothPx * 0.55, 2.8, dt);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, cy + smoothPy * 0.38, 2.8, dt);
      camera.position.z = THREE.MathUtils.damp(camera.position.z, cz, 2.8, dt);
      camera.lookAt(0, 0, -1.0);

      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = window.requestAnimationFrame(tick);
      }
    };

    tick();

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointer);
      window.removeEventListener('resize', onResize);

      nodeGeo.dispose();
      nodeMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      sprite.dispose();
      g1.dispose();
      g2.dispose();
      g3.dispose();
      ringMatA.dispose();
      ringMatB.dispose();
      hGridGeo.dispose();
      hGridMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [totalSections]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none"
    />
  );
}
