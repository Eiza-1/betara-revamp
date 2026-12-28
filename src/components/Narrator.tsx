import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Maximize2, Minimize2, Pause, Play, SkipBack, SkipForward, X } from 'lucide-react';
import { useLang } from '../lib/lang';
import { useStill } from '../lib/motion';
import { UI } from '../data/ui';
import {
  EN_VOICES,
  WALKTHROUGH_CHAPTERS,
  captionLines,
  type EnVoice,
  type WalkthroughAudioLang,
  type WalkthroughChapter,
} from '../data/walkthroughChapters';

const TARGETS: Record<string, string> = {
  hero: 'top',
  grassroots: 'covenant',
  carousel: 'films',
  'field-archive': 'archive',
  'lga-explorer-section': 'lga',
  contact: 'contact',
};
const targetFor = (id: string) => TARGETS[id] ?? id.replace('timeline-era-section-', 'era-');
const TOTAL = WALKTHROUGH_CHAPTERS.length;

/**
 * Narration is fetched as plain text and played from a blob URL. Download managers
 * (IDM and similar) hook the browser and seize anything served as audio, popping a
 * download box while the guide falls silent. Each chapter is fetched once.
 */
const cache = new Map<string, Promise<string | null>>();
function loadClip(src: string) {
  let hit = cache.get(src);
  if (!hit) {
    hit = fetch(src)
      .then(async (r) => {
        const type = r.headers.get('content-type') ?? '';
        // a missing file comes back as the site's index.html on most hosts
        if (!r.ok || type.includes('html')) return null;
        const bytes = await r.arrayBuffer();
        return bytes.byteLength ? URL.createObjectURL(new Blob([bytes], { type: 'audio/mpeg' })) : null;
      })
      .catch(() => null)
      .then((url) => {
        // a failed download is forgotten, so pressing play again really tries again
        if (!url) cache.delete(src);
        return url;
      });
    cache.set(src, hit);
  }
  return hit;
}

function glideTo(el: HTMLElement, instant: boolean) {
  const lenis = (window as unknown as { __lenis?: { scrollTo: (t: HTMLElement, o: object) => void } }).__lenis;
  if (lenis && !instant) lenis.scrollTo(el, { offset: -72, duration: 1.6 });
  else el.scrollIntoView({ behavior: instant ? 'auto' : 'smooth', block: 'start' });
}

const fmt = (s: number) => {
  if (!isFinite(s)) return '0:00';
  const m = Math.floor(s / 60);
  return `${m}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
};

const readVoice = (): EnVoice => {
  try {
    const saved = localStorage.getItem('betara.narrator');
    if (EN_VOICES.some((v) => v.id === saved)) return saved as EnVoice;
  } catch {
    /* storage unavailable */
  }
  return 'heart';
};

/**
 * The narrator's voice, drawn as five carved bars that move with the actual sound.
 * Audio is routed through an analyser only after a tap (browsers require it); if the
 * Web Audio graph cannot be built, playback carries on untouched and the bars rest.
 */
function useVoiceMeter(audio: React.RefObject<HTMLAudioElement | null>, playing: boolean, still: boolean) {
  const bars = useRef<HTMLSpanElement[]>([]);
  const graph = useRef<{ ctx: AudioContext; analyser: AnalyserNode } | null>(null);
  const failed = useRef(false);

  const wake = useCallback(() => {
    const a = audio.current;
    if (!a || failed.current) return;
    try {
      if (!graph.current) {
        const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new Ctx();
        const analyser = ctx.createAnalyser();
        analyser.fftSize = 256;
        analyser.smoothingTimeConstant = 0.72;
        ctx.createMediaElementSource(a).connect(analyser);
        analyser.connect(ctx.destination);
        graph.current = { ctx, analyser };
      }
      if (graph.current.ctx.state !== 'running') void graph.current.ctx.resume();
    } catch {
      failed.current = true;
    }
  }, [audio]);

  useEffect(() => {
    const g = graph.current;
    if (!playing || !g || still) {
      bars.current.forEach((b) => b && (b.style.transform = ''));
      return;
    }
    const data = new Uint8Array(g.analyser.frequencyBinCount);
    // speech lives in the lower bins: give each bar its own band of the voice
    const bands = [
      [1, 3],
      [3, 6],
      [6, 10],
      [10, 16],
      [16, 26],
    ];
    let raf = 0;
    const tick = () => {
      g.analyser.getByteFrequencyData(data);
      bands.forEach(([from, to], i) => {
        let sum = 0;
        for (let k = from; k < to; k++) sum += data[k];
        const level = Math.min(1, sum / (to - from) / 225);
        const bar = bars.current[i];
        if (bar) bar.style.transform = `scaleY(${0.18 + level * 0.82})`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, still]);

  return { bars, wake };
}

function Meter({ bars, playing }: { bars: React.RefObject<HTMLSpanElement[]>; playing: boolean }) {
  return (
    <span className={`meter ${playing ? 'meter--live' : ''}`} aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          ref={(el) => {
            if (el) bars.current[i] = el;
          }}
        />
      ))}
    </span>
  );
}

export function Narrator({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { lang, pick } = useLang();
  const [voice, setVoice] = useState<WalkthroughAudioLang>(lang === 'en' ? 'en' : 'ha');
  const [enVoice, setEnVoiceState] = useState<EnVoice>(readVoice);
  const setEnVoice = (v: EnVoice) => {
    setEnVoiceState(v);
    try {
      localStorage.setItem('betara.narrator', v);
    } catch {
      /* storage unavailable */
    }
  };
  const srcOf = (c: WalkthroughChapter, l: WalkthroughAudioLang) => (l === 'ha' ? c.audioSrc.ha : c.audioSrc.en[enVoice]);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [follow, setFollow] = useState(true);
  const [mini, setMini] = useState(false);
  const [error, setError] = useState(false);
  const audio = useRef<HTMLAudioElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const autoplayNext = useRef(false);
  /** null until checked; false while the Hausa recordings are not on the server yet */
  const [haReady, setHaReady] = useState<boolean | null>(null);
  const [loading, setLoading] = useState(false);
  /** bumped to load the current chapter again after a failure */
  const [attempt, setAttempt] = useState(0);
  const reduce = useStill();
  const { bars, wake } = useVoiceMeter(audio, playing, reduce);

  const wantsPlay = () => playing || (loading && autoplayNext.current);
  // Changing chapter mid-start aborts the old play() call; that is not a failure.
  const playFailed = (e: unknown) => {
    if (!(e instanceof DOMException && e.name === 'AbortError')) setError(true);
  };

  const ch = WALKTHROUGH_CHAPTERS[index];
  const chapterLabel = (i: number) =>
    pick(UI.chapterOf)
      .replace('{n}', String(i + 1))
      .replace('{total}', String(TOTAL))
      .replace('{title}', WALKTHROUGH_CHAPTERS[i].title[voice]);

  const scrollToChapter = useCallback(
    (i: number) => {
      const el = document.getElementById(targetFor(WALKTHROUGH_CHAPTERS[i].scrollTargetId));
      if (el) glideTo(el, reduce);
    },
    [reduce],
  );

  // Which recording actually plays: Hausa when it exists, otherwise English.
  const spoken: WalkthroughAudioLang = voice === 'ha' && haReady === false ? 'en' : voice;

  // Captions: the line being spoken, placed by its share of the script's length.
  const lines = useMemo(() => captionLines(ch.script[spoken]), [ch, spoken]);
  const line = useMemo(() => {
    if (!duration) return 0;
    const weights = lines.map((l) => l.length + 14); // +14: the pause after each line
    const total = weights.reduce((a, b) => a + b, 0);
    const at = (time / duration) * total;
    let sum = 0;
    for (let i = 0; i < weights.length; i++) {
      sum += weights[i];
      if (at < sum) return i;
    }
    return weights.length - 1;
  }, [lines, time, duration]);

  useEffect(() => {
    if (!open || haReady !== null) return;
    loadClip(WALKTHROUGH_CHAPTERS[0].audioSrc.ha).then((u) => setHaReady(!!u));
  }, [open, haReady]);

  // Load the chapter's audio whenever chapter or narration language changes.
  useEffect(() => {
    if (!open || (voice === 'ha' && haReady === null)) return;
    const a = audio.current;
    if (!a) return;
    let stale = false;
    a.pause();
    setTime(0);
    setDuration(0);
    setError(false);
    setLoading(true);
    // a chapter not yet recorded in Hausa plays in English rather than falling silent
    loadClip(srcOf(ch, spoken))
      .then((url) => url ?? (spoken === 'ha' ? loadClip(srcOf(ch, 'en')) : null))
      .then((url) => {
        if (stale) return;
        setLoading(false);
        if (!url) return setError(true);
        a.src = url;
        if (autoplayNext.current) a.play().catch(playFailed);
        // have the next chapter ready, so the story runs on without a pause
        const next = WALKTHROUGH_CHAPTERS[index + 1];
        if (next) loadClip(srcOf(next, spoken));
      });
    return () => {
      stale = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ch, spoken, enVoice, open, haReady, attempt]);

  useEffect(() => {
    if (open) {
      setMini(false);
      panel.current?.focus();
      // Follow the site language unless something is already playing.
      if (audio.current?.paused !== false) setVoice(lang === 'en' ? 'en' : 'ha');
    } else {
      autoplayNext.current = false;
      audio.current?.pause();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  const goTo = (i: number, play = true) => {
    const n = Math.max(0, Math.min(TOTAL - 1, i));
    autoplayNext.current = play;
    if (play) wake();
    setIndex(n);
    if (follow) scrollToChapter(n);
  };

  const toggle = () => {
    const a = audio.current;
    if (!a) return;
    if (a.paused) {
      wake();
      if (loading) {
        autoplayNext.current = true;
        return;
      }
      if (error || !a.src) {
        autoplayNext.current = true;
        setAttempt((n) => n + 1);
        return;
      }
      if (follow && time === 0) scrollToChapter(index);
      a.play().catch(playFailed);
    } else {
      autoplayNext.current = false;
      a.pause();
    }
  };

  // Lock-screen and headset controls on phones.
  const controls = useRef({ toggle, goTo, index, playing });
  controls.current = { toggle, goTo, index, playing };
  useEffect(() => {
    if (!('mediaSession' in navigator)) return;
    const ms = navigator.mediaSession;
    const set = (action: MediaSessionAction, fn: () => void) => {
      try {
        ms.setActionHandler(action, open ? fn : null);
      } catch {
        /* action not supported */
      }
    };
    set('play', () => !controls.current.playing && controls.current.toggle());
    set('pause', () => controls.current.playing && controls.current.toggle());
    set('previoustrack', () => controls.current.goTo(controls.current.index - 1));
    set('nexttrack', () => controls.current.goTo(controls.current.index + 1));
  }, [open]);
  useEffect(() => {
    if (!('mediaSession' in navigator) || typeof MediaMetadata === 'undefined') return;
    navigator.mediaSession.metadata = new MediaMetadata({
      title: ch.title[voice],
      artist: 'Rt. Hon. Muktar Betara Aliyu, OON',
      album: pick(UI.guide),
      artwork: [{ src: '/assets/portraits/hero-800.webp', sizes: '800x1404', type: 'image/webp' }],
    });
  }, [ch, voice, pick]);

  const progress = duration ? time / duration : 0;

  return (
    <div
      ref={panel}
      className={`narrator ${mini ? 'narrator--mini' : ''} ${playing ? 'is-playing' : ''}`}
      role="region"
      aria-label={pick(UI.guide)}
      tabIndex={-1}
      hidden={!open}
      onKeyDown={(e) => {
        if (e.key === 'Escape') setMini(true);
      }}
    >
      <audio
        ref={audio}
        preload="none"
        onPlay={() => {
          setPlaying(true);
          autoplayNext.current = true;
        }}
        onPause={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
        onEnded={() => {
          if (index < TOTAL - 1) goTo(index + 1);
          else autoplayNext.current = false;
        }}
        onError={() => audio.current?.src && setError(true)}
      />

      {mini ? (
        <div className="narrator__mini">
          <button type="button" className="narrator__play narrator__play--sm" onClick={toggle} aria-busy={loading}>
            {playing ? <Pause size={20} aria-hidden="true" fill="currentColor" /> : <Play size={20} aria-hidden="true" fill="currentColor" />}
            <span className="sr">{playing ? pick(UI.pause) : pick(UI.play)}</span>
          </button>
          <Meter bars={bars} playing={playing} />
          <span className="narrator__minititle">
            <span className="narrator__mininum">
              {index + 1}/{TOTAL}
            </span>{' '}
            {ch.title[voice]}
          </span>
          <button type="button" className="iconbtn" onClick={() => setMini(false)}>
            <Maximize2 size={18} aria-hidden="true" />
            <span className="sr">{pick(UI.expand)}</span>
          </button>
          <button type="button" className="iconbtn" onClick={onClose}>
            <X size={20} aria-hidden="true" />
            <span className="sr">{pick(UI.close)}</span>
          </button>
          <span className="narrator__miniline" style={{ ['--p' as string]: progress }} aria-hidden="true" />
        </div>
      ) : (
        <>
          <div className="narrator__head">
            <Meter bars={bars} playing={playing} />
            <h2 className="narrator__heading">{pick(UI.guide)}</h2>
            <button type="button" className="iconbtn" onClick={() => setMini(true)}>
              <Minimize2 size={18} aria-hidden="true" />
              <span className="sr">{pick(UI.minimise)}</span>
            </button>
            <button type="button" className="iconbtn" onClick={onClose}>
              <X size={20} aria-hidden="true" />
              <span className="sr">{pick(UI.close)}</span>
            </button>
          </div>

          <div className="narrator__settings">
            <div className="narrator__voices" role="group" aria-label={pick(UI.guideLang)}>
              {(['ha', 'en'] as const).map((v) => (
                <button
                  key={v}
                  type="button"
                  aria-pressed={voice === v}
                  onClick={() => {
                    autoplayNext.current = wantsPlay();
                    if (v === 'ha' && haReady === false) setHaReady(null);
                    setVoice(v);
                  }}
                >
                  {v === 'ha' ? 'Hausa' : 'English'}
                </button>
              ))}
            </div>

          {spoken === 'en' && (
            <div className="narrator__speakers" role="group" aria-label={pick(UI.narratorVoice)}>
              <span className="narrator__speakerslabel">{pick(UI.narratorVoice)}</span>
              {EN_VOICES.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  aria-pressed={enVoice === v.id}
                  onClick={() => {
                    autoplayNext.current = wantsPlay();
                    setEnVoice(v.id);
                  }}
                >
                  {pick(v.label)}
                </button>
              ))}
            </div>
          )}
          </div>

          <div className="narrator__now">
            <p className="narrator__title" key={`t-${index}-${voice}`}>
              {ch.title[voice]}
            </p>
            <p className="narrator__caption" aria-label={pick(UI.captions)}>
              <span key={`${index}-${spoken}-${line}`}>{lines[line]}</span>
            </p>
          </div>

          <ol className="track" aria-label={pick(UI.chapter)}>
            {WALKTHROUGH_CHAPTERS.map((c, i) => (
              <li key={c.id}>
                <button
                  type="button"
                  aria-current={i === index ? 'step' : undefined}
                  aria-label={chapterLabel(i)}
                  title={c.title[voice]}
                  onClick={() => goTo(i)}
                  style={{ ['--p' as string]: i < index ? 1 : i === index ? progress : 0 }}
                />
              </li>
            ))}
          </ol>

          <div className="narrator__controls">
            <button type="button" className="iconbtn" onClick={() => goTo(index - 1, wantsPlay())} disabled={index === 0}>
              <SkipBack size={22} aria-hidden="true" />
              <span className="sr">{pick(UI.prev)}</span>
            </button>
            <button type="button" className="narrator__play" onClick={toggle} aria-busy={loading}>
              {playing ? <Pause size={26} aria-hidden="true" fill="currentColor" /> : <Play size={26} aria-hidden="true" fill="currentColor" />}
              <span className="sr">{playing ? pick(UI.pause) : pick(UI.play)}</span>
            </button>
            <button type="button" className="iconbtn" onClick={() => goTo(index + 1, wantsPlay())} disabled={index === TOTAL - 1}>
              <SkipForward size={22} aria-hidden="true" />
              <span className="sr">{pick(UI.next)}</span>
            </button>
            <div className="narrator__seek">
              <input
                type="range"
                min={0}
                max={duration || 0}
                step={0.1}
                value={time}
                aria-label={chapterLabel(index)}
                onChange={(e) => {
                  if (audio.current) audio.current.currentTime = Number(e.target.value);
                }}
                style={{ ['--p' as string]: `${progress * 100}%` }}
              />
              <span className="narrator__time">
                <span>
                  {pick(UI.chapter)} {index + 1}/{TOTAL}
                </span>
                <span>
                  {fmt(time)} / {fmt(duration)}
                </span>
              </span>
            </div>
          </div>

          {voice === 'ha' && haReady === false && (
            <p className="narrator__error" role="status">
              {pick(UI.haPending)}
            </p>
          )}
          {error && (
            <p className="narrator__error" role="alert">
              {pick(UI.audioError)}
            </p>
          )}

          <label className="check narrator__follow">
            <input type="checkbox" checked={follow} onChange={(e) => setFollow(e.target.checked)} />
            <span>{pick(UI.followPage)}</span>
          </label>
        </>
      )}
    </div>
  );
}
