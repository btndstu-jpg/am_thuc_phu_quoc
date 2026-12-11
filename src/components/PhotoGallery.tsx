import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  MapPin,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  CULINARY_PLACES,
  CulinaryCategory,
  CulinaryPlace,
} from '../data/phuQuocData';
import {
  AppLang,
  GalleryPhotoItem,
  buildGalleryPhotos,
} from '../utils/placesFilter';
import { SmartImage } from './SmartImage';

interface PhotoGalleryProps {
  lang: AppLang;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

const GALLERY_CATEGORIES: CulinaryCategory[] = [
  'dac-san',
  'hai-san',
  'nuong-lau',
  'bistro-au',
  'chay-xanh',
  'cho-dem',
];

export function PhotoGallery({
  lang,
  onSelectPlace,
  onFocusOnMap,
}: PhotoGalleryProps) {
  const [activeCategory, setActiveCategory] = useState<CulinaryCategory | 'all'>('all');
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  const photos = useMemo(
    () => buildGalleryPhotos(CULINARY_PLACES, activeCategory),
    [activeCategory]
  );

  const activePhoto: GalleryPhotoItem | null =
    lightboxIdx !== null && photos[lightboxIdx] ? photos[lightboxIdx] : null;

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length
        );
      }
      if (e.key === 'ArrowRight') {
        setLightboxIdx((prev) =>
          prev === null ? null : (prev + 1) % photos.length
        );
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIdx, photos.length]);

  const handleOpenPlaceFromPhoto = (photo: GalleryPhotoItem) => {
    const place = CULINARY_PLACES.find((p) => p.id === photo.placeId);
    if (place) {
      setLightboxIdx(null);
      onSelectPlace(place);
    }
  };

  const handleMapFromPhoto = (photo: GalleryPhotoItem) => {
    const place = CULINARY_PLACES.find((p) => p.id === photo.placeId);
    if (place) {
      setLightboxIdx(null);
      onFocusOnMap(place);
    }
  };

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8F2] border-b border-[#162E35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-7">
          <div className="max-w-2xl">
            <p className="text-xs font-bold text-[#E1674C] mb-1.5">
              {lang === 'vi'
                ? `Thư viện tư liệu · ${photos.length} khung hình`
                : `Curated Visual Archive · ${photos.length} photographs`}
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141718] tracking-tight mb-2">
              {lang === 'vi' ? (
                <>
                  Thư viện ảnh <span className="text-[#E1674C]">Ẩm thực</span> Phú Quốc
                </>
              ) : (
                <>
                  Phú Quốc <span className="text-[#E1674C]">Culinary</span> Photo Gallery
                </>
              )}
            </h1>
            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed">
              {lang === 'vi'
                ? 'Góc nhìn cận cảnh món đặc sản, hải sản tươi sống và không gian ven biển đảo Ngọc.'
                : 'A visual tour across local morning dishes, coastal seafood tables, and island night markets.'}
            </p>
          </div>
        </div>

        {/* Category Filter Strip */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-4 mb-6 border-b border-[#162E35]/10 pq-scroll">
          <button
            type="button"
            onClick={() => {
              setActiveCategory('all');
              setLightboxIdx(null);
            }}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#162E35] text-white'
                : 'bg-white text-[#162E35] border border-[#162E35]/12 hover:border-[#162E35]/30'
            }`}
          >
            {lang === 'vi' ? 'Tất cả ảnh' : 'All photos'} (
            {buildGalleryPhotos(CULINARY_PLACES, 'all').length})
          </button>

          {GALLERY_CATEGORIES.map((catId) => {
            const cat = CATEGORIES[catId];
            const count = buildGalleryPhotos(CULINARY_PLACES, catId).length;
            const isActive = activeCategory === catId;
            return (
              <button
                key={catId}
                type="button"
                onClick={() => {
                  setActiveCategory(isActive ? 'all' : catId);
                  setLightboxIdx(null);
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-[#E1674C] text-white border-[#E1674C]'
                    : 'bg-white text-[#162E35] border-[#162E35]/12 hover:border-[#162E35]/30'
                }`}
              >
                {cat.shortLabel} ({count})
              </button>
            );
          })}
        </div>

        {/* Clean Bento / Media-First Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {photos.map((photo, idx) => {
            const isFeature = activeCategory === 'all' && idx === 0;
            return (
              <article
                key={photo.id}
                className={`group bg-white rounded-2xl border border-[#162E35]/10 hover:border-[#E1674C]/50 overflow-hidden flex flex-col transition-colors ${
                  isFeature ? 'sm:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`${lang === 'vi' ? 'Phóng to ảnh' : 'Open photo'}: ${photo.shortName}`}
                  className={`relative block w-full overflow-hidden cursor-pointer text-left ${
                    isFeature ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[420px]' : 'aspect-[4/3]'
                  }`}
                >
                  <SmartImage
                    src={photo.src}
                    alt={photo.alt}
                    accent={photo.accent}
                    loading={idx < 6 ? 'eager' : 'lazy'}
                    className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                  />
                </button>

                <div className="px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-extrabold text-[#162E35] truncate">
                      {photo.shortName}
                    </p>
                    <p className="text-xs text-[#516B73] truncate">
                      <span>{photo.categoryLabel}</span>
                      {' · '}
                      <span>{photo.zoneLabel}</span>
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenPlaceFromPhoto(photo)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#E1674C] hover:text-[#162E35] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>{lang === 'vi' ? 'Xem quán' : 'Place'}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox Viewer */}
      {activePhoto && lightboxIdx !== null && (
        <div
          onClick={() => setLightboxIdx(null)}
          className="fixed inset-0 z-50 bg-[#162E35]/90 flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.placeName}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl overflow-hidden max-w-4xl w-full shadow-2xl border border-[#162E35]/15"
          >
            <div className="relative aspect-[16/10] bg-[#162E35]">
              <SmartImage
                src={activePhoto.src}
                alt={activePhoto.alt}
                accent={activePhoto.accent}
                loading="eager"
                className="w-full h-full"
              />

              <button
                type="button"
                onClick={() => setLightboxIdx(null)}
                aria-label={lang === 'vi' ? 'Đóng ảnh' : 'Close viewer'}
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-white/95 text-[#162E35] hover:bg-[#FFCC00] flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {photos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((lightboxIdx - 1 + photos.length) % photos.length)
                    }
                    aria-label={lang === 'vi' ? 'Ảnh trước' : 'Previous photo'}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#162E35] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIdx((lightboxIdx + 1) % photos.length)}
                    aria-label={lang === 'vi' ? 'Ảnh tiếp theo' : 'Next photo'}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#162E35] flex items-center justify-center shadow-md transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-xs">
                <span className="bg-white/95 text-[#162E35] font-medium px-3 py-1 rounded-lg">
                  {activePhoto.credit}
                </span>
                <span className="bg-white/95 text-[#162E35] font-extrabold tabular-nums px-2.5 py-1 rounded-lg">
                  {lightboxIdx + 1} / {photos.length}
                </span>
              </div>
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#E1674C] mb-1">
                  {activePhoto.categoryLabel} · {activePhoto.zoneLabel}
                </p>
                <h2 className="text-lg sm:text-xl font-extrabold text-[#162E35] truncate">
                  {activePhoto.placeName}
                </h2>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleMapFromPhoto(activePhoto)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFF5F2] hover:bg-[#FDE9E3] text-xs font-bold text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{lang === 'vi' ? 'Định vị trên bản đồ' : 'View on map'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenPlaceFromPhoto(activePhoto)}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#E1674C] hover:bg-[#cc553b] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>{lang === 'vi' ? 'Xem chi tiết quán' : 'Open place details'}</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
