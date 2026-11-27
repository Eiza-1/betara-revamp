import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Share2, X } from 'lucide-react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { WORK_GALLERY_ITEMS } from '../data/workGallery';
import type { WorkCategory } from '../data/types';
import { stagger } from '../lib/motion';
import { setHashQuietly, shareLink, useHash } from '../lib/hash';


const FILTERS: { key: WorkCategory | 'all'; tKey: string }[] = [
  { key: 'all', tKey: 'workShowAll' },
  { key: 'legislation', tKey: 'workFilterLegislation' },
  { key: 'infrastructure', tKey: 'workFilterInfra' },
  { key: 'agriculture', tKey: 'workFilterAgric' },
  { key: 'enterprise', tKey: 'workFilterEnterprise' },
  { key: 'grassroots', tKey: 'workFilterGrassroots' },
];

function useColumns() {
  const get = () => (matchMedia('(min-width: 64rem)').matches ? 4 : matchMedia('(min-width: 40rem)').matches ? 3 : 2);
  const [cols, setCols] = useState(get);
  useEffect(() => {
    const on = () => setCols(get());
    window.addEventListener('resize', on);
    return () => window.removeEventListener('resize', on);
  }, []);
  return cols;
}

/**
 * Lay the niches out like a wall, not a card grid: every seventh photograph gets a
 * large recess, and the last niche widens so no row is left with an empty bay.
 */
function wallLayout(n: number, cols: number) {
  const bigSpan = cols >= 3 ? { c: 2, r: 2 } : { c: 2, r: 1 };
  const big = new Set<number>();
  for (let i = 0; i < n; i += 7) big.add(i);
  let cells = n + big.size * (bigSpan.c * bigSpan.r - 1);
  let lastSpan = 1;
  const rem = cells % cols;
  if (rem) {
    const last = n - 1;
    if (big.has(last)) big.delete(last), (cells -= bigSpan.c * bigSpan.r - 1);
    const r2 = cells % cols;
    lastSpan = r2 ? cols - r2 + 1 : 1;
  }
  return { big, bigSpan, lastSpan };
}

export function Archive() {
  const { t, pick } = useLang();
  const hash = useHash();
  const [filter, setFilter] = useState<WorkCategory | 'all'>('all');

  const items = useMemo(
    () => (filter === 'all' ? WORK_GALLERY_ITEMS : WORK_GALLERY_ITEMS.filter((p) => p.category === filter)),
    [filter],
  );
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: WORK_GALLERY_ITEMS.length };
    WORK_GALLERY_ITEMS.forEach((p) => (c[p.category] = (c[p.category] ?? 0) + 1));
    return c;
  }, []);

  const cols = useColumns();
  const wall = wallLayout(items.length, cols);

  const openId = hash.startsWith('photo/') ? hash.slice(6) : null;
  const openIndex = openId ? WORK_GALLERY_ITEMS.findIndex((p) => p.id === openId) : -1;

  return (
    <section id="archive" className="archive" aria-labelledby="archive-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="archive-title" className="display" data-reveal>
            {pick(UI.archiveTitle)}
          </h2>
          <p className="lede" data-reveal style={stagger(1)}>
            {pick(UI.archiveIntro)}
          </p>
        </div>

        <div className="filters" role="group" aria-label={pick(UI.archiveTitle)}>
          {FILTERS.filter((f) => counts[f.key]).map((f) => (
            <button
              key={f.key}
              type="button"
              className="filters__btn"
              aria-pressed={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {t(f.tKey)}
              <span className="filters__n">{counts[f.key]}</span>
            </button>
          ))}
        </div>

        <ul className="niches">
          {items.map((p, i) => (
            <li
              key={`${filter}-${p.id}`}
              data-reveal
              className={`niche ${wall.big.has(i) ? 'niche--large' : ''} ${
                i === items.length - 1 && wall.lastSpan > 1 ? 'niche--fill' : ''
              }`}
              style={{
                ...stagger(i % cols, 90),
                ...(wall.big.has(i)
                  ? { gridColumn: `span ${wall.bigSpan.c}`, gridRow: `span ${wall.bigSpan.r}` }
                  : i === items.length - 1 && wall.lastSpan > 1
                    ? { gridColumn: `span ${wall.lastSpan}` }
                    : {}),
              }}
            >
              <a
                href={`#photo/${p.id}`}
                className="niche__link"
                onClick={(e) => {
                  e.preventDefault();
                  setHashQuietly(`photo/${p.id}`);
                }}
              >
                <span className="niche__frame">
                  <img
                    src={wall.big.has(i) ? p.src : p.thumbSrc}
                    alt=""
                    loading="lazy"
                    decoding="async"
                  />
                </span>
                <span className="niche__cap">
                  <span className="niche__title">{pick(p.title)}</span>
                  <span className="niche__meta">
                    {p.lga} · {p.year}
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
      {openIndex >= 0 && <Viewer index={openIndex} />}
    </section>
  );
}

function Viewer({ index }: { index: number }) {
  const { pick } = useLang();
  const ref = useRef<HTMLDialogElement>(null);
  const startX = useRef<number | null>(null);
  const [drag, setDrag] = useState(0);
  const [dir, setDir] = useState(0);
  const [note, setNote] = useState('');
  const total = WORK_GALLERY_ITEMS.length;
  const p = WORK_GALLERY_ITEMS[index];

  const go = useCallback(
    (d: number) => {
      setDir(d);
      setHashQuietly(`photo/${WORK_GALLERY_ITEMS[(index + d + total) % total].id}`);
    },
    [index, total],
  );
  const close = useCallback(() => setHashQuietly('archive'), []);

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [go]);

  useEffect(() => setNote(''), [index]);

  return (
    <dialog
      ref={ref}
      className="viewer"
      aria-labelledby="viewer-title"
      onCancel={(e) => {
        e.preventDefault();
        close();
      }}
    >
      <div className="viewer__bar">
        <span className="viewer__count">
          {index + 1} {pick(UI.photoOf)} {total}
        </span>
        <button type="button" className="iconbtn" onClick={close}>
          <X size={24} aria-hidden="true" />
          <span className="sr">{pick(UI.close)}</span>
        </button>
      </div>

      <div
        className="viewer__stage"
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest('button')) return;
          startX.current = e.clientX;
        }}
        onPointerMove={(e) => {
          if (startX.current != null) setDrag(e.clientX - startX.current);
        }}
        onPointerUp={(e) => {
          if (startX.current == null) return;
          const dx = e.clientX - startX.current;
          startX.current = null;
          setDrag(0);
          if (Math.abs(dx) > 60) go(dx < 0 ? 1 : -1);
        }}
        onPointerCancel={() => {
          startX.current = null;
          setDrag(0);
        }}
      >
        <img
          key={p.id}
          src={p.src}
          alt={pick(p.title)}
          className={`viewer__img ${dir > 0 ? 'from-right' : dir < 0 ? 'from-left' : ''} ${drag ? 'is-dragging' : ''}`}
          style={drag ? { transform: `translateX(${drag}px)`, opacity: 1 - Math.min(0.5, Math.abs(drag) / 600) } : undefined}
          draggable={false}
        />
        <button type="button" className="iconbtn viewer__nav viewer__nav--prev" onClick={() => go(-1)}>
          <ChevronLeft size={28} aria-hidden="true" />
          <span className="sr">{pick(UI.prev)}</span>
        </button>
        <button type="button" className="iconbtn viewer__nav viewer__nav--next" onClick={() => go(1)}>
          <ChevronRight size={28} aria-hidden="true" />
          <span className="sr">{pick(UI.next)}</span>
        </button>
      </div>

      <div className="viewer__text" key={`t-${p.id}`}>
        <h3 id="viewer-title" className="viewer__title">
          {pick(p.title)}
        </h3>
        <p className="viewer__meta">
          {pick(p.location)} · {p.year}
        </p>
        <p className="viewer__cap">{pick(p.caption)}</p>
        <button
          type="button"
          className="textlink"
          onClick={async () => {
            const r = await shareLink(pick(p.title), `photo/${p.id}`);
            if (r === 'copied') setNote(pick(UI.copied));
          }}
        >
          <Share2 size={16} aria-hidden="true" /> {pick(UI.share)}
        </button>
        <span className="viewer__note" role="status">
          {note}
        </span>
      </div>
    </dialog>
  );
}
