import {
  createContext,
  ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { CULINARY_PLACES, CulinaryPlace } from '../data/phuQuocData';
import viLocale from '../locales/vi.json';
import enLocale from '../locales/en.json';
import zhCnLocale from '../locales/zh-CN.json';
import ruLocale from '../locales/ru.json';
import frLocale from '../locales/fr.json';
import esLocale from '../locales/es.json';
import koLocale from '../locales/ko.json';
import {
  LANG_STORAGE_KEY,
  buildUpdatedLangHref,
  formatLocaleTemplate,
  localizePlace,
  resolveInitialLang,
  syncDocumentLocale,
} from './localeHelpers';
import type { AppLang, LocaleDictionary } from './types';

const LOCALES: Record<AppLang, LocaleDictionary> = {
  vi: viLocale as LocaleDictionary,
  en: enLocale as LocaleDictionary,
  'zh-CN': zhCnLocale as LocaleDictionary,
  ru: ruLocale as LocaleDictionary,
  fr: frLocale as LocaleDictionary,
  es: esLocale as LocaleDictionary,
  ko: koLocale as LocaleDictionary,
};

interface I18nContextValue {
  lang: AppLang;
  setLang: (next: AppLang) => void;
  dict: LocaleDictionary;
  localizedPlaces: CulinaryPlace[];
  placesById: Map<string, CulinaryPlace>;
  formatTemplate: (
    template: string,
    values: Record<string, string | number>
  ) => string;
}

const I18nContext = createContext<I18nContextValue | null>(null);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<AppLang>(() => {
    if (typeof window === 'undefined') return 'vi';
    let saved: string | null = null;
    try {
      saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    } catch {
      saved = null;
    }
    return resolveInitialLang({
      search: window.location.search,
      saved,
    });
  });

  const dict = LOCALES[lang] ?? LOCALES.vi;

  useEffect(() => {
    syncDocumentLocale(lang, dict);
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore storage quota / privacy mode errors
    }
    const nextHref = buildUpdatedLangHref(window.location.href, lang);
    if (nextHref !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
      window.history.replaceState(null, '', nextHref);
    }
  }, [lang, dict]);

  const setLang = useCallback((next: AppLang) => {
    setLangState(next);
  }, []);

  const localizedPlaces = useMemo(
    () => CULINARY_PLACES.map((place) => localizePlace(place, dict)),
    [dict]
  );

  const placesById = useMemo(() => {
    const map = new Map<string, CulinaryPlace>();
    for (const place of localizedPlaces) {
      map.set(place.id, place);
    }
    return map;
  }, [localizedPlaces]);

  const value = useMemo<I18nContextValue>(
    () => ({
      lang,
      setLang,
      dict,
      localizedPlaces,
      placesById,
      formatTemplate: formatLocaleTemplate,
    }),
    [lang, setLang, dict, localizedPlaces, placesById]
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext);
  if (!ctx) {
    throw new Error('useI18n must be used inside <I18nProvider>');
  }
  return ctx;
}
