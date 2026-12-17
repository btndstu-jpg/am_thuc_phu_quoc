import type { CulinaryPlace } from '../data/phuQuocData';
import type { AppLang, LangOption, LocaleDictionary } from './types';

export const LANG_STORAGE_KEY = 'pq_editorial_lang';

export const LANG_OPTIONS: LangOption[] = [
  { code: 'vi', shortCode: 'VI', nativeName: 'Tiếng Việt', htmlLang: 'vi' },
  { code: 'en', shortCode: 'EN', nativeName: 'English', htmlLang: 'en' },
  { code: 'zh-CN', shortCode: 'ZH', nativeName: '简体中文', htmlLang: 'zh-CN' },
  { code: 'ru', shortCode: 'RU', nativeName: 'Русский', htmlLang: 'ru' },
  { code: 'fr', shortCode: 'FR', nativeName: 'Français', htmlLang: 'fr' },
  { code: 'es', shortCode: 'ES', nativeName: 'Español', htmlLang: 'es' },
  { code: 'ko', shortCode: 'KR', nativeName: '한국어', htmlLang: 'ko' },
];

export function normalizeLangCode(raw: string | null | undefined): AppLang | null {
  if (!raw) return null;
  const cleaned = raw.trim();
  const lower = cleaned.toLowerCase();

  if (lower === 'vi') return 'vi';
  if (lower === 'en') return 'en';
  if (lower === 'zh-cn' || lower === 'zh_cn' || lower === 'zh') return 'zh-CN';
  if (lower === 'ru') return 'ru';
  if (lower === 'fr') return 'fr';
  if (lower === 'es') return 'es';
  if (lower === 'ko' || lower === 'kr' || lower === 'ko-kr' || lower === 'ko_kr') {
    return 'ko';
  }
  return null;
}

export function resolveInitialLang({
  search = '',
  saved = null,
}: {
  search?: string;
  saved?: string | null;
}): AppLang {
  if (search) {
    const queryStr = search.startsWith('?') ? search.slice(1) : search;
    const params = new URLSearchParams(queryStr);
    const fromQuery = normalizeLangCode(params.get('lang'));
    if (fromQuery) return fromQuery;
  }

  const fromStorage = normalizeLangCode(saved);
  if (fromStorage) return fromStorage;

  return 'vi';
}

export function getLangOption(lang: AppLang): LangOption {
  return LANG_OPTIONS.find((item) => item.code === lang) ?? LANG_OPTIONS[0];
}

export function formatLocaleTemplate(
  template: string,
  values: Record<string, string | number>
): string {
  return Object.entries(values).reduce(
    (acc, [key, val]) => acc.replaceAll(`{${key}}`, String(val)),
    template
  );
}

export function localizePlace(
  place: CulinaryPlace,
  dict: LocaleDictionary
): CulinaryPlace {
  const tr = dict.places[place.id];
  if (!tr) return place;
  return {
    ...place,
    name: tr.name,
    shortName: tr.shortName,
    zoneLabel: tr.zoneLabel,
    address: tr.address,
    branches: tr.branches ?? place.branches,
    hours: tr.hours ?? place.hours,
    summary: tr.summary,
    story: tr.story,
    signatureDishes: tr.signatureDishes,
    imageCredit: tr.imageCredit ?? place.imageCredit,
  };
}

export function buildUpdatedLangHref(href: string, lang: AppLang): string {
  const url = new URL(href, 'https://example.invalid');
  url.searchParams.set('lang', lang);
  return `${url.pathname}${url.search}${url.hash}`;
}

export function syncDocumentLocale(lang: AppLang, dict: LocaleDictionary): void {
  if (typeof document === 'undefined') return;
  const opt = getLangOption(lang);
  document.documentElement.lang = opt.htmlLang;
  document.title = dict.meta.title;

  const desc = document.querySelector('meta[name="description"]');
  if (desc) desc.setAttribute('content', dict.meta.description);

  const ogTitle = document.querySelector('meta[property="og:title"]');
  if (ogTitle) ogTitle.setAttribute('content', dict.meta.title);

  const ogDesc = document.querySelector('meta[property="og:description"]');
  if (ogDesc) ogDesc.setAttribute('content', dict.meta.description);
}
