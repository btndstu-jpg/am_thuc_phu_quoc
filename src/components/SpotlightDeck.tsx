import { useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
} from 'lucide-react';
import { CATEGORIES, CulinaryPlace } from '../data/phuQuocData';
import {
  AppLang,
  SUBFOLDER_ITEMS,
  getAdjacentSpotlightIndex,
  getPlaceSubfolder,
} from '../utils/placesFilter';
import { SmartImage } from './SmartImage';

interface SpotlightDeckProps {
  places: CulinaryPlace[];
  startIndex: number;
  lang: AppLang;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function SpotlightDeck({
  places,
  startIndex,
  lang,
  onSelectPlace,
  onFocusOnMap,
}: SpotlightDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const stripRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const safeIndex = places.length > 0 ? Math.min(activeIndex, places.length - 1) : 0;
  const activePlace = places[safeIndex];

  useEffect(() => {
    const stripEl = stripRef.current;
    const itemEl = itemRefs.current[safeIndex];
    if (!stripEl || !itemEl) return;

    const targetLeft =
      itemEl.offsetLeft - stripEl.clientWidth / 2 + itemEl.clientWidth / 2;
    stripEl.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: 'smooth',
    });
  }, [safeIndex]);

  if (!activePlace) return null;

  const goStep = (delta: number) => {
    setActiveIndex((prev) => getAdjacentSpotlightIndex(prev, delta, places.length));
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const diff = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(diff) >= 40) {
      goStep(diff < 0 ? 1 : -1);
    }
  };

  const getAccentTextColor = (color: string) =>
    color === '#98C44C' ? '#58821B' : color === '#FFCC00' ? '#AD8900' : color;

  const cat = CATEGORIES[activePlace.category];
  const subMeta = SUBFOLDER_ITEMS.find((s) => s.id === getPlaceSubfolder(activePlace));
  const subLabel = subMeta
    ? lang === 'vi'
      ? subMeta.labelVi
      : subMeta.labelEn
    : cat.shortLabel;
  const displayNum = String(startIndex + safeIndex + 1).padStart(2, '0');
  const currentCounter = `${String(safeIndex + 1).padStart(2, '0')} / ${String(
    places.length
  ).padStart(2, '0')}`;

  return (
    <div
      className="mt-10 pt-8 border-t border-[#162E35]/12"
      aria-label={lang === 'vi' ? 'Thẻ Spotlight lướt từng quán' : 'Spotlight place deck'}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-5">
        <div>
          <p className="text-xs font-bold text-[#E1674C] mb-1">
            {lang === 'vi'
              ? 'Thẻ Spotlight · Lướt từng quán'
              : 'Spotlight Deck · Swipe spot by spot'}
          </p>
          <h2 className="text-xl sm:text-2xl font-extrabold text-[#141718] tracking-tight">
            {lang === 'vi' ? (
              <>
                Khám phá tiếp{' '}
                <span className="text-[#E1674C]">{places.length} địa điểm</span> nổi bật
              </>
            ) : (
              <>
                Explore{' '}
                <span className="text-[#E1674C]">{places.length} more</span> curated spots
              </>
            )}
          </h2>
        </div>

        <div className="flex items-center gap-2.5 shrink-0">
          <span
            data-testid="spotlight-counter"
            className="text-sm font-extrabold text-[#162E35] tabular-nums mr-1"
          >
            {currentCounter}
          </span>
          <button
            type="button"
            onClick={() => goStep(-1)}
            aria-label={lang === 'vi' ? 'Quán trước' : 'Previous spot'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#162E35]/14 hover:border-[#E1674C] text-[#162E35] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => goStep(1)}
            aria-label={lang === 'vi' ? 'Quán tiếp theo' : 'Next spot'}
            className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white border border-[#162E35]/14 hover:border-[#E1674C] text-[#162E35] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Swipeable Spotlight Stage */}
      <article
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goStep(1);
          if (e.key === 'ArrowLeft') goStep(-1);
        }}
        tabIndex={0}
        className="bg-white rounded-2xl border border-[#162E35]/12 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E1674C]"
      >
        <button
          type="button"
          onClick={() => onSelectPlace(activePlace)}
          aria-label={`${lang === 'vi' ? 'Mở ảnh quán' : 'Open photo for'} ${activePlace.name}`}
          className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden cursor-pointer text-left group"
        >
          <SmartImage
            src={activePlace.images[0]}
            alt={activePlace.name}
            accent={cat.color}
            loading="eager"
            className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
          />
        </button>

        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <p className="text-xs text-[#516B73] mb-2 truncate">
              <span className="font-extrabold text-[#162E35] tabular-nums mr-1.5">
                {displayNum}.
              </span>
              <span className="font-bold" style={{ color: getAccentTextColor(cat.color) }}>
                {subLabel}
              </span>
              {' · '}
              <span>{activePlace.zoneLabel}</span>
            </p>

            <button
              type="button"
              onClick={() => onSelectPlace(activePlace)}
              className="text-left cursor-pointer"
            >
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#162E35] hover:text-[#E1674C] transition-colors leading-snug mb-3">
                {activePlace.name}
              </h3>
            </button>

            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed line-clamp-4 mb-5">
              {activePlace.story}
            </p>

            <div className="space-y-1.5 text-xs sm:text-sm text-[#516B73]">
              <p className="font-semibold text-[#162E35]">
                {lang === 'vi' ? 'Món nổi bật: ' : 'Featured: '}
                {activePlace.signatureDishes.slice(0, 2).join(' · ')}
              </p>
              <p className="flex flex-wrap items-center gap-x-3 gap-y-1">
                {activePlace.hours && (
                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#E1674C] shrink-0" />
                    {activePlace.hours}
                  </span>
                )}
                <span className="truncate">{activePlace.address}</span>
              </p>
            </div>
          </div>

          <div className="pt-5 mt-6 border-t border-[#162E35]/10 flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onFocusOnMap(activePlace)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-2 text-xs sm:text-sm font-bold text-[#E1674C] hover:text-[#162E35] transition-colors cursor-pointer whitespace-nowrap"
            >
              <MapPin className="w-4 h-4 shrink-0" />
              <span>{lang === 'vi' ? 'Xem trên bản đồ' : 'View on map'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectPlace(activePlace)}
              className="inline-flex items-center gap-1.5 min-h-[44px] px-5 py-2.5 rounded-xl bg-[#141718] hover:bg-[#E1674C] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{lang === 'vi' ? 'Xem chi tiết' : 'View details'}</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>

      {/* Horizontal Quick-Swipe Strip */}
      <div
        ref={stripRef}
        role="listbox"
        aria-label={lang === 'vi' ? 'Danh sách lướt nhanh' : 'Spotlight strip'}
        className="mt-4 flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory"
      >
        {places.map((place, idx) => {
          const isCurrent = idx === safeIndex;
          const itemCat = CATEGORIES[place.category];
          const itemNum = String(startIndex + idx + 1).padStart(2, '0');
          return (
            <button
              key={place.id}
              ref={(el) => {
                itemRefs.current[idx] = el;
              }}
              type="button"
              role="option"
              aria-selected={isCurrent}
              onClick={() => setActiveIndex(idx)}
              className={`min-w-[225px] max-w-[245px] snap-start text-left p-2.5 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 shrink-0 ${
                isCurrent
                  ? 'bg-[#141718] text-white border-[#141718]'
                  : 'bg-white text-[#162E35] border-[#162E35]/12 hover:border-[#E1674C]/60'
              }`}
            >
              <SmartImage
                src={place.images[0]}
                alt={place.name}
                accent={itemCat.color}
                className="w-14 h-14 rounded-lg shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p
                  className={`text-xs font-extrabold tabular-nums mb-0.5 ${
                    isCurrent ? 'text-[#E1674C]' : 'text-[#516B73]'
                  }`}
                >
                  {itemNum}.
                </p>
                <p className="text-xs sm:text-sm font-extrabold truncate leading-snug">
                  {place.shortName}
                </p>
                <p
                  className={`text-xs truncate ${
                    isCurrent ? 'text-white/75' : 'text-[#516B73]'
                  }`}
                >
                  {place.zoneLabel}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
