import { useEffect, useRef, useState } from 'react';

interface Props { name: string; role: string; photoUrl: string; resumeDataUrl: string }

export function DotHero({ name, role, resumeDataUrl }: Props) {
  const box = useRef<HTMLElement>(null);
  const cv = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const home = box.current!, c = cv.current!, x = c.getContext('2d')!;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let W = 0, H = 0, t0 = 0, raf = 0;
    let src: { u: number; v: number; l: number }[] = [];
    let pts: any[] = [];
    const img = new Image();
    const size = () => {
      const r = Math.min(devicePixelRatio, 2);
      W = home.clientWidth; H = home.clientHeight;
      c.width = W * r; c.height = H * r; x.setTransform(r, 0, 0, r, 0, 0);
      const ratio = img.width / (img.height * 0.72);
      const ih = Math.min(H * 0.8, (W * 1.05) / ratio);
      const iw = ih * ratio;
      pts = src.map((s) => ({
        tx: (W - iw) / 2 + s.u * iw, ty: (W < 700 ? H * 0.21 : H * 0.11) + s.v * ih,
        sx: Math.random() * W, sy: Math.random() * H,
        l: s.l, v: s.v, d: Math.random() * 1400 + s.v * 600, z: (iw / 150) * 0.4,
      }));
    };
    const draw = (now: number) => {
      t0 ||= now;
      const t = still ? 1e5 : now - t0 - 5000;
      x.clearRect(0, 0, W, H);
      for (const p of pts) {
        const k = Math.max(0, Math.min(1, (t - p.d) / 2200));
        if (!k) continue;
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(2 - 2 * k, 3) / 2;
        const X = p.sx + (p.tx - p.sx) * e, Y = p.sy + (p.ty - p.sy) * e;
        x.globalAlpha = Math.max(0, Math.min(1, k * 2) * p.l * (1 - Math.max(0, p.v - 0.7) * 3));
        x.fillStyle = p.l > 0.72 ? '#f6d581' : p.l > 0.4 ? '#c99a3e' : '#9c2743';
        const z = p.z * (1.1 + p.l * 1.2);
        x.fillRect(X, Y, z, z);
      }
      if (t < 4300) raf = requestAnimationFrame(draw);
    };
    let timer = 0;
    img.onload = () => {
      const o = document.createElement('canvas');
      // Head and chest only, from a photo with a transparent background
      const sh = img.height * 0.72;
      const w = (o.width = 150), h = (o.height = Math.round((150 * sh) / img.width));
      const g = o.getContext('2d')!;
      g.drawImage(img, 0, 0, img.width, sh, 0, 0, w, h);
      const d = g.getImageData(0, 0, w, h).data;
      src = [];
      for (let j = 0; j < h; j++) {
        for (let i = 0; i < w; i++) {
          const k = (j * w + i) * 4;
          if (d[k + 3] < 200) continue;
          const l = (d[k] * 0.3 + d[k + 1] * 0.6 + d[k + 2] * 0.1) / 255;
          src.push({ u: i / w, v: j / h, l: Math.min(1, 0.22 + Math.pow(l, 0.85) * 1.1) });
        }
      }
      size();
      timer = window.setTimeout(() => home.classList.add('go'), still ? 0 : 3800);
      raf = requestAnimationFrame(draw);
    };
    img.src = '/images/hero_cutout.png';
    // Redraw the finished picture only when the width changes, so scrolling never moves it
    const resize = () => {
      if (!src.length || home.clientWidth === W) return;
      size();
      t0 = -1e5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(draw);
    };
    addEventListener('resize', resize);
    return () => {
      img.onload = null; cancelAnimationFrame(raf); clearTimeout(timer);
      removeEventListener('resize', resize);
    };
  }, []);

  const resume = resumeDataUrl || '/resume.pdf';

  return (
    <section id="home" ref={box} className="dot-hero">
      <canvas ref={cv} />
      <header>
        <strong>Portfolio</strong>
      </header>
      <nav aria-label="Main">
        {[['Home', 'home'], ['About', 'about'], ['Projects', 'projects'], ['Skills', 'skills'],
          ['Education', 'experience'], ['Contact', 'contact']].map(([label, id]) => (
          <a key={label} href={`#${id}`}>{label}</a>
        ))}
      </nav>
      <div className="who"><h1><span className="first">{name}</span><span className="second">Portfolio</span><span className="last">{name}</span></h1>
        <p>{role}</p></div>
      <div className="cv">
        <a href={resume} target="_blank" rel="noreferrer">Resume</a>
      </div>
    </section>
  );
}
