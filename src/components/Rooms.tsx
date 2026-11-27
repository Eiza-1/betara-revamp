import { useEffect, useRef, useState, type KeyboardEvent } from 'react';
import { Share2 } from 'lucide-react';
import { useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { CONSTITUENCY_LGAS } from '../data/constituencyLgas';
import type { ProjectCategory, ProjectStatus } from '../data/types';
import { setHashQuietly, shareLink, shareUrl, useHash } from '../lib/hash';
import { Lozenge } from './Relief';
import { CountUp, stagger } from '../lib/motion';

/** The photograph that stands for each LGA: its first project with a picture. */
const coverOf = (i: number) => CONSTITUENCY_LGAS[i].keyProjects.find((p) => p.photo)?.photo;
/** The doors are small: they take the 720px thumbnail of the same photograph. */
const doorOf = (i: number) => {
  const p = CONSTITUENCY_LGAS[i].keyProjects.find((k) => k.photo);
  return p?.photoThumb ?? p?.photo;
};

const CATEGORY: Record<ProjectCategory, { en: string; ha: string; bura: string }> = {
  Infrastructure: { en: 'Roads & bridges', ha: 'Hanyoyi', bura: 'Laku ka Gadoji' },
  'Water & Energy': { en: 'Water & power', ha: 'Ruwa & Wuta', bura: 'Yimi ka Wuta' },
  Education: { en: 'Schools', ha: 'Ilimi', bura: 'Mbwa Hyippa' },
  Healthcare: { en: 'Health', ha: 'Asibiti', bura: 'Mbwakuzuku' },
  Commerce: { en: 'Markets', ha: 'Kasuwa', bura: 'Kasuku' },
  'Youth & Sports': { en: 'Youth & sports', ha: 'Matasa', bura: 'Maɗankyeri ka Geli' },
  Security: { en: 'Security', ha: 'Tsaro', bura: 'Tsaro' },
  Agriculture: { en: 'Agriculture', ha: 'Noma', bura: 'Faku' },
  Empowerment: { en: 'Empowerment', ha: 'Tallafi', bura: 'Dlar Mji' },
};
const STATUS_KEY: Record<ProjectStatus, string> = {
  Completed: 'statusCompleted',
  Commissioned: 'statusCommissioned',
  Ongoing: 'statusOngoing',
};

const slug = (id: string) => id.replace(/^lga-/, '');

export function Rooms() {
  const { t, pick } = useLang();
  const hash = useHash();
  const [current, setCurrent] = useState(0);
  const [openProject, setOpenProject] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const roomRef = useRef<HTMLDivElement>(null);
  const ownHash = useRef('');
  const quiet = (h: string) => {
    ownHash.current = h;
    setHashQuietly(h);
  };

  // Deep links: #lga-biu or #lga-biu/3
  useEffect(() => {
    const m = hash.match(/^lga-([a-z]+)(?:\/(\d+))?$/);
    if (!m) return;
    const i = CONSTITUENCY_LGAS.findIndex((l) => slug(l.id) === m[1]);
    if (i < 0) return;
    setCurrent(i);
    setOpenProject(m[2] ? Number(m[2]) - 1 : null);
    // Arriving from a shared link: bring the room into view. Our own clicks never scroll.
    if (hash !== ownHash.current) {
      const target = m[2] ? `project-${m[2]}` : 'lga';
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ block: 'start' }));
    }
  }, [hash]);

  useEffect(() => setNote(''), [current, openProject]);

  const lga = CONSTITUENCY_LGAS[current];
  const s = lga.stats;

  const choose = (i: number) => {
    setCurrent(i);
    setOpenProject(null);
    quiet(`lga-${slug(CONSTITUENCY_LGAS[i].id)}`);
  };

  const onTabKey = (e: KeyboardEvent) => {
    const n = CONSTITUENCY_LGAS.length;
    let next = -1;
    if (e.key === 'ArrowRight') next = (current + 1) % n;
    if (e.key === 'ArrowLeft') next = (current - 1 + n) % n;
    if (next < 0) return;
    e.preventDefault();
    choose(next);
    document.getElementById(`door-${next}`)?.focus();
  };

  const projectHash = (i: number) => `lga-${slug(lga.id)}/${i + 1}`;

  return (
    <section id="lga" className="rooms" aria-labelledby="lga-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="lga-title" className="display" data-reveal>
            {pick(UI.roomsTitle)}
          </h2>
          <p className="lede" data-reveal style={stagger(1)}>
            {t('mapInstruction')}
          </p>
        </div>

        <div className="doors" role="tablist" aria-label={t('mapTitle')} onKeyDown={onTabKey}>
          {CONSTITUENCY_LGAS.map((l, i) => (
            <button
              key={l.id}
              id={`door-${i}`}
              role="tab"
              type="button"
              aria-selected={i === current}
              aria-controls="room"
              tabIndex={i === current ? 0 : -1}
              className="door"
              onClick={() => choose(i)}
              data-reveal
              style={stagger(i, 90)}
            >
              <span className="door__frame" aria-hidden="true">
                {doorOf(i) && <img className="door__img" src={doorOf(i)} alt="" loading="lazy" decoding="async" />}
              </span>
              <span className="door__name">{l.name}</span>
              <span className="door__count">
                {l.stats?.projectsCount} {t('projectsCountLabel')}
                {l.stats?.roadsKilometers ? ` · ${l.stats.roadsKilometers}` : ''}
              </span>
            </button>
          ))}
        </div>

        <div id="room" className="room" role="tabpanel" aria-labelledby={`door-${current}`} ref={roomRef} key={lga.id}>
          {coverOf(current) && (
            <div className="room__banner" aria-hidden="true">
              <img src={coverOf(current)} alt="" loading="lazy" decoding="async" />
            </div>
          )}
          <div className="room__intro">
            <h3 className="room__name">{lga.name}</h3>
            <p className="room__desc">{pick(lga.description)}</p>
            <a
              className="textlink"
              href={`https://wa.me/?text=${encodeURIComponent(`${lga.name}: ${shareUrl(`lga-${slug(lga.id)}`)}`)}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Share2 size={16} aria-hidden="true" /> {pick(UI.shareWhatsapp)}
            </a>
          </div>

          {s && (
            <dl className="ledger ledger--room">
              <div className="ledger__row">
                <dt>{pick(UI.stats.projects)}</dt>
                <dd><CountUp value={String(s.projectsCount)} /></dd>
              </div>
              {s.solarBoreholes != null && (
                <div className="ledger__row">
                  <dt>{pick(UI.stats.boreholes)}</dt>
                  <dd><CountUp value={String(s.solarBoreholes)} /></dd>
                </div>
              )}
              {s.schoolsRenovated != null && (
                <div className="ledger__row">
                  <dt>{pick(UI.stats.schools)}</dt>
                  <dd><CountUp value={String(s.schoolsRenovated)} /></dd>
                </div>
              )}
              {s.roadsKilometers && (
                <div className="ledger__row">
                  <dt>{pick(UI.stats.roads)}</dt>
                  <dd><CountUp value={s.roadsKilometers} /></dd>
                </div>
              )}
              {s.transformers != null && (
                <div className="ledger__row">
                  <dt>{pick(UI.stats.transformers)}</dt>
                  <dd><CountUp value={String(s.transformers)} /></dd>
                </div>
              )}
            </dl>
          )}

          <div className="room__projects">
            <h4 className="room__sub">{pick(UI.keyProjects)}</h4>
            <ul className="projects">
              {lga.keyProjects.map((p, i) => {
                const isOpen = openProject === i;
                return (
                  <li key={i} className={`project ${isOpen ? 'project--open' : ''}`} id={`project-${i + 1}`}>
                    <button
                      type="button"
                      className="project__head"
                      aria-expanded={isOpen}
                      aria-controls={`project-body-${i}`}
                      onClick={() => {
                        const next = isOpen ? null : i;
                        setOpenProject(next);
                        quiet(next == null ? `lga-${slug(lga.id)}` : projectHash(i));
                      }}
                    >
                      <span className="project__title">{pick(p.title)}</span>
                      <span className="project__meta">
                        <Lozenge />
                        {pick(CATEGORY[p.category])} · {t(STATUS_KEY[p.status])}
                        {p.year ? ` · ${p.year}` : ''}
                      </span>
                      <span className="project__toggle" aria-hidden="true" />
                    </button>
                    <div id={`project-body-${i}`} className="project__drawer" inert={!isOpen}>
                    <div className="project__body">
                      {p.photo && (
                        <img
                          className="project__photo"
                          src={p.photoThumb ?? p.photo}
                          alt=""
                          loading="lazy"
                          decoding="async"
                        />
                      )}
                      <div>
                        <p>{pick(p.description)}</p>
                        {(p.ward || p.location) && (
                          <p className="project__where">
                            {[p.location, p.ward].filter(Boolean).join(' · ')}
                          </p>
                        )}
                        {p.metrics && <p className="project__metrics">{p.metrics}</p>}
                        <button
                          type="button"
                          className="textlink"
                          onClick={async () => {
                            const r = await shareLink(pick(p.title), projectHash(i));
                            if (r === 'copied') setNote(pick(UI.copied));
                          }}
                        >
                          <Share2 size={16} aria-hidden="true" /> {pick(UI.share)}
                        </button>
                        <span className="viewer__note" role="status">
                          {isOpen ? note : ''}
                        </span>
                      </div>
                    </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
