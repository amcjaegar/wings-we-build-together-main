import { useEffect, useRef } from 'react';
import { surpriseConfig } from '../config/surpriseConfig';
import './Fireworks.css';

interface Spark {
  x: number; y: number; px: number; py: number;
  vx: number; vy: number;
  life: number; max: number;
  size: number; drag: number; gravity: number;
  color: string; twinkle: boolean; crackle: boolean;
}
interface Rocket { x: number; y: number; vx: number; vy: number; color: string }

const PATTERNS = ['peony', 'ring', 'willow', 'double', 'palm', 'crackle'] as const;
type Pattern = (typeof PATTERNS)[number];

const rand = (a: number, b: number) => a + Math.random() * (b - a);

export function Fireworks({ reduced }: { reduced: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const { colors, intensity, launchEvery } = surpriseConfig.fireworks;
    let w = 0, h = 0, raf = 0, last = performance.now(), nextLaunch = 0, lastPattern: Pattern | '' = '';
    let sparks: Spark[] = [];
    let rockets: Rocket[] = [];
    const pick = () => colors[Math.floor(Math.random() * colors.length)];
    const small = () => w < 700;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, small() ? 1.5 : 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reduced) still();
    };

    const spark = (x: number, y: number, a: number, speed: number, color: string, o: Partial<Spark> = {}): Spark => ({
      x, y, px: x, py: y,
      vx: Math.cos(a) * speed, vy: Math.sin(a) * speed,
      life: 0, max: rand(1.1, 1.9),
      size: rand(1.2, 3), drag: 1.5, gravity: 55,
      color, twinkle: Math.random() < 0.3, crackle: false,
      ...o,
    });

    const explode = (x: number, y: number, color: string) => {
      let pattern: Pattern;
      do pattern = PATTERNS[Math.floor(Math.random() * PATTERNS.length)];
      while (pattern === lastPattern);
      lastPattern = pattern;

      const scale = Math.max(0.55, Math.min(1.25, Math.min(w, h) / 750));
      const speed = rand(220, 330) * scale;
      const n = Math.round((small() ? 55 : 95) * Math.min(1.5, intensity));
      const second = pick();
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        if (pattern === 'ring') sparks.push(spark(x, y, a, speed * 0.85, color, { max: 1.4 }));
        else if (pattern === 'willow')
          sparks.push(spark(x, y, a + rand(-0.1, 0.1), speed * rand(0.3, 0.8), '#ffd36b', { max: rand(2.2, 3.2), gravity: 75, drag: 1.1 }));
        else if (pattern === 'double')
          sparks.push(spark(x, y, a, speed * (i % 2 ? 1 : 0.5) * rand(0.95, 1.05), i % 2 ? color : second));
        else if (pattern === 'palm') {
          const arm = (Math.floor(i / (n / 7)) / 7) * Math.PI * 2;
          sparks.push(spark(x, y, arm + rand(-0.07, 0.07), speed * rand(0.35, 1.1), color, { size: rand(2, 3.6), max: rand(1.4, 2.1) }));
        } else
          sparks.push(spark(x, y, rand(0, Math.PI * 2), speed * Math.sqrt(Math.random()), color, { crackle: pattern === 'crackle' && i % 3 === 0 }));
      }
      // a brief flash at the heart
      sparks.push(spark(x, y, 0, 0, '#ffffff', { size: 9, max: 0.22, gravity: 0, twinkle: false }));
    };

    const launch = () => {
      const x = rand(w * 0.12, w * 0.88);
      const target = rand(h * 0.12, h * 0.48);
      const vy = -Math.sqrt(2 * 420 * (h - target));
      rockets.push({ x, y: h + 4, vx: rand(-35, 35), vy, color: pick() });
    };

    const paint = (s: Spark) => {
      const k = 1 - s.life / s.max;
      if (s.twinkle && k < 0.6 && Math.random() < 0.45) return;
      ctx.globalAlpha = Math.max(0, Math.min(1, k * 1.4));
      ctx.strokeStyle = s.color;
      ctx.lineWidth = s.size * (0.4 + k * 0.6);
      ctx.beginPath();
      ctx.moveTo(s.px, s.py);
      ctx.lineTo(s.x + 0.1, s.y);
      ctx.stroke();
    };

    /** Reduced motion: a few motionless bursts. */
    function still() {
      ctx.clearRect(0, 0, w, h);
      ctx.lineCap = 'round';
      [[0.25, 0.3], [0.72, 0.22], [0.55, 0.5]].forEach(([fx, fy], i) => {
        for (let j = 0; j < 70; j++) {
          const a = (j / 70) * Math.PI * 2;
          const r = Math.min(w, h) * rand(0.1, 0.17);
          const c = colors[(i * 2) % colors.length];
          const x = fx * w + Math.cos(a) * r, y = fy * h + Math.sin(a) * r;
          paint(spark(x, y, 0, 0, c, { px: fx * w + Math.cos(a) * r * 0.6, py: fy * h + Math.sin(a) * r * 0.6, max: 1, twinkle: false }));
        }
      });
      ctx.globalAlpha = 1;
    }

    const tick = (now: number) => {
      raf = requestAnimationFrame(tick);
      const dt = Math.min(0.04, (now - last) / 1000);
      last = now;
      if (document.hidden) return;

      // fade what is already there: this draws the glowing trails
      ctx.globalCompositeOperation = 'destination-out';
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(0,0,0,${1 - Math.pow(0.002, dt * 1.4)})`;
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';

      nextLaunch -= dt;
      if (nextLaunch <= 0 && sparks.length < (small() ? 500 : 1100)) {
        launch();
        if (Math.random() < 0.18) launch();
        nextLaunch = rand(launchEvery[0], launchEvery[1]) / Math.max(0.2, intensity);
      }

      rockets = rockets.filter((r) => {
        const px = r.x, py = r.y;
        r.vy += 420 * dt;
        r.x += r.vx * dt;
        r.y += r.vy * dt;
        ctx.globalAlpha = 0.95;
        ctx.strokeStyle = '#ffe9b0';
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(r.x, r.y);
        ctx.stroke();
        if (Math.random() < 0.6) sparks.push(spark(r.x, r.y, rand(1, 2.1), rand(10, 60), '#ffcf70', { max: 0.45, size: 1.2 }));
        if (r.vy < -30) return true;
        explode(r.x, r.y, r.color);
        return false;
      });

      const born: Spark[] = [];
      sparks = sparks.filter((s) => {
        s.life += dt;
        if (s.life >= s.max) {
          if (s.crackle)
            for (let i = 0; i < 4; i++)
              born.push(spark(s.x, s.y, rand(0, 6.3), rand(30, 90), '#fff4c8', { max: rand(0.25, 0.55), size: 1.3, twinkle: true }));
          return false;
        }
        s.px = s.x;
        s.py = s.y;
        const d = Math.max(0, 1 - s.drag * dt);
        s.vx *= d;
        s.vy = s.vy * d + s.gravity * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        paint(s);
        return true;
      });
      sparks.push(...born);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduced) raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [reduced]);

  return <canvas ref={ref} className="nys-fireworks" aria-hidden="true" />;
}
