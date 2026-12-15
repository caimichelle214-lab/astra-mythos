import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { BilingualText } from '../types/data';

export type Language = 'en' | 'zh-Hans';

const STORAGE_KEY = 'astra-mythos.language';

function readStoredLanguage(): Language {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'zh-Hans' || stored === 'en') {
      return stored;
    }
  } catch {
    // localStorage may be unavailable in privacy-restricted contexts.
  }
  return 'en';
}

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  toggleLanguage: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(readStoredLanguage);

  useEffect(() => {
    document.documentElement.lang = language;
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch {
      // The UI still works without persistence.
    }
  }, [language]);

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next);
  }, []);

  const toggleLanguage = useCallback(() => {
    setLanguageState((current) => (current === 'en' ? 'zh-Hans' : 'en'));
  }, []);

  const value = useMemo(
    () => ({ language, setLanguage, toggleLanguage }),
    [language, setLanguage, toggleLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage(): LanguageContextValue {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used inside LanguageProvider');
  }
  return context;
}

export function pickBilingual(text: BilingualText, language: Language): string {
  if (language === 'zh-Hans') {
    return text['zh-Hans'] ?? text.en;
  }
  return text.en;
}

export function pickOptionalBilingual(
  en: string,
  zh: string | null | undefined,
  language: Language,
): string {
  if (language === 'zh-Hans' && zh) {
    return zh;
  }
  return en;
}
