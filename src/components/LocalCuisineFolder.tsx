import {
  CULINARY_PLACES,
  CulinaryPlace,
} from '../data/phuQuocData';
import {
  AppLang,
  getEditorialCardLayout,
  getLocalCuisinePlaces,
} from '../utils/placesFilter';
import { BrightHero } from './BrightHero';
import { LocalEditorialCard } from './LocalEditorialCard';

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

      {/* APEC 2027 Travel Magazine Local Culinary Collection */}
      <section className="py-12 sm:py-16 bg-[#FAF6EE] border-b border-[#162E35]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 mb-8 border-b border-[#162E35]/15">
            <div className="max-w-2xl">
              <p className="text-xs font-bold text-[#0D5266] mb-2">
                {lang === 'vi'
                  ? `Phú Quốc Travel Guide · ${localPlaces.length} trải nghiệm vị giác bản địa`
                  : `Phú Quốc Travel Guide · ${localPlaces.length} authentic culinary plates`}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141718] leading-tight tracking-tight">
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
            </div>

            <p className="text-sm sm:text-base text-[#4A6168] leading-relaxed max-w-md">
              {lang === 'vi'
                ? 'Những món ăn gắn liền với đời sống người dân Phú Quốc từ sáng sớm ở Dương Đông đến làng chài Rạch Vẹm.'
                : 'Iconic morning bowls, fresh herring salad, floating seafood rafts, and night street stalls loved by islanders.'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6 lg:gap-8">
            {localPlaces.map((place, idx) => {
              const layout = getEditorialCardLayout(idx, localPlaces.length);
              return (
                <LocalEditorialCard
                  key={place.id}
                  place={place}
                  index={idx}
                  variant={layout.variant}
                  mirrored={layout.mirrored}
                  colSpanClass={layout.colSpanClass}
                  lang={lang}
                  onSelectPlace={onSelectPlace}
                  onFocusOnMap={onFocusOnMap}
                />
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
