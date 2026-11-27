import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

export const prefersReducedMotion = () =>
  typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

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
  const allowed = useRef(true);

  useEffect(() => {
    allowed.current = !prefersReducedMotion() && !onLightData();
    const el = wrap.current;
    if (!el || !allowed.current || !('IntersectionObserver' in window)) return;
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
  }, []);

  const src = `/assets/video/${name}-${isSafari() ? 'iphone.mov' : 'android.webm'}`;

  return (
    <div ref={wrap} className={`pv ${ready ? 'pv--ready' : ''} ${className}`}>
      <img className="arch__img pv__still" src={poster} alt={alt} style={{ objectPosition: focus }} loading="lazy" decoding="async" />
      {load && (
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
