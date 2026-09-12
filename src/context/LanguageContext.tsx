import React, { createContext, useContext, useState, useEffect, useMemo, ReactNode } from 'react';
import { 
  SupportedLanguage, 
  SUPPORTED_LANGUAGES, 
  LanguageOption, 
  getTranslation 
} from '../data/translations';

interface LanguageContextType {
  currentLanguage: SupportedLanguage;
  setLanguage: (lang: SupportedLanguage) => void;
  t: (key: string, fallback?: string) => string;
  languages: LanguageOption[];
}

const STORAGE_KEY = 'arthsetu_preferred_language';
const VALID_LANGUAGES: SupportedLanguage[] = ['en', 'hi', 'mr', 'ta', 'te', 'bn', 'gu', 'kn'];

function getInitialLanguage(): SupportedLanguage {
  try {
    const saved = (localStorage.getItem(STORAGE_KEY) || localStorage.getItem('sahay_preferred_language')) as SupportedLanguage | null;
    if (saved && VALID_LANGUAGES.includes(saved)) {
      return saved;
    }
  } catch {
    // localStorage may be unavailable or blocked
  }
  return 'en';
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [currentLanguage, setCurrentLanguageState] = useState<SupportedLanguage>(getInitialLanguage);

  // Sync document element lang attribute and localStorage whenever language changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, currentLanguage);
    } catch {
      // ignore
    }
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = currentLanguage;
    }
  }, [currentLanguage]);

  const setLanguage = (lang: SupportedLanguage) => {
    if (VALID_LANGUAGES.includes(lang)) {
      setCurrentLanguageState(lang);
    }
  };

  const t = useMemo(() => {
    return (key: string, fallback?: string): string => {
      return getTranslation(currentLanguage, key, fallback);
    };
  }, [currentLanguage]);

  const value = useMemo(
    () => ({
      currentLanguage,
      setLanguage,
      t,
      languages: SUPPORTED_LANGUAGES
    }),
    [currentLanguage, t]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export function useLanguage(): LanguageContextType {
  const context = useContext(LanguageContext);
  if (!context) {
    // Fallback in case component is used outside Provider
    return {
      currentLanguage: 'en',
      setLanguage: () => {},
      t: (key: string, fallback?: string) => getTranslation('en', key, fallback),
      languages: SUPPORTED_LANGUAGES
    };
  }
  return context;
}
