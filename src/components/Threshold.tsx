import { Headphones, MapPin } from 'lucide-react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { useEffect, useRef } from 'react';
import { Frieze, Lozenge } from './Relief';
import { PORTRAIT_SIZES, portraitSrcSet, useStill } from '../lib/motion';

const YEARS = [2007, 2011, 2015, 2019, 2023];

export function Threshold({ onListen }: { onListen: () => void }) {
  const { pick } = useLang();
  const portrait = useRef<HTMLImageElement>(null);
  const still = useStill();

  // The portrait settles slightly deeper into the doorway as the visitor walks in.
  useEffect(() => {
    if (still) {
      if (portrait.current) portrait.current.style.translate = '';
      return;
    }
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        if (portrait.current) portrait.current.style.translate = `0 ${y * 0.12}px`;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, [still]);

  return (
    <section id="top" className="threshold wall" aria-labelledby="name">
      <div className="threshold__lintel">
        <h1 id="name" className="lintel">
          <span className="lintel__line lintel__gold">Rt. Hon.</span>
          <span className="lintel__line">Muktar Betara</span>
          <span className="lintel__line">
            Aliyu<span className="lintel__gold">, OON</span>
          </span>
        </h1>
      </div>

      <div className="threshold__facade">
        <div className="threshold__flank" data-reveal style={{ ['--d' as string]: '400ms' }}>
          <p className="threshold__role">{pick(UI.role)}</p>
          <p className="threshold__seat">{pick(UI.constituency)}</p>
        </div>

        <div className="doorway">
          <div className="carved">
          <div className="arch arch--hero">
            <img
              ref={portrait}
              className="arch__img"
              src="/assets/portraits/hero.webp"
              srcSet={portraitSrcSet('/assets/portraits/hero.webp')}
              sizes={PORTRAIT_SIZES}
              alt="Rt. Hon. Muktar Betara Aliyu, seated, in a sky-blue babban riga and embroidered cap"
              width={1536}
              height={2695}
              fetchPriority="high"
              decoding="async"
            />
          </div>
          </div>
          <ol className="doorway__years" aria-label={pick(UI.credMandates)}>
            {YEARS.map((y) => (
              <li key={y}>{y}</li>
            ))}
          </ol>
        </div>

        <ul className="creds" data-reveal style={{ ['--d' as string]: '500ms' }}>
          {[UI.credMandates, UI.credAppropriations, UI.credFct, UI.credOon].map((c, i) => (
            <li key={i}>
              <Lozenge />
              <span>{pick(c)}</span>
            </li>
          ))}
        </ul>
        <div className="threshold__actions" data-reveal style={{ ['--d' as string]: '650ms' }}>
          <a className="btn btn--plate" href="#lga">
            <MapPin size={20} aria-hidden="true" />
            {pick(UI.findLga)}
          </a>
          <button type="button" className="btn btn--ghost" onClick={onListen}>
            <Headphones size={20} aria-hidden="true" />
            <span className="long">{pick(UI.listenLong)}</span>
            <span className="short">{pick(UI.listen)}</span>
          </button>
        </div>
      </div>
      <Frieze />
    </section>
  );
}
