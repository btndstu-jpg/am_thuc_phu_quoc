import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import { CATEGORIES, CulinaryPlace } from '../data/phuQuocData';
import { AppLang, EditorialCardVariant } from '../utils/placesFilter';
import { SmartImage } from './SmartImage';

interface LocalEditorialCardProps {
  place: CulinaryPlace;
  index: number;
  variant: EditorialCardVariant;
  mirrored: boolean;
  colSpanClass: string;
  lang: AppLang;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function LocalEditorialCard({
  place,
  index,
  variant,
  mirrored,
  colSpanClass,
  lang,
  onSelectPlace,
  onFocusOnMap,
}: LocalEditorialCardProps) {
  const cat = CATEGORIES[place.category];
  const numberLabel = String(index + 1).padStart(2, '0');

  if (variant === 'featured') {
    return (
      <article
        data-card-variant="featured"
        className={`${colSpanClass} group relative`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
          {/* Dominant Cinematic Photography Layer */}
          <div
            className={`lg:col-span-8 relative overflow-hidden border border-[#162E35]/15 bg-[#EFE7D6] ${
              mirrored ? 'lg:order-2' : 'lg:order-1'
            }`}
          >
            <button
              type="button"
              onClick={() => onSelectPlace(place)}
              aria-label={`${lang === 'vi' ? 'Xem hồ sơ' : 'Open feature'} ${place.name}`}
              className="relative block w-full aspect-[16/10] lg:aspect-[16/9] min-h-[260px] lg:min-h-[420px] overflow-hidden cursor-pointer text-left"
            >
              <SmartImage
                src={place.images[0]}
                alt={place.name}
                accent={cat.color}
                loading={index < 2 ? 'eager' : 'lazy'}
                className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0D2129]/85 via-[#0D2129]/35 to-transparent"
              />
            </button>

            {/* Editorial Folio Index + Desktop Reveal Address Strip */}
            <div
              className={`pointer-events-none absolute bottom-4 sm:bottom-6 inset-x-5 sm:inset-x-7 flex items-end justify-between gap-4 ${
                mirrored
                  ? 'lg:pl-24 lg:flex-row-reverse'
                  : 'lg:pr-24'
              }`}
            >
              <div className={`text-white ${mirrored ? 'lg:text-right' : ''}`}>
                <p className="text-xs font-semibold tracking-wide text-[#EFE7D6] mb-1">
                  {lang === 'vi' ? 'Điểm nhấn bản địa' : 'Local Highlight'}
                  {' · '}
                  {place.zoneLabel}
                </p>
                <span className="block text-4xl sm:text-5xl font-extrabold leading-none tracking-tight text-white/95 tabular-nums">
                  {numberLabel}
                </span>
              </div>

              <p
                className={`hidden sm:block max-w-xs text-xs text-white/90 leading-snug lg:opacity-0 lg:translate-y-1 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-200 ${
                  mirrored ? 'text-right lg:text-left' : 'text-right'
                }`}
              >
                {place.address}
              </p>
            </div>
          </div>

          {/* Overlapping Cream-Sand Editorial Sheet */}
          <div
            className={`lg:col-span-4 relative z-10 bg-[#FFFFFF] border border-[#162E35]/15 p-6 sm:p-7 lg:p-8 flex flex-col justify-between transition-transform duration-300 ${
              mirrored
                ? 'lg:order-1 lg:-mr-14 lg:my-6'
                : 'lg:order-2 lg:-ml-14 lg:my-6'
            }`}
          >
            <div>
              <div className="flex items-center justify-between gap-3 pb-3 mb-4 border-b border-[#E4D8BE]">
                <p className="text-xs font-bold text-[#0D5266] truncate">
                  {cat.shortLabel}
                  <span className="text-[#516B73] font-medium">
                    {' · '}
                    {place.zoneLabel}
                  </span>
                </p>
                <span className="text-xs font-extrabold text-[#E1674C] tabular-nums shrink-0">
                  No. {numberLabel}
                </span>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlace(place)}
                className="text-left cursor-pointer block w-full"
              >
                <h3 className="text-2xl sm:text-[28px] font-extrabold text-[#141718] group-hover:text-[#E1674C] transition-colors leading-[1.2] tracking-tight mb-3">
                  {place.name}
                </h3>
              </button>

              <p className="text-sm sm:text-[15px] text-[#4A6168] leading-relaxed mb-5">
                {place.summary}
              </p>

              <div className="bg-[#FAF5E8] border border-[#E4D8BE] px-4 py-3 space-y-1.5 mb-5">
                <p className="text-xs sm:text-sm font-semibold text-[#162E35] leading-snug">
                  <span className="text-[#E1674C] font-bold">
                    {lang === 'vi' ? 'Nên thử: ' : 'Try: '}
                  </span>
                  {place.signatureDishes[0]}
                </p>
                {place.hours && (
                  <p className="inline-flex items-center gap-1.5 text-xs text-[#516B73] tabular-nums">
                    <Clock className="w-3.5 h-3.5 text-[#0D5266] shrink-0" />
                    <span>{place.hours}</span>
                  </p>
                )}
              </div>

              <p className="sm:hidden text-xs text-[#516B73] mb-4 leading-relaxed">
                {place.address}
              </p>
            </div>

            <div className="pt-4 border-t border-[#162E35]/12 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => onFocusOnMap(place)}
                className="inline-flex items-center gap-1.5 py-2 text-xs font-bold text-[#0D5266] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'vi' ? 'Xem trên bản đồ' : 'Show on map'}</span>
              </button>

              <button
                type="button"
                onClick={() => onSelectPlace(place)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#162E35] hover:bg-[#E1674C] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (variant === 'editorial') {
    return (
      <article
        data-card-variant="editorial"
        className={`${colSpanClass} group bg-white border border-[#162E35]/14 hover:border-[#0D5266]/55 transition-colors grid grid-cols-1 sm:grid-cols-12 items-stretch overflow-hidden`}
      >
        {/* Asymmetric Media Split */}
        <div
          className={`sm:col-span-6 relative min-h-[240px] sm:min-h-[310px] overflow-hidden bg-[#EFE7D6] ${
            mirrored ? 'sm:order-2' : 'sm:order-1'
          }`}
        >
          <button
            type="button"
            onClick={() => onSelectPlace(place)}
            aria-label={`${lang === 'vi' ? 'Xem ảnh và thông tin' : 'Inspect'} ${place.name}`}
            className="block w-full h-full cursor-pointer text-left"
          >
            <SmartImage
              src={place.images[0]}
              alt={place.name}
              accent={cat.color}
              loading={index < 6 ? 'eager' : 'lazy'}
              className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0D2129]/75 via-[#0D2129]/25 to-transparent"
            />
          </button>

          <span className="pointer-events-none absolute top-0 left-0 bg-[#FAF6EC] border-b border-r border-[#162E35]/14 px-3 py-1.5 text-sm font-extrabold text-[#162E35] tabular-nums">
            {numberLabel}
          </span>

          <p className="pointer-events-none absolute bottom-3 inset-x-3 text-xs text-white/95 line-clamp-1 sm:opacity-0 sm:translate-y-1 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-200">
            {place.address}
          </p>
        </div>

        {/* Editorial Typographic Column */}
        <div
          className={`sm:col-span-6 p-5 sm:p-6 flex flex-col justify-between bg-[#FFFEFA] min-w-0 ${
            mirrored ? 'sm:order-1' : 'sm:order-2'
          }`}
        >
          <div>
            <p className="text-xs font-bold text-[#0D5266] mb-2 truncate">
              <span>{cat.shortLabel}</span>
              <span className="text-[#516B73] font-medium">
                {' · '}
                {place.zoneLabel}
              </span>
            </p>

            <button
              type="button"
              onClick={() => onSelectPlace(place)}
              className="text-left cursor-pointer block w-full"
            >
              <h3 className="text-xl font-extrabold text-[#141718] group-hover:text-[#E1674C] transition-colors leading-snug mb-2.5">
                {place.name}
              </h3>
            </button>

            <p className="text-sm text-[#4A6168] leading-relaxed line-clamp-3 mb-4">
              {place.summary}
            </p>

            <div className="pt-3 border-t border-[#E4D8BE] text-xs space-y-1.5 mb-4">
              <p className="font-semibold text-[#162E35] leading-snug">
                <span className="text-[#E1674C] font-bold">
                  {lang === 'vi' ? 'Nên thử: ' : 'Try: '}
                </span>
                {place.signatureDishes[0]}
              </p>
              {place.hours && (
                <p className="inline-flex items-center gap-1.5 text-[#516B73] tabular-nums">
                  <Clock className="w-3.5 h-3.5 text-[#0D5266] shrink-0" />
                  <span>{place.hours}</span>
                </p>
              )}
            </div>
          </div>

          <div className="pt-3 border-t border-[#162E35]/10 flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onFocusOnMap(place)}
              className="inline-flex items-center gap-1.5 py-1.5 text-xs font-bold text-[#0D5266] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <MapPin className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'vi' ? 'Xem trên bản đồ' : 'Show on map'}</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectPlace(place)}
              className="inline-flex items-center gap-1 py-1.5 text-xs font-extrabold text-[#141718] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </article>
    );
  }

  // COMPACT CARD
  return (
    <article
      data-card-variant="compact"
      className={`${colSpanClass} group bg-white border border-[#162E35]/14 hover:border-[#E1674C]/65 transition-colors flex flex-col justify-between overflow-hidden`}
    >
      <div>
        <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#EFE7D6]">
          <button
            type="button"
            onClick={() => onSelectPlace(place)}
            aria-label={`${lang === 'vi' ? 'Xem ảnh và thông tin' : 'Inspect'} ${place.name}`}
            className="block w-full h-full cursor-pointer text-left"
          >
            <SmartImage
              src={place.images[0]}
              alt={place.name}
              accent={cat.color}
              loading={index < 8 ? 'eager' : 'lazy'}
              className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500 ease-out"
            />
          </button>

          <span className="pointer-events-none absolute top-0 left-0 bg-[#FAF6EC] border-b border-r border-[#162E35]/14 px-2.5 py-1 text-xs font-extrabold text-[#162E35] tabular-nums">
            {numberLabel}
          </span>
        </div>

        <div className="p-5 pb-4">
          <p className="text-xs font-bold text-[#0D5266] mb-1.5 truncate">
            <span>{cat.shortLabel}</span>
            <span className="text-[#516B73] font-medium">
              {' · '}
              {place.zoneLabel}
            </span>
          </p>

          <button
            type="button"
            onClick={() => onSelectPlace(place)}
            className="text-left cursor-pointer block w-full"
          >
            <h3 className="text-lg font-extrabold text-[#141718] group-hover:text-[#E1674C] transition-colors leading-snug mb-2">
              {place.name}
            </h3>
          </button>

          <p className="text-sm text-[#4A6168] leading-relaxed line-clamp-2 mb-3">
            {place.summary}
          </p>

          <div className="text-xs space-y-1">
            <p className="font-semibold text-[#162E35] truncate">
              <span className="text-[#E1674C] font-bold">
                {lang === 'vi' ? 'Nên thử: ' : 'Try: '}
              </span>
              {place.signatureDishes[0]}
            </p>
            {place.hours && (
              <p className="inline-flex items-center gap-1.5 text-[#516B73] tabular-nums">
                <Clock className="w-3.5 h-3.5 text-[#0D5266] shrink-0" />
                <span>{place.hours}</span>
              </p>
            )}
          </div>
        </div>
      </div>

      <div className="px-5 py-3.5 border-t border-[#E4D8BE] bg-[#FAF6EC]/50 flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => onFocusOnMap(place)}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0D5266] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <MapPin className="w-3.5 h-3.5 shrink-0" />
          <span>{lang === 'vi' ? 'Xem trên bản đồ' : 'Show on map'}</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectPlace(place)}
          className="inline-flex items-center gap-1 text-xs font-extrabold text-[#141718] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </article>
  );
}
