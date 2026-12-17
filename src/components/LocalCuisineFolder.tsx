import { useMemo } from 'react';
import { CulinaryPlace } from '../data/phuQuocData';
import { useI18n } from '../i18n/I18nContext';
import {
  getEditorialCardLayout,
  getLocalCuisinePlaces,
} from '../utils/placesFilter';
import { BrightHero } from './BrightHero';
import { LocalEditorialCard } from './LocalEditorialCard';

interface LocalCuisineFolderProps {
  onJumpToMap: () => void;
  onJumpToCatalog: () => void;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function LocalCuisineFolder({
  onJumpToMap,
  onJumpToCatalog,
  onSelectPlace,
  onFocusOnMap,
}: LocalCuisineFolderProps) {
  const { dict, localizedPlaces, formatTemplate } = useI18n();

  const localPlaces = useMemo(
    () =>
      getLocalCuisinePlaces(localizedPlaces).filter(
        (p) => p.id !== localizedPlaces[0]?.id
      ),
    [localizedPlaces]
  );

  return (
    <div>
      <BrightHero
        onJumpToMap={onJumpToMap}
        onJumpToCatalog={onJumpToCatalog}
        onSelectPlace={onSelectPlace}
        onFocusOnMap={onFocusOnMap}
      />

      {/* APEC 2027 Travel Magazine Local Culinary Collection */}
      <section className="py-12 sm:py-16 bg-[#FAF6EE] border-b border-[#162E35]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-8 mb-8 border-b border-[#162E35]/15">
            <div className="max-w-2xl min-w-0">
              <p className="text-xs font-bold text-[#0D5266] mb-2">
                {formatTemplate(dict.localCuisine.kickerTemplate, {
                  count: localPlaces.length,
                })}
              </p>
              <h2 className="text-2xl sm:text-4xl font-extrabold text-[#141718] leading-tight tracking-tight">
                {dict.localCuisine.titlePrefix}{' '}
                <span className="text-[#E1674C]">
                  {dict.localCuisine.titleHighlight}
                </span>{' '}
                {dict.localCuisine.titleSuffix}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#4A6168] leading-relaxed max-w-md">
              {dict.localCuisine.subtitle}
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
