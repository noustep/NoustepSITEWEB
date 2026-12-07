// Language context for i18n support
import React, { createContext, useContext, useState, useEffect } from 'react';

// Preload all locale files eagerly to allow instant switching without reload
const translationModules = import.meta.glob('../locales/*.json', { eager: true });
const getModule = (mod: any): Record<string, string> => (mod && 'default' in mod ? (mod as any).default : (mod as any)) || {};
const TRANSLATIONS_MAP = {
  fr: getModule((translationModules['../locales/fr.json'] as any)),
  en: getModule((translationModules['../locales/en.json'] as any)),
  es: getModule((translationModules['../locales/es.json'] as any)),
  pt: getModule((translationModules['../locales/pt.json'] as any)),
  de: getModule((translationModules['../locales/de.json'] as any)),
  it: getModule((translationModules['../locales/it.json'] as any)),
} as const;

type Language = 'fr' | 'en' | 'es' | 'pt' | 'de' | 'it';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

// Detect initial language from browser or localStorage
const detectInitialLanguage = (): Language => {
  // Check if user has manually set a language preference
  const savedLanguage = localStorage.getItem('app_language') as Language;
  if (['fr', 'en', 'es', 'pt', 'de', 'it'].includes(savedLanguage)) {
    return savedLanguage;
  }

  // [SEO] Robots des moteurs de recherche et des IA : toujours le français, langue principale du site.
  // (Googlebot se présente comme un navigateur en-US : sans cette règle, il indexerait la version anglaise.)
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  if (/bot|crawl|spider|slurp|googlebot|bingbot|gptbot|chatgpt|oai-searchbot|claudebot|claude-web|anthropic|perplexity|applebot|duckduck|yandex|baiduspider|facebookexternalhit|twitterbot|linkedinbot|google-extended|ccbot|bytespider|amazonbot|noustep-prerender/i.test(ua)) {
    return 'fr';
  }

  // Auto-detect from browser language
  const browserLang = (navigator.language || (navigator as any).userLanguage || '').toLowerCase();
  if (browserLang.startsWith('fr')) return 'fr';
  if (browserLang.startsWith('es')) return 'es';
  if (browserLang.startsWith('pt')) return 'pt';
  if (browserLang.startsWith('de')) return 'de';
  if (browserLang.startsWith('it')) return 'it';
  // Any other language → fallback to English
  return 'en';
};

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize language from localStorage (manual choice) or browser detection
  const [language, setLanguageState] = useState<Language>(detectInitialLanguage);
  
  // Initialize translations immediately with the selected language
  const [translations, setTranslations] = useState<Record<string, string>>(() => {
    return TRANSLATIONS_MAP[detectInitialLanguage()] || {};
  });

  // Load translations when language changes (instant from preloaded map)
  // [SEO] L'attribut lang de la page suit la langue affichée.
  useEffect(() => {
    setTranslations(TRANSLATIONS_MAP[language] || {});
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    setTranslations(TRANSLATIONS_MAP[lang] || {});
    localStorage.setItem('app_language', lang);
  };

  const t = (key: string): string => {
    return translations[key] || TRANSLATIONS_MAP.en[key] || TRANSLATIONS_MAP.fr[key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
