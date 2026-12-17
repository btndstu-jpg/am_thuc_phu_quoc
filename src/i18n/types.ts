import type { CulinaryCategory, IslandZone } from '../data/phuQuocData';
import type { FolderId, PlaceSubfolderId } from '../utils/placesFilter';

export type AppLang = 'vi' | 'en' | 'zh-CN' | 'ru' | 'fr' | 'es' | 'ko';

export interface LangOption {
  code: AppLang;
  shortCode: 'VI' | 'EN' | 'ZH' | 'RU' | 'FR' | 'ES' | 'KR';
  nativeName: string;
  htmlLang: string;
}

export interface PlaceTranslation {
  name: string;
  shortName: string;
  zoneLabel: string;
  address: string;
  branches?: string[];
  hours?: string;
  summary: string;
  story: string;
  signatureDishes: string[];
  imageCredit?: string;
}

export interface CategoryTranslation {
  label: string;
  shortLabel: string;
  description: string;
}

export interface ZoneTranslation {
  label: string;
  subtitle: string;
}

export interface LocaleDictionary {
  meta: {
    title: string;
    description: string;
  };
  nav: {
    brand: string;
    navAriaLabel: string;
    mobileNavAriaLabel: string;
    openMenuAria: string;
    closeMenuAria: string;
    langButtonAria: string;
    langMenuAria: string;
    folders: Record<FolderId, string>;
  };
  hero: {
    islandBadge: string;
    archiveTag: string;
    titlePrefix: string;
    titleHighlight: string;
    description: string;
    ctaMap: string;
    ctaCatalog: string;
    statDishes: string;
    statSpotsTemplate: string;
    statOsm: string;
    featuredBadge: string;
    mapBtn: string;
    detailsBtn: string;
  };
  localCuisine: {
    kickerTemplate: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    localHighlight: string;
    tryPrefix: string;
    showOnMap: string;
    details: string;
    inspectAriaPrefix: string;
    openFeatureAriaPrefix: string;
    issueNoPrefix: string;
  };
  map: {
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    roadsToggle: string;
    labelsToggle: string;
    allIsland: string;
    cuisineLabel: string;
    allCuisines: string;
    zoomInAria: string;
    zoomOutAria: string;
    resetViewAria: string;
    islandBadge: string;
    svgAriaLabel: string;
    compassNorth: string;
    osmSourceLabel: string;
    dragHint: string;
    mustTryPrefix: string;
    readDetails: string;
    directoryTitle: string;
    directoryHint: string;
  };
  catalog: {
    kickerTemplate: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAria: string;
    clearSearchAria: string;
    surprisePick: string;
    viewCurated: string;
    viewList: string;
    tablistAria: string;
    zoneLabel: string;
    allZones: string;
    emptyTitle: string;
    emptyDesc: string;
    showAllBtn: string;
    featuredPrefix: string;
    mustTryPrefix: string;
    viewOnMap: string;
    mapShort: string;
    details: string;
    detailsAriaPrefix: string;
    subfolders: Record<PlaceSubfolderId, string>;
  };
  spotlight: {
    ariaLabel: string;
    kicker: string;
    titlePrefix: string;
    titleHighlightTemplate: string;
    titleSuffix: string;
    prevAria: string;
    nextAria: string;
    openPhotoAriaPrefix: string;
    featuredPrefix: string;
    viewOnMap: string;
    viewDetails: string;
    stripAria: string;
  };
  gallery: {
    kickerTemplate: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    allPhotos: string;
    openPhotoAriaPrefix: string;
    placeBtn: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    viewOnMap: string;
    openDetails: string;
    heroAlt: string;
    heroTitle: string;
    heroShortName: string;
    heroZoneLabel: string;
    heroCredit: string;
    fallbackCredit: string;
  };
  modal: {
    photoAltTemplate: string;
    closeAria: string;
    prevAria: string;
    nextAria: string;
    viewPhotoAriaPrefix: string;
    fallbackCredit: string;
    topPrefix: string;
    addressLabel: string;
    hoursLabel: string;
    dishesLabel: string;
    branchesLabel: string;
    locateOnMap: string;
  };
  categories: Record<CulinaryCategory, CategoryTranslation>;
  zones: Record<IslandZone, ZoneTranslation>;
  geoLabels: Record<string, string>;
  places: Record<string, PlaceTranslation>;
}
