import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  translations,
  type Lang,
  type TranslationKey,
} from './translations';

/** A short text record that has a copy in every supported language. */
export type LocalizedString = Record<Lang, string>;

interface LanguageCtx {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Look up a UI translation key. */
  t: (key: TranslationKey) => string;
  /** Pick the right side of a `LocalizedString` (used for data copy). */
  tl: (record: LocalizedString) => string;
}

const Ctx = createContext<LanguageCtx | null>(null);

const STORAGE_KEY = 'mnstr.lang';

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'en';
  const stored = window.localStorage.getItem(STORAGE_KEY);
  if (stored === 'pt' || stored === 'en') return stored;
  const nav = window.navigator?.language?.toLowerCase() ?? '';
  return nav.startsWith('pt') ? 'pt' : 'en';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, lang);
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en-US';
  }, [lang]);

  const setLang = useCallback((l: Lang) => setLangState(l), []);

  const value = useMemo<LanguageCtx>(
    () => ({
      lang,
      setLang,
      t: (key) => translations[lang][key] ?? key,
      tl: (record) => record[lang] ?? record.en,
    }),
    [lang, setLang],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useLanguage(): LanguageCtx {
  const ctx = useContext(Ctx);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
