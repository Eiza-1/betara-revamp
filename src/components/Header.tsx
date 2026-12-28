import { useEffect, useRef, useState } from 'react';
import { Headphones, Menu, Sparkles, X } from 'lucide-react';
import { setMotionChoice, useStill } from '../lib/motion';
import { LANGUAGES, useLang } from '../lib/lang';
import { UI } from '../data/ui';
import { Frieze } from './Relief';

const LINKS = [
  { href: '#mandates', label: UI.navMandates },
  { href: '#lga', label: UI.navLga },
  { href: '#films', label: UI.navFilms },
  { href: '#archive', label: UI.navArchive },
  { href: '#contact', label: UI.navContact },
];

export function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, pick } = useLang();
  return (
    <div className="langs" role="group" aria-label={pick(UI.language)}>
      {LANGUAGES.map((l) => (
        <button
          key={l.code}
          type="button"
          className="langs__btn"
          aria-pressed={lang === l.code}
          lang={l.htmlLang}
          onClick={() => setLang(l.code)}
          title={l.label}
        >
          {compact ? l.short : l.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Animations on or off. Starts from the device setting (Windows "Animation effects",
 * or reduce motion on a phone); the visitor's choice overrides it and is remembered.
 */
export function MotionSwitch({ compact = false }: { compact?: boolean }) {
  const { pick } = useLang();
  const still = useStill();
  if (compact) {
    return (
      <button
        type="button"
        className={`motionbtn ${still ? '' : 'motionbtn--on'}`}
        aria-pressed={!still}
        aria-label={pick(UI.motion)}
        title={pick(still ? UI.motionTurnOn : UI.motionTurnOff)}
        onClick={() => setMotionChoice(still ? 'on' : 'off')}
      >
        <Sparkles className="motionbtn__spark" size={16} strokeWidth={1.75} aria-hidden="true" />
        <span className="motionbtn__label" aria-hidden="true">
          {pick(UI.motion)}
        </span>
        <span className="motionbtn__switch" aria-hidden="true" />
      </button>
    );
  }
  return (
    <div className="langs" role="group" aria-label={pick(UI.motion)}>
      <button type="button" className="langs__btn" aria-pressed={!still} onClick={() => setMotionChoice('on')}>
        {pick(UI.motionOn)}
      </button>
      <button type="button" className="langs__btn" aria-pressed={still} onClick={() => setMotionChoice('off')}>
        {pick(UI.motionOff)}
      </button>
    </div>
  );
}

export function Header({ onListen }: { onListen: () => void }) {
  const { pick } = useLang();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setSolid(y > 24);
      // Step aside while reading downward; come back the moment the visitor scrolls up.
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 480);
        last = y;
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    if (!open) return;
    const back = opener.current;
    closer.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      back?.focus({ preventScroll: true });
    };
  }, [open]);

  return (
    <header className={`top ${solid ? 'top--solid' : ''} ${hidden && !open ? 'top--away' : ''}`}>
      <a className="skip" href="#main">
        {pick(UI.skip)}
      </a>
      <div className="top__inner">
        <a className="mark" href="#top" aria-label="Rt. Hon. Muktar Betara Aliyu, home">
          <span className="mark__name">Betara</span>
          <span className="mark__sub">Rt. Hon. · OON</span>
        </a>

        <nav className="top__nav" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href}>
              {pick(l.label)}
            </a>
          ))}
        </nav>

        <div className="top__tools">
          <MotionSwitch compact />
          <div className="top__langs">
            <LanguageSwitch compact />
          </div>
          <button type="button" className="btn btn--ghost btn--sm" onClick={onListen}>
            <Headphones size={18} aria-hidden="true" />
            <span>{pick(UI.listen)}</span>
          </button>
          <button
            ref={opener}
            type="button"
            className="top__menu"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(true)}
          >
            <Menu size={22} aria-hidden="true" />
            <span className="sr">{pick(UI.menu)}</span>
          </button>
        </div>
      </div>
      <Frieze className="top__frieze" size={16} />

      <div id="menu" role="dialog" aria-modal="true" aria-label={pick(UI.menu)} className={`menu ${open ? 'menu--open' : ''}`} hidden={!open}>
        <div className="menu__head">
          <span className="mark__name">Betara</span>
          <button ref={closer} type="button" className="top__menu" onClick={() => setOpen(false)}>
            <X size={24} aria-hidden="true" />
            <span className="sr">{pick(UI.closeMenu)}</span>
          </button>
        </div>
        <nav className="menu__nav" aria-label="Sections">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}>
              {pick(l.label)}
            </a>
          ))}
        </nav>
        <div className="menu__foot">
          <p className="label">{pick(UI.language)}</p>
          <LanguageSwitch />
          <p className="label">{pick(UI.motion)}</p>
          <MotionSwitch />
        </div>
      </div>
    </header>
  );
}
