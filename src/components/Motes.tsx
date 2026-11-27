import { useEffect, useRef } from 'react';
import { useStill } from '../lib/motion';

/**
 * Dust drifting in the light of the doorway, after the ember field on the
 * original portal, made quieter: a few dozen pale motes, rising slowly,
 * paused whenever the doorway is off screen.
 */
export function Motes({ count = 34 }: { count?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const still = useStill();

  useEffect(() => {
    const cv = ref.current;
    if (!cv) return;
    if (still) {
      cv.getContext('2d')?.clearRect(0, 0, cv.width, cv.height);
      return;
    }
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let w = 0;
    let h = 0;
    const resize = () => {
      w = cv.clientWidth;
      h = cv.clientHeight;
      cv.width = w * dpr;
      cv.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const motes = Array.from({ length: count }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.6 + Math.random() * 1.8,
      v: 0.006 + Math.random() * 0.014,
      sway: Math.random() * Math.PI * 2,
      a: 0.15 + Math.random() * 0.45,
    }));

    let raf = 0;
    let last = performance.now();
    let running = false;
    const frame = (t: number) => {
      const dt = Math.min(0.05, (t - last) / 1000);
      last = t;
      ctx.clearRect(0, 0, w, h);
      for (const m of motes) {
        m.y -= m.v * dt * 6;
        m.sway += dt * 0.6;
        if (m.y < -0.05) {
          m.y = 1.05;
          m.x = Math.random();
        }
        const x = (m.x + Math.sin(m.sway) * 0.012) * w;
        const y = m.y * h;
        // brighter near the floor of the doorway, where the light falls
        const glow = m.a * (0.35 + 0.65 * m.y);
        const g = ctx.createRadialGradient(x, y, 0, x, y, m.r * 3);
        g.addColorStop(0, `rgba(255,255,255,${glow})`);
        g.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, m.r * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    };

    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !running) {
        running = true;
        last = performance.now();
        raf = requestAnimationFrame(frame);
      } else if (!e.isIntersecting && running) {
        running = false;
        cancelAnimationFrame(raf);
      }
    });
    io.observe(cv);
    window.addEventListener('resize', resize);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [count, still]);

  return <canvas ref={ref} className="motes" aria-hidden="true" />;
}
