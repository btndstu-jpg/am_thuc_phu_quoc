import {
  CATEGORIES,
  CULINARY_PLACES,
  CulinaryCategory,
  CulinaryPlace,
  HERO_MEDIA,
  IslandZone,
} from '../data/phuQuocData';
import type { AppLang, LocaleDictionary } from '../i18n/types';

export type { AppLang };

export type FolderId =
  | 'am-thuc-ban-dia'
  | 'quan-ngon-quan-dep'
  | 'ban-do-am-thuc'
  | 'thu-vien-anh';

export type PlaceSubfolderId =
  | 'all'
  | 'bar-cafe'
  | 'nha-hang'
  | 'quan-an-dia-phuong';

export interface FolderMeta {
  id: FolderId;
  labelVi: string;
  labelEn: string;
}

export interface SubfolderMeta {
  id: PlaceSubfolderId;
  labelVi: string;
  labelEn: string;
}

export const FOLDER_ITEMS: FolderMeta[] = [
  {
    id: 'ban-do-am-thuc',
    labelVi: 'Bản đồ ẩm thực',
    labelEn: 'Food Map',
  },
  {
    id: 'am-thuc-ban-dia',
    labelVi: 'Ẩm thực bản địa',
    labelEn: 'Local Cuisine',
  },
  {
    id: 'quan-ngon-quan-dep',
    labelVi: 'Quán ngon, quán đẹp',
    labelEn: 'Great & Scenic Spots',
  },
  {
    id: 'thu-vien-anh',
    labelVi: 'Thư viện ảnh',
    labelEn: 'Photo Gallery',
  },
];

export const SUBFOLDER_ITEMS: SubfolderMeta[] = [
  {
    id: 'all',
    labelVi: 'Tất cả địa điểm',
    labelEn: 'All Places',
  },
  {
    id: 'bar-cafe',
    labelVi: 'Bar & cà-phê',
    labelEn: 'Bar & cà-phê',
  },
  {
    id: 'nha-hang',
    labelVi: 'Nhà hàng',
    labelEn: 'Restaurants',
  },
  {
    id: 'quan-an-dia-phuong',
    labelVi: 'Quán ăn địa phương',
    labelEn: 'Local Eateries',
  },
];

const BAR_CAFE_IDS = new Set([
  'chuon-chuon-bistro',
  'on-the-rocks',
  'tree-house-phu-quoc',
  'nha-hang-hai-dang',
  'sunset-town-phu-quoc',
  'sunset-story-ganh-dau',
  '40six-beach-haus',
  'sunshine-restaurant-coffee',
  'panorama-san-ga-cafe',
  'the-gangs-sunset-town',
  'draft-beer-sunset-town',
  'lucia-phu-quoc-sunset-town',
  'sun-bavaria-gastropub',
  'gion-bar-sunset-town',
  'eric-kayser-sunset-town',
  'sunset-tiger-tea-sunset-town',
  'cafe-runam-sunset-town',
]);

const RESTAURANT_IDS = new Set([
  'pizza-regina',
  'quan-ra-khoi',
  'nha-hang-xin-chao',
  'nha-ghe-phu-quoc',
  'the-home-pizza',
  'nha-hang-la-gom',
  'bbq-koze',
  'trung-duong-marina',
  'taras-vinpearl-phu-quoc',
  'seashell-nemo-vinpearl',
  'almaz-phu-quoc',
  'mango-buffet-hon-thom',
  'coconut-garden-hon-thom',
  'slice-of-paradise-hon-thom',
  'lagoon-bbq-sunset-town',
  'green-tree-buffet-sunset-town',
  'yushima-japanese-sunset-town',
  'sorrento-restaurant-bar-sunset-town',
  'nha-be-thuan-kieu-2',
  'nha-hang-bien-xanh-ham-ninh',
  'nha-hang-kim-cuong-ham-ninh',
  'long-beach-resort-restaurant',
]);

/**
 * Classifies each culinary place into one of the 3 subfolders under "Quán ngon, quán đẹp".
 */
export function getPlaceSubfolder(
  place: Pick<CulinaryPlace, 'id' | 'category'>
): Exclude<PlaceSubfolderId, 'all'> {
  if (BAR_CAFE_IDS.has(place.id)) return 'bar-cafe';
  if (RESTAURANT_IDS.has(place.id)) return 'nha-hang';
  return 'quan-an-dia-phuong';
}

export interface PlaceFilterCriteria {
  query?: string;
  category?: CulinaryCategory | 'all';
  zone?: IslandZone | 'all';
  subfolder?: PlaceSubfolderId;
}

export interface GalleryPhotoItem {
  id: string;
  src: string;
  alt: string;
  placeId: string;
  placeName: string;
  shortName: string;
  category: CulinaryCategory;
  categoryLabel: string;
  zone: IslandZone;
  zoneLabel: string;
  credit: string;
  accent: string;
}

const LOCAL_CUISINE_IDS = new Set([
  'bun-quay-kien-xay',
  'bun-ken-ut-luom',
  'hu-tieu-muc-tu-huong',
  'banh-canh-ghe-quoc-anh',
  'quan-viet-phu-quoc',
  'con-sao-quan',
  'cho-dem-duong-dong',
  'com-nieu-ba-mien-grand-world',
  'cho-que-hon-thom',
  'nha-hang-bien-phuc-ngan',
  'tau-hu-di-tu-sunset-town',
  'nha-be-thuan-kieu-2',
  'nha-be-be-ghe-ham-ninh',
  'son-trang-quan-ham-ninh',
  'nha-be-tinh-bien-ham-ninh',
  'nha-hang-bien-xanh-ham-ninh',
  'be-ha-quyen-ham-ninh',
  'nha-hang-kim-cuong-ham-ninh',
  'quan-my-lan-bai-sao',
  'paradiso-bai-sao',
  'quan-bai-sao',
]);

/**
 * Filters culinary places by subfolder, category, island zone, and case-insensitive search query.
 */
export function filterPlaces(
  places: CulinaryPlace[],
  {
    query = '',
    category = 'all',
    zone = 'all',
    subfolder = 'all',
  }: PlaceFilterCriteria
): CulinaryPlace[] {
  const normalized = query.trim().toLowerCase();
  return places.filter((place) => {
    const subfolderOk =
      subfolder === 'all' || getPlaceSubfolder(place) === subfolder;
    const catOk = category === 'all' || place.category === category;
    const zoneOk = zone === 'all' || place.zone === zone;
    if (!subfolderOk || !catOk || !zoneOk) return false;
    if (!normalized) return true;
    return (
      place.name.toLowerCase().includes(normalized) ||
      place.shortName.toLowerCase().includes(normalized) ||
      place.address.toLowerCase().includes(normalized) ||
      place.summary.toLowerCase().includes(normalized) ||
      place.signatureDishes.some((d) => d.toLowerCase().includes(normalized))
    );
  });
}

/**
 * Returns authentic Phú Quốc local specialty dishes and island heritage eateries.
 */
export function getLocalCuisinePlaces(places: CulinaryPlace[] = CULINARY_PLACES): CulinaryPlace[] {
  return places.filter(
    (p) => p.category === 'dac-san' || LOCAL_CUISINE_IDS.has(p.id)
  );
}

/**
 * Returns curated top restaurants, seafood hubs, scenic bistros, and night venues.
 */
export function getGreatAndScenicPlaces(
  places: CulinaryPlace[] = CULINARY_PLACES
): CulinaryPlace[] {
  return [...places].sort((a, b) => {
    const rankA = a.rank ?? 90;
    const rankB = b.rank ?? 90;
    return rankA - rankB;
  });
}

/**
 * Builds a deduplicated photo gallery collection from verified place images and hero media.
 */
export function buildGalleryPhotos(
  places: CulinaryPlace[] = CULINARY_PLACES,
  category: CulinaryCategory | 'all' = 'all',
  dict?: LocaleDictionary
): GalleryPhotoItem[] {
  const seen = new Set<string>();
  const items: GalleryPhotoItem[] = [];

  if (category === 'all' || category === 'hai-san') {
    seen.add(HERO_MEDIA.image);
    const catLabel = dict
      ? dict.categories['hai-san'].shortLabel
      : CATEGORIES['hai-san'].shortLabel;
    items.push({
      id: 'hero-cover',
      src: HERO_MEDIA.image,
      alt: dict ? dict.gallery.heroAlt : HERO_MEDIA.alt,
      placeId: 'quan-ra-khoi',
      placeName: dict ? dict.gallery.heroTitle : 'Ẩm thực đặc sắc Đảo Ngọc Phú Quốc',
      shortName: dict ? dict.gallery.heroShortName : 'Ẩm thực Đảo Ngọc',
      category: 'hai-san',
      categoryLabel: catLabel,
      zone: 'duong-dong',
      zoneLabel: dict ? dict.gallery.heroZoneLabel : 'Phú Quốc',
      credit: dict ? dict.gallery.heroCredit : 'Visit Phú Quốc',
      accent: CATEGORIES['hai-san'].color,
    });
  }

  for (const place of places) {
    if (category !== 'all' && place.category !== category) continue;
    const cat = CATEGORIES[place.category];
    const catLabel = dict ? dict.categories[place.category].shortLabel : cat.shortLabel;
    const fallbackCredit = dict ? dict.gallery.fallbackCredit : 'Tư liệu Phú Quốc';

    place.images.forEach((src, index) => {
      if (seen.has(src)) return;
      seen.add(src);
      items.push({
        id: `${place.id}-${index}`,
        src,
        alt: `${place.name} (${index + 1})`,
        placeId: place.id,
        placeName: place.name,
        shortName: place.shortName,
        category: place.category,
        categoryLabel: catLabel,
        zone: place.zone,
        zoneLabel: place.zoneLabel,
        credit: place.imageCredit ?? fallbackCredit,
        accent: cat.color,
      });
    });
  }

  return items;
}

/**
 * Validates and resolves a folder ID from a string (e.g. URL hash).
 */
export function resolveFolderId(raw: string | null | undefined): FolderId {
  const cleaned = (raw ?? '').replace(/^#/, '');
  const match = FOLDER_ITEMS.find((item) => item.id === cleaned);
  return match ? match.id : 'ban-do-am-thuc';
}

export type BentoCardVariant = 'hero' | 'compact' | 'wide' | 'full' | 'standard';

export interface BentoSlotInfo {
  variant: BentoCardVariant;
  colSpanClass: string;
}

/**
 * First 2 Bento visual blocks (Layout 1: 1 Hero + 2 Compact; Layout 2: 2 Wide horizontal).
 */
export const BENTO_LEADING_LIMIT = 5;

/**
 * Splits filtered places into the leading 2 Bento layouts (up to 5 places)
 * and remaining places for the interactive Spotlight card deck.
 */
export function splitBentoAndSpotlight<T>(
  places: T[],
  bentoLimit = BENTO_LEADING_LIMIT
): { bentoPlaces: T[]; spotlightPlaces: T[] } {
  if (places.length <= bentoLimit) {
    return { bentoPlaces: places, spotlightPlaces: [] };
  }
  return {
    bentoPlaces: places.slice(0, bentoLimit),
    spotlightPlaces: places.slice(bentoLimit),
  };
}

/**
 * Computes next or previous Spotlight index with clean wrap-around.
 */
export function getAdjacentSpotlightIndex(
  current: number,
  delta: number,
  total: number
): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

export type EditorialCardVariant = 'featured' | 'editorial' | 'compact';

export interface EditorialCardLayout {
  variant: EditorialCardVariant;
  colSpanClass: string;
  mirrored: boolean;
}

/**
 * Allocates alternating Featured (12-col), Editorial (6-col), and Compact (4-col)
 * travel-magazine spreads across a 12-column desktop / 6-column tablet grid without orphan gaps.
 */
export function getEditorialCardLayout(
  index: number,
  total: number
): EditorialCardLayout {
  const safeTotal = Math.max(total, 1);
  const fullCycles = Math.floor(safeTotal / 6);
  const cycleLimit = fullCycles * 6;

  if (index < cycleLimit) {
    const pos = index % 6;
    if (pos === 0) {
      return {
        variant: 'featured',
        colSpanClass: 'md:col-span-6 lg:col-span-12',
        mirrored: Math.floor(index / 6) % 2 === 1,
      };
    }
    if (pos === 1 || pos === 2) {
      return {
        variant: 'editorial',
        colSpanClass: 'md:col-span-6 lg:col-span-6',
        mirrored: pos === 2,
      };
    }
    return {
      variant: 'compact',
      colSpanClass: 'md:col-span-2 lg:col-span-4',
      mirrored: false,
    };
  }

  const rem = safeTotal - cycleLimit;
  const remPos = index - cycleLimit;

  if (rem === 1) {
    return {
      variant: 'featured',
      colSpanClass: 'md:col-span-6 lg:col-span-12',
      mirrored: true,
    };
  }
  if (rem === 2) {
    return {
      variant: 'editorial',
      colSpanClass: 'md:col-span-6 lg:col-span-6',
      mirrored: remPos === 1,
    };
  }
  if (rem === 3) {
    return {
      variant: 'compact',
      colSpanClass: 'md:col-span-2 lg:col-span-4',
      mirrored: false,
    };
  }
  if (rem === 4) {
    if (remPos === 0) {
      return {
        variant: 'featured',
        colSpanClass: 'md:col-span-6 lg:col-span-12',
        mirrored: true,
      };
    }
    return {
      variant: 'compact',
      colSpanClass: 'md:col-span-2 lg:col-span-4',
      mirrored: false,
    };
  }
  // rem === 5: 2 Editorial (6+6=12) + 3 Compact (4+4+4=12)
  if (remPos < 2) {
    return {
      variant: 'editorial',
      colSpanClass: 'md:col-span-6 lg:col-span-6',
      mirrored: remPos === 1,
    };
  }
  return {
    variant: 'compact',
    colSpanClass: 'md:col-span-2 lg:col-span-4',
    mirrored: false,
  };
}

/**
 * Computes balanced 6-column Bento magazine layout spans for any list length without row gaps.
 */
export function getBentoSlot(index: number, total: number): BentoSlotInfo {
  const fullGroups = Math.floor(total / 5);
  const fullGroupLimit = fullGroups * 5;

  if (index < fullGroupLimit) {
    const pos = index % 5;
    if (pos === 0) {
      return { variant: 'hero', colSpanClass: 'sm:col-span-2 lg:col-span-4 lg:row-span-2' };
    }
    if (pos === 1 || pos === 2) {
      return { variant: 'compact', colSpanClass: 'lg:col-span-2' };
    }
    return { variant: 'wide', colSpanClass: 'sm:col-span-2 lg:col-span-3' };
  }

  const remCount = total - fullGroupLimit;
  if (remCount === 1) {
    return { variant: 'full', colSpanClass: 'sm:col-span-2 lg:col-span-6' };
  }
  if (remCount === 2 || remCount === 4) {
    return { variant: 'wide', colSpanClass: 'sm:col-span-2 lg:col-span-3' };
  }
  return { variant: 'standard', colSpanClass: 'lg:col-span-2' };
}
