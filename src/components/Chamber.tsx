import { useEffect, useRef } from 'react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { useStill } from '../lib/motion';

const WIDE = Array.from({ length: 31 }, (_, i) => `/assets/chamber/wide/${String(i + 1).padStart(2, '0')}.webp`);
/** Phones get every second frame: the same walk at half the data. */
const LIGHT = WIDE.filter((_, i) => i % 2 === 0);

/**
 * Into the Chamber: a pinned, scroll-scrubbed walk through the House of
 * Representatives toward the Appropriations book and gavel, in black and white.
 * The visitor's scroll is the camera. It ends by opening onto the corridor of mandates.
 */
export function Chamber() {
  const { pick } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const stillMode = useStill();

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext('2d');
    if (!ctx) return;

    const still = stillMode;
    const portrait = () => window.innerWidth / window.innerHeight < 0.9;
    let set = portrait() ? LIGHT : WIDE;
    let frames: HTMLImageElement[] = [];
    let current = -1;
    let raf = 0;

    const load = () => {
      if (frames.length) return;
      const list = still ? [set[set.length - 1]] : set;
      frames = list.map((src, i) => {
        const img = new Image();
        img.decoding = 'async';
        img.src = src;
        img.onload = () => i === Math.max(0, current) && draw(current, true);
        return img;
      });
    };

    const size = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      draw(current, true);
    };

    const draw = (i: number, force = false) => {
      if (!frames.length) return;
      i = Math.max(0, Math.min(frames.length - 1, i));
      if (i === current && !force) return;
      // nearest loaded frame, so scrubbing never shows a blank
      let img: HTMLImageElement | undefined;
      for (let d = 0; d < frames.length; d++) {
        const a = frames[i - d];
        const b = frames[i + d];
        if (a?.complete && a.naturalWidth) { img = a; break; }
        if (b?.complete && b.naturalWidth) { img = b; break; }
      }
      if (!img) return;
      current = i;
      const sw = img.naturalWidth;
      const sh = img.naturalHeight;
      const scale = Math.max(cv.width / sw, cv.height / sh);
      const w = sw * scale;
      const h = sh * scale;
      ctx.drawImage(img, 0, 0, sw, sh, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    };

    const progress = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 1;
    };

    const tick = () => {
      raf = 0;
      const p = progress();
      el.style.setProperty('--p', p.toFixed(4));
      draw(still ? 0 : Math.round(p * (frames.length - 1)));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Frames download once the visitor starts down the page, not with the first screen.
    const near = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: '10% 0px' });
    near.observe(el);
    const firstScroll = () => load();
    window.addEventListener('scroll', firstScroll, { passive: true, once: true });
    const onResize = () => {
      const next = portrait() ? LIGHT : WIDE;
      if (next !== set) {
        set = next;
        frames = [];
        current = -1;
        load();
      }
      size();
      tick();
    };

    size();
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => {
      window.removeEventListener('scroll', firstScroll);
      near.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, [stillMode]);

  return (
    <div ref={wrap} className="chamber">
      <div className="chamber__stage">
        <canvas ref={canvas} className="chamber__film" aria-hidden="true" />
        <div className="chamber__veil" aria-hidden="true" />
        <div className="chamber__words wrap">
          <h2 id="mandates-title" className="display chamber__title">
            {pick(UI.corridorTitle)}
          </h2>
          <p className="lede chamber__lede">{pick(UI.corridorIntro)}</p>
        </div>
        <p className="chamber__place">{pick(UI.chamberPlace)}</p>
        <p className="chamber__cue" aria-hidden="true">
          {pick(UI.scrollCue)}
        </p>
      </div>
    </div>
  );
}
