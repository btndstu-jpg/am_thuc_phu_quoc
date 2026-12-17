import { ArrowRight, Compass, MapPin } from 'lucide-react';
import { CATEGORIES, CulinaryPlace } from '../data/phuQuocData';
import { useI18n } from '../i18n/I18nContext';
import { SmartImage } from './SmartImage';

interface BrightHeroProps {
  onJumpToMap: () => void;
  onJumpToCatalog: () => void;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function BrightHero({
  onJumpToMap,
  onJumpToCatalog,
  onSelectPlace,
  onFocusOnMap,
}: BrightHeroProps) {
  const { dict, localizedPlaces, formatTemplate } = useI18n();
  const featured = localizedPlaces[0];
  const featuredCat = CATEGORIES[featured.category];
  const featuredCatTr = dict.categories[featured.category];

  return (
    <section className="bg-white border-b border-[#162E35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6 min-w-0">
            <p className="text-xs sm:text-sm font-semibold text-[#516B73] mb-3">
              <span className="text-[#E1674C] font-bold">
                {dict.hero.islandBadge}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>{dict.hero.archiveTag}</span>
            </p>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#141718] leading-[1.12] tracking-tight mb-4">
              {dict.hero.titlePrefix}{' '}
              <span className="text-[#E1674C]">{dict.hero.titleHighlight}</span>
            </h1>

            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed max-w-xl mb-6">
              {dict.hero.description}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={onJumpToMap}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E1674C] hover:bg-[#cc553b] text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>{dict.hero.ctaMap}</span>
              </button>

              <button
                type="button"
                onClick={onJumpToCatalog}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFF5F2] hover:bg-[#FDE9E3] text-[#162E35] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{dict.hero.ctaCatalog}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <p className="text-xs font-medium text-[#516B73] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{dict.hero.statDishes}</span>
              <span aria-hidden="true">·</span>
              <span>
                {formatTemplate(dict.hero.statSpotsTemplate, {
                  count: localizedPlaces.length,
                })}
              </span>
              <span aria-hidden="true">·</span>
              <span>{dict.hero.statOsm}</span>
            </p>
          </div>

          <div className="lg:col-span-6 min-w-0">
            <article className="rounded-2xl border border-[#162E35]/10 bg-white overflow-hidden">
              <button
                type="button"
                onClick={() => onSelectPlace(featured)}
                className="group relative block aspect-[16/10] w-full overflow-hidden cursor-pointer text-left"
              >
                <SmartImage
                  src={featured.images[0]}
                  alt={featured.name}
                  loading="eager"
                  accent={featuredCat.color}
                  className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                />
              </button>

              <div className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-xs text-[#516B73] mb-0.5 truncate">
                    <span className="font-bold text-[#E1674C]">
                      {dict.hero.featuredBadge}
                    </span>
                    {' · '}
                    <span>{featuredCatTr.shortLabel}</span>
                    {' · '}
                    <span>{featured.zoneLabel}</span>
                  </p>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#162E35] truncate">
                    {featured.name}
                  </h2>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onFocusOnMap(featured)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF5F2] hover:bg-[#FDE9E3] text-xs font-bold text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{dict.hero.mapBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPlace(featured)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#162E35] hover:bg-[#E1674C] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{dict.hero.detailsBtn}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
