import { useState } from 'react';
import { ExternalLink, Play } from 'lucide-react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { CLOSING, COVENANT, PILLARS } from '../data/pillars';
import { Frieze, Lozenge } from './Relief';
import { PORTRAIT_SIZES, portraitSrcSet, stagger, useInView } from '../lib/motion';

/** A YouTube film that loads nothing from YouTube until the visitor presses play. */
function Film({ id, title, className = '' }: { id: string; title: string; className?: string }) {
  const { pick } = useLang();
  const [playing, setPlaying] = useState(false);
  return (
    <div className={`film ${className}`}>
      {playing ? (
        <iframe
          className="film__frame film__frame--in"
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" className="film__poster" onClick={() => setPlaying(true)}>
          <img
            src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
            alt=""
            loading="lazy"
            decoding="async"
            width={480}
            height={360}
          />
          <span className="film__play">
            <Play size={22} aria-hidden="true" fill="currentColor" />
            <span>{pick(UI.watch)}</span>
          </span>
          <span className="sr">: {title}</span>
        </button>
      )}
    </div>
  );
}

export function Covenant() {
  const { t, pick } = useLang();
  const [qRef, qIn] = useInView<HTMLQuoteElement>('0px 0px -15% 0px');
  const words = `“${pick(COVENANT.quote)}”`.split(' ');
  return (
    <section id="covenant" className="covenant" aria-labelledby="covenant-quote">
      <div className="wrap covenant__grid">
        <figure className="covenant__fig">
          <blockquote id="covenant-quote" ref={qRef} className={`covenant__quote ${qIn ? 'is-in' : ''}`}>
            <p aria-label={`“${pick(COVENANT.quote)}”`}>
              {words.map((w, i) => (
                <span key={i}>
                  <span className="word" style={stagger(i, 110)} aria-hidden="true">
                    {w}
                  </span>{' '}
                </span>
              ))}
            </p>
          </blockquote>
          <figcaption className="covenant__by" data-reveal style={stagger(6, 110)}>
            Rt. Hon. Muktar Betara Aliyu
          </figcaption>
        </figure>
        <div className="covenant__side" data-reveal style={stagger(3, 110)}>
          <h2 className="covenant__title">{t('grassrootsTitle')}</h2>
          <p>{t('grassrootsDesc')}</p>
          <p className="muted">{pick(COVENANT.text)}</p>
          <Film id={COVENANT.youtubeId} title="Come rain, come shine, my people come first" className="film--small" />
        </div>
      </div>
    </section>
  );
}

export function Films() {
  const { pick } = useLang();
  return (
    <section id="films" className="films wall wall--deep" aria-labelledby="films-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="films-title" className="display" data-reveal>
            {pick(UI.filmsTitle)}
          </h2>
          <p className="lede" data-reveal style={stagger(1)}>
            {pick(UI.filmsIntro)}
          </p>
        </div>

        <ol className="films__list">
          {PILLARS.map((p) => (
            <li key={p.id} id={`film-${p.id}`} className="pillar">
              <div className="pillar__text" data-reveal>
                <h3 className="pillar__title">{pick(p.title)}</h3>
                <p className="pillar__place">
                  <Lozenge /> {pick(p.place)}
                </p>
                <p>{pick(p.text)}</p>
                {p.youtubeId && (
                  <a
                    className="textlink"
                    href={`https://www.youtube.com/watch?v=${p.youtubeId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {pick(UI.watchOnYoutube)} <ExternalLink size={15} aria-hidden="true" />
                  </a>
                )}
              </div>
              {p.youtubeId && (
                <div data-reveal className="reveal-film" style={stagger(1, 120)}>
                  <Film id={p.youtubeId} title={p.videoTitle ?? pick(p.title)} />
                </div>
              )}
            </li>
          ))}
        </ol>

        <div className="closing">
          <div className="closing__niche" data-reveal>
            <div className="carved">
              <div className="arch arch--closing">
                <img
                  className="arch__img"
                  src="/assets/portraits/hero.webp"
                  srcSet={portraitSrcSet('/assets/portraits/hero.webp')}
                  sizes={PORTRAIT_SIZES}
                  alt="Rt. Hon. Muktar Betara Aliyu, seated, in a sky-blue babban riga and embroidered cap"
                  loading="lazy"
                  decoding="async"
                  width={1536}
                  height={2695}
                />
              </div>
            </div>
          </div>
          <div className="closing__text">
            <h3 className="closing__title" data-reveal>
              {pick(CLOSING.title)}
            </h3>
            <p data-reveal style={stagger(1)}>
              {pick(CLOSING.text)}
            </p>
          </div>
        </div>
      </div>
      <Frieze />
    </section>
  );
}
