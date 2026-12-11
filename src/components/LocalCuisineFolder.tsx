import { ArrowUpRight, Clock, MapPin } from 'lucide-react';
import {
  CATEGORIES,
  CULINARY_PLACES,
  CulinaryPlace,
} from '../data/phuQuocData';
import { AppLang, getLocalCuisinePlaces } from '../utils/placesFilter';
import { BrightHero } from './BrightHero';
import { SmartImage } from './SmartImage';

interface LocalCuisineFolderProps {
  lang: AppLang;
  onJumpToMap: () => void;
  onJumpToCatalog: () => void;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function LocalCuisineFolder({
  lang,
  onJumpToMap,
  onJumpToCatalog,
  onSelectPlace,
  onFocusOnMap,
}: LocalCuisineFolderProps) {
  const localPlaces = getLocalCuisinePlaces(CULINARY_PLACES).filter(
    (p) => p.id !== CULINARY_PLACES[0].id
  );

  return (
    <div>
      <BrightHero
        lang={lang}
        onJumpToMap={onJumpToMap}
        onJumpToCatalog={onJumpToCatalog}
        onSelectPlace={onSelectPlace}
        onFocusOnMap={onFocusOnMap}
      />

      {/* Signature Local Specialties */}
      <section className="py-12 sm:py-16 bg-[#FAF8F2] border-b border-[#162E35]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-bold text-[#E1674C] mb-1.5">
              {lang === 'vi'
                ? 'Bản sắc Đảo Ngọc · Món ngon địa phương'
                : 'Island Heritage · Authentic Local Plates'}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#141718] tracking-tight mb-2">
              {lang === 'vi' ? (
                <>
                  Món ăn <span className="text-[#E1674C]">bản địa</span> nhất định phải thử
                </>
              ) : (
                <>
                  Signature <span className="text-[#E1674C]">Local Dishes</span> of Phú Quốc
                </>
              )}
            </h2>
            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed">
              {lang === 'vi'
                ? 'Những món ăn gắn liền với đời sống người dân Phú Quốc từ sáng sớm ở Dương Đông đến làng chài Rạch Vẹm.'
                : 'Iconic morning bowls, fresh herring salad, floating seafood rafts, and night street stalls loved by islanders.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {localPlaces.map((place, idx) => {
              const cat = CATEGORIES[place.category];
              return (
                <article
                  key={place.id}
                  className="group bg-white rounded-2xl border border-[#162E35]/10 hover:border-[#E1674C]/50 overflow-hidden flex flex-col transition-colors"
                >
                  <button
                    type="button"
                    onClick={() => onSelectPlace(place)}
                    className="relative block aspect-[16/10] w-full overflow-hidden cursor-pointer text-left"
                  >
                    <SmartImage
                      src={place.images[0]}
                      alt={place.name}
                      accent={cat.color}
                      loading={idx < 6 ? 'eager' : 'lazy'}
                      className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </button>

                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <p className="text-xs text-[#516B73] mb-1.5 truncate">
                        <span className="font-extrabold text-[#E1674C] tabular-nums mr-1">
                          {String(idx + 1).padStart(2, '0')}.
                        </span>
                        <span className="font-bold text-[#162E35]">{cat.shortLabel}</span>
                        {' · '}
                        <span>{place.zoneLabel}</span>
                      </p>

                      <button
                        type="button"
                        onClick={() => onSelectPlace(place)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="text-lg font-extrabold text-[#162E35] group-hover:text-[#E1674C] transition-colors leading-snug mb-2">
                          {place.name}
                        </h3>
                      </button>

                      <p className="text-sm text-[#516B73] leading-relaxed line-clamp-2 mb-3">
                        {place.summary}
                      </p>

                      <div className="text-xs text-[#516B73] space-y-1 mb-4">
                        <p className="font-semibold text-[#162E35] truncate">
                          {lang === 'vi' ? 'Nên thử: ' : 'Try: '}
                          {place.signatureDishes[0]}
                        </p>
                        {place.hours && (
                          <p className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="w-3.5 h-3.5 text-[#E1674C] shrink-0" />
                            <span>{place.hours}</span>
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="pt-3.5 border-t border-[#162E35]/8 flex items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onFocusOnMap(place)}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E1674C] hover:text-[#162E35] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span>{lang === 'vi' ? 'Xem trên bản đồ' : 'Show on map'}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => onSelectPlace(place)}
                        className="inline-flex items-center gap-1 text-xs font-extrabold text-[#162E35] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
