import { ArrowUp } from 'lucide-react';
import { useLang } from '../lib/lang';
import { BUILDER, ENQUIRIES_EMAIL } from '../data/site';
import { UI } from '../data/ui';
import { Frieze } from './Relief';
import { LanguageSwitch, MotionSwitch } from './Header';

const SOCIALS = [
  { name: 'Facebook', handle: '@honbetara1', url: 'https://www.facebook.com/honbetara1' },
  { name: 'YouTube', handle: '@honbetara1', url: 'https://www.youtube.com/@honbetara1' },
  { name: 'X', handle: '@honbetara1', url: 'https://www.twitter.com/honbetara1' },
  { name: 'Instagram', handle: '@honbetara', url: 'https://www.instagram.com/honbetara/' },
  { name: 'TikTok', handle: '@honbetara1', url: 'https://www.tiktok.com/@honbetara1' },
];

export function Close() {
  const { t, pick } = useLang();
  return (
    <footer id="contact" className="close wall" aria-labelledby="contact-title">
      <Frieze />
      <div className="wrap close__grid">
        <div className="close__main">
          <h2 id="contact-title" className="close__title">
            {pick(UI.closeTitle)}
          </h2>
          <p className="close__statement">{t('footerStatement')}</p>
        </div>

        <div className="close__side">
          <h3 className="close__sub">{pick(UI.follow)}</h3>
          <ul className="socials">
            {SOCIALS.map((s) => (
              <li key={s.name}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  <span className="socials__name">{s.name}</span>
                  <span className="socials__handle">{s.handle}</span>
                </a>
              </li>
            ))}
          </ul>
          <h3 className="close__sub">{pick(UI.language)}</h3>
          <LanguageSwitch />
          <h3 className="close__sub">{pick(UI.motion)}</h3>
          <MotionSwitch />
        </div>
      </div>

      <div className="close__base">
        <div className="wrap close__baseinner">
          <p>
            © {new Date().getFullYear()} Rt. Hon. Muktar Betara Aliyu, OON. {pick(UI.rights)}
          </p>
          <p className="close__dev">
            {pick(UI.otherEnquiries)}: <a href={`mailto:${ENQUIRIES_EMAIL}`}>{ENQUIRIES_EMAIL}</a>
          </p>
          <a className="textlink" href="#top">
            <ArrowUp size={16} aria-hidden="true" /> {pick(UI.backToTop)}
          </a>
          <p className="close__dev">
            {pick(UI.builtBy)}{' '}
            <a href={BUILDER.url} target="_blank" rel="noopener noreferrer">
              {BUILDER.name}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
