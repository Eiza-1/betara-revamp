import { useEffect, useRef, useState, useSyncExternalStore, type CSSProperties, type ReactNode } from 'react';

/**
 * Motion follows the device by default: when Windows "Animation effects" (or the
 * phone's reduce-motion setting) is off, the site goes still. Many PCs ship with it
 * off for performance rather than need, so visitors can switch motion on or off
 * themselves (header, menu and footer), and the choice is remembered.
 */
export type MotionChoice = 'on' | 'off' | null;
const KEY = 'betara.motion';
const EVENT = 'betara:motion';

export function motionChoice(): MotionChoice {
  try {
    const v = localStorage.getItem(KEY);
    return v === 'on' || v === 'off' ? v : null;
  } catch {
    return null;
  }
}

const systemReduce = () => typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Devices that would struggle with the full effects: data saver on, a genuine 2G
 * connection, or a phone with very little memory or very few cores. They start with
 * effects off (a still, fast page) and can still turn them on.
 * Not "3g": browsers estimate it from round-trip time alone (270 ms and up), which
 * ordinary Wi-Fi and 4G often cross, and good phones would lose their effects.
 */
function lowPower() {
  const n = navigator as Navigator & {
    connection?: { saveData?: boolean; effectiveType?: string };
    deviceMemory?: number;
  };
  const c = n.connection;
  if (c?.saveData) return true;
  if (c?.effectiveType && /(^|-)2g$/.test(c.effectiveType)) return true;
  if (typeof n.deviceMemory === 'number' && n.deviceMemory <= 2) return true;
  return typeof n.hardwareConcurrency === 'number' && n.hardwareConcurrency <= 2;
}

export const prefersReducedMotion = () => {
  const c = motionChoice();
  return c === 'on' ? false : c === 'off' ? true : systemReduce() || lowPower();
};

/** Puts `still` on <html> when motion is off; the stylesheet keys every animation off it. */
export function applyMotionClass() {
  document.documentElement.classList.toggle('still', prefersReducedMotion());
}

export function setMotionChoice(c: MotionChoice) {
  try {
    if (c) localStorage.setItem(KEY, c);
    else localStorage.removeItem(KEY);
  } catch {
    /* storage unavailable: the choice lasts for this visit */
  }
  applyMotionClass();
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb: () => void) {
  const mq = typeof matchMedia !== 'undefined' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
  const onSystem = () => {
    applyMotionClass();
    cb();
  };
  window.addEventListener(EVENT, cb);
  mq?.addEventListener('change', onSystem);
  return () => {
    window.removeEventListener(EVENT, cb);
    mq?.removeEventListener('change', onSystem);
  };
}

/** True while the site should stay still. Components re-run their motion when it changes. */
export function useStill() {
  return useSyncExternalStore(subscribe, prefersReducedMotion, () => false);
}

/**
 * Every portrait ships at full size and at 800px wide: phones take the small one,
 * which is a quarter of the download.
 */
export const portraitSrcSet = (src: string, fullWidth = 1536) =>
  `${src.replace(/\.webp$/, '-800.webp')} 800w, ${src} ${fullWidth}w`;
/**
 * Portraits fill up to 30rem of a desktop. On phones the 800px file is chosen even on
 * 3x screens: it stays sharp at that size and is a quarter of the download.
 */
export const PORTRAIT_SIZES = '(min-width: 64rem) 30rem, (min-width: 48rem) 60vw, 260px';

/** True when the visitor is on a data-saving or very slow connection: skip video. */
export function onLightData() {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return !!c && (c.saveData === true || /(^|-)2g$/.test(c.effectiveType ?? ''));
}

/** Safari plays the HEVC-with-alpha .mov; everyone else plays the VP9-with-alpha .webm. */
export function isSafari() {
  const ua = navigator.userAgent;
  return /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|Android|Edg\//.test(ua);
}

/**
 * Page-wide reveal: any element with [data-reveal] glides in the first time it
 * enters the viewport. Content stays visible without JS or with reduced motion,
 * because the hidden state only applies under html.motion.
 */
export function useRevealOnScroll() {
  useEffect(() => {
    // With reduced motion the same reveal still runs, as a plain fade (see site.css).
    if (!('IntersectionObserver' in window)) return;
    const root = document.documentElement;
    root.classList.add('motion');

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          e.target.classList.add('in');
          io.unobserve(e.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
    );
    const watch = (el: Element) => {
      if (!el.classList.contains('in')) io.observe(el);
    };
    document.querySelectorAll('[data-reveal]').forEach(watch);

    const mo = new MutationObserver((muts) => {
      muts.forEach((m) =>
        m.addedNodes.forEach((n) => {
          if (!(n instanceof Element)) return;
          if (n.matches('[data-reveal]')) watch(n);
          n.querySelectorAll('[data-reveal]').forEach(watch);
        }),
      );
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      io.disconnect();
      mo.disconnect();
      root.classList.remove('motion');
    };
  }, []);
}

/** Reveal delay helper: style={stagger(i)} */
export const stagger = (i: number, step = 70): CSSProperties => ({ ['--d' as string]: `${i * step}ms` });

/** Fires once when the element first comes on screen. */
export function useInView<T extends Element>(rootMargin = '0px', once = true) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) return setInView(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          if (once) io.disconnect();
        } else if (!once) setInView(false);
      },
      { rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin, once]);
  return [ref, inView] as const;
}

/**
 * Counts the leading number of a figure up from zero when it comes on screen,
 * keeping its prefix and suffix: "₦40B+", "32.5 km", "1st", "Top 3".
 */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^(\D*?)(\d+(?:\.\d+)?)(.*)$/);
  const [ref, inView] = useInView<HTMLSpanElement>('0px 0px -10% 0px');
  const [shown, setShown] = useState(m ? 0 : null);

  useEffect(() => {
    if (!m || !inView) return;
    const target = parseFloat(m[2]);
    if (prefersReducedMotion()) return setShown(target);
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setShown(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line
  }, [inView]);

  if (!m) return <span>{value}</span>;
  const decimals = m[2].includes('.') ? m[2].split('.')[1].length : 0;
  const num = shown == null ? m[2] : (shown as number).toFixed(decimals);
  return (
    <span ref={ref} aria-label={value}>
      <span aria-hidden="true">
        {m[1]}
        {num}
        {m[3]}
      </span>
    </span>
  );
}

/**
 * A transparent portrait video that only downloads when it is about to be seen,
 * plays while on screen, and cross-fades in over its still photograph.
 */
export function PortraitVideo({
  name,
  poster,
  alt,
  focus,
  videoFocus,
  className = '',
  children,
}: {
  name: string;
  poster: string;
  alt: string;
  focus?: string;
  videoFocus?: string;
  className?: string;
  children?: ReactNode;
}) {
  const wrap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [ready, setReady] = useState(false);
  const still = useStill();

  useEffect(() => {
    const el = wrap.current;
    if (still) {
      video.current?.pause();
      setReady(false);
    }
    if (!el || still || onLightData() || !('IntersectionObserver' in window)) return;
    const near = new IntersectionObserver(([e]) => e.isIntersecting && setLoad(true), { rootMargin: '300px 0px' });
    const vis = new IntersectionObserver(
      ([e]) => {
        const v = video.current;
        if (!v) return;
        if (e.isIntersecting) v.play().catch(() => undefined);
        else v.pause();
      },
      { threshold: 0.2 },
    );
    near.observe(el);
    vis.observe(el);
    return () => {
      near.disconnect();
      vis.disconnect();
    };
  }, [still]);

  const src = `/assets/video/${name}-${isSafari() ? 'iphone.mov' : 'android.webm'}`;

  return (
    <div ref={wrap} className={`pv ${ready ? 'pv--ready' : ''} ${className}`}>
      <img
        className="arch__img pv__still"
        src={poster}
        srcSet={portraitSrcSet(poster)}
        sizes={PORTRAIT_SIZES}
        alt={alt}
        style={{ objectPosition: focus }}
        loading="lazy"
        decoding="async"
      />
      {load && !still && (
        <video
          ref={video}
          className="arch__img pv__video"
          src={src}
          muted
          loop
          playsInline
          autoPlay
          preload="auto"
          aria-hidden="true"
          style={{ objectPosition: videoFocus ?? focus }}
          onCanPlay={() => setReady(true)}
        />
      )}
      {children}
    </div>
  );
}
