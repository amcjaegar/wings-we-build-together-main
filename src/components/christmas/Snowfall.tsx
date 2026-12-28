import { useEffect, useRef } from 'react';

interface Flake { x: number; y: number; r: number; vy: number; drift: number; phase: number; rot: number; vr: number; a: number; sprite: number }

/** Sprites are drawn once, then stamped: far cheaper than shadows every frame. */
function sprite(kind: 'dot' | 'glow' | 'crystal' | 'star'): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const g = c.getContext('2d')!;
  g.translate(32, 32);
  if (kind === 'dot' || kind === 'glow') {
    const grad = g.createRadialGradient(0, 0, 0, 0, 0, 32);
    grad.addColorStop(0, '#fff');
    grad.addColorStop(kind === 'dot' ? 0.55 : 0.22, 'rgba(240,248,255,.85)');
    if (kind === 'glow') grad.addColorStop(0.5, 'rgba(255,240,205,.25)');
    grad.addColorStop(1, 'rgba(235,245,255,0)');
    g.fillStyle = grad;
    g.fillRect(-32, -32, 64, 64);
    return c;
  }
  g.strokeStyle = '#f4f9ff';
  g.lineWidth = kind === 'crystal' ? 3.5 : 5;
  g.lineCap = 'round';
  for (let i = 0; i < 6; i++) {
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -27);
    if (kind === 'crystal') {
      g.moveTo(-8, -23);
      g.lineTo(0, -16);
      g.lineTo(8, -23);
    }
    g.stroke();
    g.rotate(Math.PI / 3);
  }
  return c;
}

export function Snowfall({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const sprites = (['dot', 'glow', 'crystal', 'star'] as const).map(sprite);
    const rand = (a: number, b: number) => a + Math.random() * (b - a);
    let w = 0, h = 0, raf = 0, last = performance.now();
    let flakes: Flake[] = [];

    const make = (): Flake => {
      const shaped = Math.random() < 0.18;
      const glow = !shaped && Math.random() < 0.15;
      const r = shaped ? rand(5, 9) : glow ? rand(5, 8) : rand(1.2, 3.4);
      return {
        x: rand(0, w), y: rand(0, h), r,
        vy: 14 + r * rand(3, 7), drift: rand(8, 26), phase: rand(0, 6.3),
        rot: rand(0, 6.3), vr: rand(-0.5, 0.5), a: rand(0.35, 0.9),
        sprite: shaped ? (Math.random() < 0.5 ? 2 : 3) : glow ? 1 : 0,
      };
    };

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.phase += dt * 0.7;
        f.y += f.vy * dt;
        f.x += Math.sin(f.phase) * f.drift * dt;
        f.rot += f.vr * dt;
        if (f.y > h + f.r) { f.y = -f.r; f.x = rand(0, w); }
        if (f.x < -f.r) f.x = w + f.r;
        else if (f.x > w + f.r) f.x = -f.r;
        ctx.globalAlpha = f.a;
        if (f.sprite > 1) {
          ctx.save();
          ctx.translate(f.x, f.y);
          ctx.rotate(f.rot);
          ctx.drawImage(sprites[f.sprite], -f.r, -f.r, f.r * 2, f.r * 2);
          ctx.restore();
        } else ctx.drawImage(sprites[f.sprite], f.x - f.r, f.y - f.r, f.r * 2, f.r * 2);
      }
    };

    const resize = () => {
      // touch devices: soft particles do not need a high-resolution canvas
    const dpr = window.matchMedia('(pointer: coarse)').matches ? 1 : Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      flakes = Array.from({ length: Math.round(Math.min(160, Math.max(55, (w * h) / 8500))) }, make);
      if (reduced) draw(0);
    };

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      if (!document.hidden) draw(dt);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduced) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return <canvas ref={ref} className="snowfall" aria-hidden="true" />;
}
