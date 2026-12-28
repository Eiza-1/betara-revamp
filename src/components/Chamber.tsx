import { useEffect, useRef } from 'react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { useStill } from '../lib/motion';

const frameSet = (kind: 'wide' | 'tall') =>
  Array.from({ length: 31 }, (_, i) => `/assets/chamber/${kind}/${String(i + 1).padStart(2, '0')}.webp`);
/** Landscape screens: the full 1920px frames. */
const WIDE = frameSet('wide');
/**
 * Upright phones only ever see the centre of the frame, so they get that slice,
 * cropped and sized for a phone: all 31 frames are under 300 KB.
 */
const TALL = frameSet('tall');

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));
/** 0 → 1 as p moves from `from` across a window of 1/rate. */
const rise = (p: number, from: number, rate: number) => clamp((p - from) * rate);

/**
 * Into the Chamber: a pinned, scroll-scrubbed walk through the House of
 * Representatives toward the Appropriations book and gavel, in black and white.
 * The visitor's scroll is the camera. It ends by handing straight over to the
 * corridor of mandates.
 *
 * Built to stay smooth on phones: frames are decoded before they are drawn,
 * neighbouring frames are cross-faded so the walk glides instead of stepping, and
 * each scroll only moves the five elements that change (no page-wide restyle).
 */
export function Chamber() {
  const { pick } = useLang();
  const wrap = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const lede = useRef<HTMLParagraphElement>(null);
  const place = useRef<HTMLParagraphElement>(null);
  const cue = useRef<HTMLParagraphElement>(null);
  const still = useStill();

  useEffect(() => {
    const el = wrap.current;
    const cv = canvas.current;
    if (!el || !cv) return;
    const ctx = cv.getContext('2d', { alpha: false });
    if (!ctx) return;

    const upright = () => window.innerWidth / window.innerHeight < 0.9;
    let set = upright() ? TALL : WIDE;
    let frames: HTMLImageElement[] = [];
    let ready: boolean[] = [];
    let raf = 0;
    let lastDrawn = '';

    const load = () => {
      if (frames.length) return;
      const list = still ? [set[Math.round(set.length * 0.6)]] : set;
      // each load keeps its own lists, so a late decode from a previous set (after a
      // rotation) can never mark a frame of the new set as ready
      const mine = list.map(() => false);
      ready = mine;
      frames = list.map((src, i) => {
        const img = new Image();
        img.src = src;
        // decode off the scroll path, so drawing a frame never stalls a swipe
        img
          .decode()
          .then(() => {
            mine[i] = true;
            if (ready === mine) {
              lastDrawn = '';
              tick();
            }
          })
          .catch(() => undefined);
        return img;
      });
    };

    const size = () => {
      // phones: 1.5x is as sharp as the source frames allow, at half the pixels of 3x
      const dpr = Math.min(window.devicePixelRatio || 1, upright() ? 1.5 : 2);
      const w = Math.round(cv.clientWidth * dpr);
      const h = Math.round(cv.clientHeight * dpr);
      // a phone's address bar fires resize on every swipe; reallocating then would stutter
      if (cv.width === w && cv.height === h) return;
      cv.width = w;
      cv.height = h;
      lastDrawn = '';
    };

    const nearestReady = (i: number) => {
      for (let d = 0; d < frames.length; d++) {
        if (ready[i - d]) return i - d;
        if (ready[i + d]) return i + d;
      }
      return -1;
    };

    const paint = (img: HTMLImageElement, alpha: number) => {
      const sw = img.naturalWidth;
      const sh = img.naturalHeight;
      const scale = Math.max(cv.width / sw, cv.height / sh);
      const w = sw * scale;
      const h = sh * scale;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (cv.width - w) / 2, (cv.height - h) / 2, w, h);
    };

    /** Draw the walk at position f (fractional frame index), blending the two nearest frames. */
    const draw = (f: number) => {
      if (!frames.length) return;
      const a = Math.floor(f);
      const t = f - a;
      const ia = nearestReady(a);
      if (ia < 0) return;
      const ib = t > 0.02 && ready[a + 1] ? a + 1 : -1;
      const key = `${ia}:${ib}:${ib < 0 ? 0 : Math.round(t * 24)}`;
      if (key === lastDrawn) return; // nothing new to show
      lastDrawn = key;
      paint(frames[ia], 1);
      if (ib >= 0) paint(frames[ib], Math.round(t * 24) / 24);
      ctx.globalAlpha = 1;
    };

    const progress = () => {
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      return span > 0 ? clamp(-r.top / span) : 1;
    };

    const tick = () => {
      raf = 0;
      const p = still ? 0.6 : progress();
      draw(still ? 0 : p * (frames.length - 1));
      // the camera eases in; the words arrive, then leave before the corridor
      const out = clamp((0.9 - p) * 10);
      const inT = rise(p, 0.22, 5);
      const inL = rise(p, 0.42, 5);
      cv.style.transform = `scale(${(1.08 - p * 0.08).toFixed(4)})`;
      if (title.current) {
        title.current.style.opacity = String(Math.min(inT, out));
        title.current.style.transform = `translateY(${((1 - inT) * 2.5).toFixed(3)}rem)`;
      }
      if (lede.current) {
        lede.current.style.opacity = String(Math.min(inL, out));
        lede.current.style.transform = `translateY(${((1 - inL) * 1.5).toFixed(3)}rem)`;
      }
      if (place.current) place.current.style.opacity = String(clamp(1 - p * 3));
      if (cue.current) cue.current.style.opacity = String(clamp(1 - p * 6));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };

    // Frames download once the visitor starts down the page, not with the first screen.
    const near = new IntersectionObserver(([e]) => e.isIntersecting && load(), { rootMargin: '10% 0px' });
    near.observe(el);
    const firstScroll = () => load();
    window.addEventListener('scroll', firstScroll, { passive: true, once: true });
    if (still) load();

    const onResize = () => {
      const next = upright() ? TALL : WIDE;
      if (next !== set) {
        const started = frames.length > 0;
        set = next;
        frames = [];
        if (started) load();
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
  }, [still]);

  return (
    <div ref={wrap} className="chamber">
      <div className="chamber__stage">
        <canvas ref={canvas} className="chamber__film" aria-hidden="true" />
        <div className="chamber__veil" aria-hidden="true" />
        <div className="chamber__words wrap">
          <h2 ref={title} id="mandates-title" className="display chamber__title">
            {pick(UI.corridorTitle)}
          </h2>
          <p ref={lede} className="lede chamber__lede">
            {pick(UI.corridorIntro)}
          </p>
        </div>
        <p ref={place} className="chamber__place">
          {pick(UI.chamberPlace)}
        </p>
        <p ref={cue} className="chamber__cue" aria-hidden="true">
          {pick(UI.scrollCue)}
        </p>
      </div>
    </div>
  );
}
