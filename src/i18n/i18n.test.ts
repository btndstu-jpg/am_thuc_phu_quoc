import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { CATEGORIES, CULINARY_PLACES, ZONES } from '../data/phuQuocData';
import { ISLAND_GEO_LABELS } from '../data/phuQuocOsmMap';
import { buildGalleryPhotos } from '../utils/placesFilter';
import {
  LANG_OPTIONS,
  buildUpdatedLangHref,
  formatLocaleTemplate,
  localizePlace,
  normalizeLangCode,
  resolveInitialLang,
} from './localeHelpers';
import type { AppLang, LocaleDictionary } from './types';

const LOCALE_CODES: AppLang[] = ['vi', 'en', 'zh-CN', 'ru', 'fr', 'es', 'ko'];

function loadLocale(code: AppLang): LocaleDictionary {
  const filePath = path.resolve(process.cwd(), 'src/locales', `${code}.json`);
  return JSON.parse(fs.readFileSync(filePath, 'utf8')) as LocaleDictionary;
}

function getLeafPaths(obj: unknown, prefix = ''): string[] {
  if (typeof obj === 'string') return [prefix];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => getLeafPaths(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([key, val]) =>
      getLeafPaths(val, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [prefix];
}

function getValues(obj: unknown, prefix = ''): Array<[string, string]> {
  if (typeof obj === 'string') return [[prefix, obj]];
  if (Array.isArray(obj)) {
    return obj.flatMap((item, idx) => getValues(item, `${prefix}[${idx}]`));
  }
  if (obj && typeof obj === 'object') {
    return Object.entries(obj).flatMap(([key, val]) =>
      getValues(val, prefix ? `${prefix}.${key}` : key)
    );
  }
  return [];
}

test('resolveInitialLang prioritizes URL ?lang=, then saved localStorage, then vi fallback', () => {
  assert.equal(normalizeLangCode('zh'), 'zh-CN');
  assert.equal(normalizeLangCode('ZH_cn'), 'zh-CN');
  assert.equal(normalizeLangCode('RU'), 'ru');
  assert.equal(normalizeLangCode('kr'), 'ko');
  assert.equal(normalizeLangCode('KO-KR'), 'ko');
  assert.equal(normalizeLangCode('xx'), null);

  assert.equal(
    resolveInitialLang({ search: '?lang=fr', saved: 'en' }),
    'fr'
  );
  assert.equal(
    resolveInitialLang({ search: '?foo=1&lang=kr', saved: 'vi' }),
    'ko'
  );
  assert.equal(
    resolveInitialLang({ search: '?foo=1&lang=zh', saved: 'vi' }),
    'zh-CN'
  );
  assert.equal(
    resolveInitialLang({ search: '?lang=invalid', saved: 'es' }),
    'es'
  );
  assert.equal(resolveInitialLang({ search: '', saved: 'ru' }), 'ru');
  assert.equal(resolveInitialLang({ search: '', saved: null }), 'vi');
});

test('LANG_OPTIONS provides 7 native-label options without country flag emojis', () => {
  assert.equal(LANG_OPTIONS.length, 7);
  assert.deepEqual(
    LANG_OPTIONS.map((o) => o.code),
    ['vi', 'en', 'zh-CN', 'ru', 'fr', 'es', 'ko']
  );
  assert.deepEqual(
    LANG_OPTIONS.map((o) => o.shortCode),
    ['VI', 'EN', 'ZH', 'RU', 'FR', 'ES', 'KR']
  );
  const flagEmojiRe = /[\u{1F1E6}-\u{1F1FF}]/u;
  for (const opt of LANG_OPTIONS) {
    assert.ok(opt.nativeName.trim().length > 0);
    assert.equal(flagEmojiRe.test(opt.nativeName), false);
  }
});

test('buildUpdatedLangHref updates ?lang= while preserving folder hash and path', () => {
  assert.equal(
    buildUpdatedLangHref('http://localhost:3000/#am-thuc-ban-dia', 'ru'),
    '/?lang=ru#am-thuc-ban-dia'
  );
  assert.equal(
    buildUpdatedLangHref('http://localhost:3000/?lang=en#thu-vien-anh', 'fr'),
    '/?lang=fr#thu-vien-anh'
  );
});

test('All 7 JSON locales share exact key parity, cover 64 places, and contain non-empty strings', () => {
  const viDict = loadLocale('vi');
  const viPaths = new Set(getLeafPaths(viDict));

  for (const place of CULINARY_PLACES) {
    assert.ok(viDict.places[place.id], `Missing place ${place.id} in vi.json`);
  }
  assert.equal(Object.keys(viDict.places).length, CULINARY_PLACES.length);
  assert.equal(
    Object.keys(viDict.categories).length,
    Object.keys(CATEGORIES).length
  );
  assert.equal(Object.keys(viDict.zones).length, Object.keys(ZONES).length);
  assert.equal(Object.keys(viDict.geoLabels).length, ISLAND_GEO_LABELS.length);

  for (const lbl of ISLAND_GEO_LABELS) {
    assert.ok(viDict.geoLabels[lbl.name], `Missing geoLabel ${lbl.name}`);
  }

  for (const code of LOCALE_CODES) {
    const dict = loadLocale(code);
    const paths = new Set(getLeafPaths(dict));
    const missing = [...viPaths].filter((p) => !paths.has(p));
    const extra = [...paths].filter((p) => !viPaths.has(p));

    assert.deepEqual(missing, [], `${code}.json is missing keys`);
    assert.deepEqual(extra, [], `${code}.json has extra keys`);

    for (const [keyPath, value] of getValues(dict)) {
      assert.ok(
        value.trim().length > 0,
        `${code}.json has empty string at ${keyPath}`
      );
    }
  }
});

test('Non-Vietnamese locales strip Vietnamese diacritics from all proper nouns and terms', () => {
  const vietnameseExclusiveRe =
    /[ăđơưảãạằắẳẵặầấẩẫậẻẽẹềếểễệỉĩịỏõọồốổỗộờớởỡợủũụừứửữựỳýỷỹỵ]|Phú Quốc|Dương Đông|Dương Tơ|Hàm Ninh|An Thới|Hòn Thơm|Gành Dầu|Rạch Vẹm|Rạch Hàm|Cửa Cạn|Cửa Dương|Bãi Sao|Bãi Dài|Bãi Trường|Bãi Thơm|Ông Lang|Bạch Đằng|Trần Hưng Đạo|Nguyễn Trung Trực|Chợ đêm|Bún quậy|Bún kèn|Hủ tiếu|Bánh canh|chả cá|chả ghẹ|Thị trấn Hoàng Hôn|Cầu Hôn|Vui Phết/i;

  for (const code of LOCALE_CODES.filter((c) => c !== 'vi')) {
    const dict = loadLocale(code);
    for (const [keyPath, value] of getValues(dict)) {
      assert.equal(
        vietnameseExclusiveRe.test(value),
        false,
        `${code}.json value at ${keyPath} still contains Vietnamese diacritics: ${value}`
      );
    }
  }
});

test('localizePlace and buildGalleryPhotos preserve structural IDs/coordinates while localizing display fields', () => {
  const ruDict = loadLocale('ru');
  const firstLocalized = localizePlace(CULINARY_PLACES[0], ruDict);
  assert.equal(firstLocalized.id, CULINARY_PLACES[0].id);
  assert.equal(firstLocalized.lat, CULINARY_PLACES[0].lat);
  assert.equal(firstLocalized.lng, CULINARY_PLACES[0].lng);
  assert.deepEqual(firstLocalized.images, CULINARY_PLACES[0].images);
  assert.equal(firstLocalized.name, ruDict.places[CULINARY_PLACES[0].id].name);

  const zhDict = loadLocale('zh-CN');
  const zhPlaces = CULINARY_PLACES.map((p) => localizePlace(p, zhDict));
  const gallery = buildGalleryPhotos(zhPlaces, 'all', zhDict);
  assert.equal(gallery[0].placeName, zhDict.gallery.heroTitle);
  assert.equal(gallery[0].categoryLabel, zhDict.categories['hai-san'].shortLabel);

  assert.equal(
    formatLocaleTemplate(zhDict.catalog.kickerTemplate, { count: 64 }),
    zhDict.catalog.kickerTemplate.replace('{count}', '64')
  );
  assert.equal(
    formatLocaleTemplate(zhDict.catalog.kickerTemplate, { count: 64 }),
    '富国特区 · 共64处符合条件的地点'
  );

  const koDict = loadLocale('ko');
  assert.equal(
    formatLocaleTemplate(koDict.catalog.kickerTemplate, { count: 64 }),
    '푸꾸옥 특별구 · 조건에 맞는 장소 64곳'
  );
});
