import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { translations, type Language } from '../data/translations';
import { i18nDictionary } from '../data/i18n';
import type { UiString } from '../data/ui';

export type { Language };

export const LANGUAGES: { code: Language; label: string; short: string; htmlLang: string }[] = [
  { code: 'en', label: 'English', short: 'EN', htmlLang: 'en' },
  { code: 'ha', label: 'Hausa', short: 'HA', htmlLang: 'ha' },
  { code: 'bura', label: 'Babur-Bura', short: 'BU', htmlLang: 'bwr' },
];

type Text = { en: string; ha: string; bura?: string; [k: string]: string | undefined };

interface LangCtx {
  lang: Language;
  setLang: (l: Language) => void;
  /** Look up a legacy translation key (from the original portal). */
  t: (key: string) => string;
  /** Pick the right language from any trilingual object, falling back to Hausa then English. */
  pick: (text: Text | UiString | undefined) => string;
}

const Ctx = createContext<LangCtx | null>(null);
const STORAGE_KEY = 'betara.lang';

function initialLang(): Language {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'ha' || saved === 'bura') return saved;
  } catch {
    /* storage unavailable */
  }
  return 'en';
}

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(initialLang);

  const setLang = useCallback((l: Language) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = LANGUAGES.find((x) => x.code === lang)?.htmlLang ?? 'en';
  }, [lang]);

  const pick = useCallback(
    (text: Text | UiString | undefined) => {
      if (!text) return '';
      const v = (text as Text)[lang];
      if (v) return v;
      if (lang === 'bura' && text.ha) return text.ha;
      return text.en;
    },
    [lang],
  );

  const t = useCallback(
    (key: string) => pick(translations[key] ?? (i18nDictionary[key] as Text | undefined)) || key,
    [pick],
  );

  const value = useMemo(() => ({ lang, setLang, t, pick }), [lang, setLang, t, pick]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLang() {
  const c = useContext(Ctx);
  if (!c) throw new Error('useLang outside LangProvider');
  return c;
}
