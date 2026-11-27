import { useEffect, useRef, useState } from 'react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { ERAS } from '../data/eras';
import { Frieze } from './Relief';
import { Chamber } from './Chamber';
import { CountUp, PORTRAIT_SIZES, PortraitVideo, portraitSrcSet, stagger } from '../lib/motion';

function assemblyName(tagline: string) {
  const [first] = tagline.split('//');
  const s = first.trim().toLowerCase();
  return s.charAt(0).toUpperCase() + s.slice(1);
}

export function Corridor() {
  const { t, pick } = useLang();
  const [active, setActive] = useState(0);
  const [inCorridor, setInCorridor] = useState(false);
  const [opened, setOpened] = useState<Set<number>>(() => new Set());
  const baysRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const bays = Array.from(document.querySelectorAll<HTMLElement>('[data-era]'));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.era));
        });
      },
      { rootMargin: '-45% 0px -45% 0px' },
    );
    bays.forEach((b) => io.observe(b));

    // Each doorway opens once, the first time a third of it is on screen.
    const doors = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const n = Number((e.target as HTMLElement).dataset.era);
          setOpened((prev) => (prev.has(n) ? prev : new Set(prev).add(n)));
          doors.unobserve(e.target);
        });
      },
      { threshold: 0.3 },
    );
    bays.forEach((b) => doors.observe(b));

    const outer = new IntersectionObserver(([e]) => setInCorridor(e.isIntersecting), {
      rootMargin: '-20% 0px -20% 0px',
    });
    if (baysRef.current) outer.observe(baysRef.current);
    return () => {
      io.disconnect();
      doors.disconnect();
      outer.disconnect();
    };
  }, []);

  const era = ERAS[active];

  return (
    <section id="mandates" className="corridor wall" aria-labelledby="mandates-title">
      <Chamber />

      <div
        className={`yearmark ${inCorridor ? 'yearmark--on' : ''}`}
        aria-hidden="true"
      >
        <span className="yearmark__from">{era.start}</span>
        <span className="yearmark__rule" />
        <span className="yearmark__to">{era.end ?? pick(UI.present)}</span>
        <ol className="yearmark__ticks">
          {ERAS.map((e, i) => (
            <li key={e.id} className={i <= active ? 'is-past' : ''} />
          ))}
        </ol>
      </div>

      <div ref={baysRef}>
      {ERAS.map((e, i) => (
        <article
          key={e.id}
          id={`era-${e.id}`}
          data-era={i}
          className={`bay ${i % 2 ? 'bay--flip' : ''} ${opened.has(i) ? 'is-open' : ''} ${i === active && inCorridor ? 'is-active' : ''}`}
          aria-labelledby={`era-${e.id}-title`}
        >
          <div className="bay__niche">
            <div className={`arch arch--era ${e.wide ? 'arch--wide' : ''}`}>
              {e.video ? (
                <PortraitVideo name={e.video} poster={e.portrait} alt={e.alt} focus={e.focus} videoFocus={e.videoFocus} />
              ) : (
                <img
                  className="arch__img"
                  src={e.portrait}
                  srcSet={portraitSrcSet(e.portrait, e.wide ? 1885 : 1536)}
                  sizes={e.wide ? '(min-width: 64rem) 46rem, (min-width: 48rem) 92vw, 260px' : PORTRAIT_SIZES}
                  alt={e.alt}
                  style={{ objectPosition: e.focus }}
                  loading="lazy"
                  decoding="async"
                  width={e.wide ? 1885 : 1536}
                  height={e.wide ? 1492 : 2752}
                />
              )}
            </div>
          </div>

          <div className="bay__text">
            <p className="bay__years" data-reveal aria-label={`${e.start} to ${e.end ?? pick(UI.present)}`}>
              <span>{e.start}</span>
              <span className="bay__dash" aria-hidden="true" />
              <span>{e.end ?? pick(UI.present)}</span>
            </p>
            <h3 id={`era-${e.id}-title`} className="bay__title" data-reveal style={stagger(1)}>
              {t(`${e.key}Title`)}
            </h3>
            <p className="bay__assembly" data-reveal style={stagger(2)}>{assemblyName(t(`${e.key}Tagline`))}</p>
            <p className="bay__desc" data-reveal style={stagger(3)}>{t(`${e.key}Desc`)}</p>

            <dl className="ledger">
              {e.figures.map((f, k) => (
                <div key={f.value + f.label.en} className="ledger__row" data-reveal style={stagger(4 + k)}>
                  <dt>{pick(f.label)}</dt>
                  <dd>
                    <CountUp value={f.value} />
                  </dd>
                </div>
              ))}
            </dl>

            <blockquote className="bay__impact" data-reveal style={stagger(7)}>
              <p className="bay__quote">{t(`${e.key}Quote`)}</p>
              <p className="bay__impact-text">{t(`${e.key}Impact`)}</p>
            </blockquote>
          </div>
        </article>
      ))}
      </div>
      <Frieze />
    </section>
  );
}
