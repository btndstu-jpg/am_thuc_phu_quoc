import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  LayoutPanelLeft,
  List as ListIcon,
  MapPin,
  Search,
  Shuffle,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  CulinaryPlace,
  IslandZone,
} from '../data/phuQuocData';
import { useI18n } from '../i18n/I18nContext';
import {
  PlaceSubfolderId,
  SUBFOLDER_ITEMS,
  filterPlaces,
  getBentoSlot,
  getGreatAndScenicPlaces,
  getPlaceSubfolder,
  splitBentoAndSpotlight,
} from '../utils/placesFilter';
import { SmartImage } from './SmartImage';
import { SpotlightDeck } from './SpotlightDeck';

interface Top20CatalogProps {
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function Top20Catalog({
  onSelectPlace,
  onFocusOnMap,
}: Top20CatalogProps) {
  const { dict, localizedPlaces, formatTemplate } = useI18n();
  const [query, setQuery] = useState('');
  const [activeSubfolder, setActiveSubfolder] = useState<PlaceSubfolderId>('all');
  const [activeZone, setActiveZone] = useState<IslandZone | 'all'>('all');
  const [viewMode, setViewMode] = useState<'showcase' | 'list'>('showcase');

  const allCuratedPlaces = useMemo(
    () => getGreatAndScenicPlaces(localizedPlaces),
    [localizedPlaces]
  );

  const filtered = useMemo(
    () =>
      filterPlaces(allCuratedPlaces, {
        query,
        subfolder: activeSubfolder,
        zone: activeZone,
      }),
    [allCuratedPlaces, query, activeSubfolder, activeZone]
  );

  const { bentoPlaces, spotlightPlaces } = useMemo(
    () => splitBentoAndSpotlight(filtered),
    [filtered]
  );

  const handleRandomPick = () => {
    const pool = filtered.length > 0 ? filtered : allCuratedPlaces;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) onSelectPlace(pick);
  };

  const getAccentTextColor = (color: string) =>
    color === '#98C44C' ? '#58821B' : color === '#FFCC00' ? '#AD8900' : color;

  return (
    <section className="py-12 sm:py-16 bg-[#FAF8F2] border-b border-[#162E35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-7">
          <div className="max-w-2xl min-w-0">
            <p className="text-xs font-bold text-[#E1674C] mb-2">
              {formatTemplate(dict.catalog.kickerTemplate, {
                count: filtered.length,
              })}
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold text-[#141718] leading-tight tracking-tight mb-2">
              {dict.catalog.titlePrefix}{' '}
              <span className="text-[#E1674C]">{dict.catalog.titleHighlight}</span>{' '}
              {dict.catalog.titleSuffix}
            </h1>
            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed">
              {dict.catalog.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap lg:flex-nowrap items-center gap-2 shrink-0">
            <div className="relative flex-1 sm:w-48 min-w-[170px]">
              <Search className="w-4 h-4 text-[#516B73] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={dict.catalog.searchPlaceholder}
                aria-label={dict.catalog.searchAria}
                className="w-full pl-10 pr-8 py-2 text-sm bg-white border border-[#162E35]/14 rounded-xl text-[#162E35] placeholder:text-[#516B73]/70 focus:outline-none focus:border-[#E1674C] focus:ring-2 focus:ring-[#E1674C]/20 transition-all"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label={dict.catalog.clearSearchAria}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#516B73] hover:text-[#162E35] cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={handleRandomPick}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FFCC00] hover:bg-[#f2c200] text-[#162E35] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Shuffle className="w-3.5 h-3.5" />
              <span>{dict.catalog.surprisePick}</span>
            </button>

            <div className="inline-flex items-center p-1 bg-white rounded-xl border border-[#162E35]/12">
              <button
                type="button"
                onClick={() => setViewMode('showcase')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'showcase'
                    ? 'bg-[#E1674C] text-white'
                    : 'text-[#516B73] hover:text-[#162E35]'
                }`}
              >
                <LayoutPanelLeft className="w-3.5 h-3.5" />
                <span>{dict.catalog.viewCurated}</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  viewMode === 'list'
                    ? 'bg-[#E1674C] text-white'
                    : 'text-[#516B73] hover:text-[#162E35]'
                }`}
              >
                <ListIcon className="w-3.5 h-3.5" />
                <span>{dict.catalog.viewList}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Subfolder Selector Strip */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-5 mb-7 border-b border-[#162E35]/10">
          <div
            role="tablist"
            aria-label={dict.catalog.tablistAria}
            className="flex flex-wrap items-center gap-2"
          >
            {SUBFOLDER_ITEMS.map((sub) => {
              const isActive = activeSubfolder === sub.id;
              return (
                <button
                  key={sub.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveSubfolder(sub.id)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#141718] text-white border-[#141718]'
                      : 'bg-white text-[#162E35] border-[#162E35]/14 hover:border-[#162E35]/35'
                  }`}
                >
                  {dict.catalog.subfolders[sub.id]}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <label htmlFor="catalog-zone-select" className="text-xs font-bold text-[#516B73]">
              {dict.catalog.zoneLabel}
            </label>
            <select
              id="catalog-zone-select"
              value={activeZone}
              onChange={(e) => setActiveZone(e.target.value as IslandZone | 'all')}
              className="text-xs font-bold bg-white border border-[#162E35]/14 rounded-xl px-3 py-2 text-[#162E35] focus:outline-none focus:border-[#E1674C] cursor-pointer"
            >
              <option value="all">{dict.catalog.allZones}</option>
              <option value="duong-dong">{dict.zones['duong-dong'].label}</option>
              <option value="bac-dao">{dict.zones['bac-dao'].label}</option>
              <option value="duong-to">{dict.zones['duong-to'].label}</option>
              <option value="nam-dao">{dict.zones['nam-dao'].label}</option>
            </select>
          </div>
        </div>

        {/* Empty State */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#162E35]/10 p-10 text-center">
            <p className="text-base font-extrabold text-[#162E35] mb-1">
              {dict.catalog.emptyTitle}
            </p>
            <p className="text-sm text-[#516B73] mb-5">
              {dict.catalog.emptyDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveSubfolder('all');
                setActiveZone('all');
              }}
              className="px-5 py-2.5 rounded-xl bg-[#E1674C] text-white text-sm font-bold hover:bg-[#cc553b] transition-colors cursor-pointer"
            >
              {dict.catalog.showAllBtn}
            </button>
          </div>
        ) : viewMode === 'showcase' ? (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5">
              {bentoPlaces.map((place, idx) => {
                const cat = CATEGORIES[place.category];
                const subId = getPlaceSubfolder(place);
                const subLabel = dict.catalog.subfolders[subId];
                const numText = String(idx + 1).padStart(2, '0');
                const { variant, colSpanClass } = getBentoSlot(idx, bentoPlaces.length);
                const accentText = getAccentTextColor(cat.color);

                if (variant === 'wide' || variant === 'full') {
                  return (
                    <article
                      key={place.id}
                      className={`group bg-white rounded-2xl border border-[#162E35]/10 hover:border-[#E1674C]/50 overflow-hidden grid grid-cols-1 sm:grid-cols-12 transition-colors ${colSpanClass}`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectPlace(place)}
                        className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[220px] h-full overflow-hidden cursor-pointer text-left"
                      >
                        <SmartImage
                          src={place.images[0]}
                          alt={place.name}
                          accent={cat.color}
                          loading={idx < 6 ? 'eager' : 'lazy'}
                          className="w-full h-full group-hover:scale-[1.03] transition-transform duration-500"
                        />
                      </button>

                      <div className="sm:col-span-7 p-5 sm:p-6 flex flex-col justify-between min-w-0">
                        <div>
                          <p className="text-xs text-[#516B73] mb-1.5 truncate">
                            <span className="font-extrabold text-[#162E35] tabular-nums mr-1.5">
                              {numText}.
                            </span>
                            <span className="font-bold" style={{ color: accentText }}>
                              {subLabel}
                            </span>
                            {' · '}
                            <span>{place.zoneLabel}</span>
                          </p>

                          <button
                            type="button"
                            onClick={() => onSelectPlace(place)}
                            className="text-left cursor-pointer"
                          >
                            <h2 className="text-lg sm:text-xl font-extrabold text-[#162E35] group-hover:text-[#E1674C] transition-colors leading-snug mb-2">
                              {place.name}
                            </h2>
                          </button>

                          <p className="text-sm text-[#516B73] leading-relaxed line-clamp-2 mb-3">
                            {place.summary}
                          </p>

                          <p className="text-xs font-semibold text-[#162E35] truncate mb-3">
                            {dict.catalog.featuredPrefix}
                            {place.signatureDishes[0]}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-[#162E35]/8 flex flex-wrap items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onFocusOnMap(place)}
                            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E1674C] hover:text-[#162E35] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <MapPin className="w-3.5 h-3.5 shrink-0" />
                            <span>{dict.catalog.viewOnMap}</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => onSelectPlace(place)}
                            className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#162E35] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            <span>{dict.catalog.details}</span>
                            <ArrowUpRight className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                }

                const isHero = variant === 'hero';
                return (
                  <article
                    key={place.id}
                    className={`group bg-white rounded-2xl border border-[#162E35]/10 hover:border-[#E1674C]/50 overflow-hidden flex flex-col transition-colors ${colSpanClass}`}
                  >
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place)}
                      className={`relative block w-full overflow-hidden cursor-pointer text-left ${
                        isHero
                          ? 'aspect-[16/10] lg:aspect-auto lg:flex-1 lg:min-h-[340px]'
                          : 'aspect-[16/10]'
                      }`}
                    >
                      <SmartImage
                        src={place.images[0]}
                        alt={place.name}
                        accent={cat.color}
                        loading={idx < 6 ? 'eager' : 'lazy'}
                        className="w-full h-full group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </button>

                    <div className={`${isHero ? 'p-6 sm:p-7' : 'p-4 sm:p-5'} flex flex-col justify-between min-w-0 ${isHero ? '' : 'flex-1'}`}>
                      <div>
                        <p className="text-xs text-[#516B73] mb-1.5 truncate">
                          <span className="font-extrabold text-[#162E35] tabular-nums mr-1.5">
                            {numText}.
                          </span>
                          <span className="font-bold" style={{ color: accentText }}>
                            {subLabel}
                          </span>
                          {' · '}
                          <span>{place.zoneLabel}</span>
                        </p>

                        <button
                          type="button"
                          onClick={() => onSelectPlace(place)}
                          className="text-left cursor-pointer"
                        >
                          <h2
                            className={`font-extrabold text-[#162E35] group-hover:text-[#E1674C] transition-colors leading-snug mb-2 ${
                              isHero ? 'text-xl sm:text-2xl' : 'text-base sm:text-lg'
                            }`}
                          >
                            {place.name}
                          </h2>
                        </button>

                        <p
                          className={`text-sm text-[#516B73] leading-relaxed mb-3 ${
                            isHero ? 'line-clamp-3' : 'line-clamp-2'
                          }`}
                        >
                          {isHero ? place.story : place.summary}
                        </p>

                        {isHero && (
                          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#516B73] mb-4">
                            <span className="font-semibold text-[#162E35]">
                              {dict.catalog.mustTryPrefix}
                              {place.signatureDishes.slice(0, 2).join(' · ')}
                            </span>
                            {place.hours && (
                              <span className="inline-flex items-center gap-1 tabular-nums">
                                <Clock className="w-3.5 h-3.5 text-[#E1674C] shrink-0" />
                                {place.hours}
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      <div className="pt-3 border-t border-[#162E35]/8 flex flex-wrap items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={() => onFocusOnMap(place)}
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E1674C] hover:text-[#162E35] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <MapPin className="w-3.5 h-3.5 shrink-0" />
                          <span>{dict.catalog.viewOnMap}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => onSelectPlace(place)}
                          aria-label={`${dict.catalog.detailsAriaPrefix} ${place.name}`}
                          className="inline-flex items-center gap-0.5 text-xs font-extrabold text-[#162E35] hover:text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          <span>{dict.catalog.details}</span>
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {spotlightPlaces.length > 0 && (
              <SpotlightDeck
                key={`${activeSubfolder}-${activeZone}-${query}`}
                places={spotlightPlaces}
                startIndex={bentoPlaces.length}
                onSelectPlace={onSelectPlace}
                onFocusOnMap={onFocusOnMap}
              />
            )}
          </>
        ) : (
          <div className="bg-white rounded-2xl border border-[#162E35]/10 divide-y divide-[#162E35]/8 overflow-hidden">
            {filtered.map((place, idx) => {
              const cat = CATEGORIES[place.category];
              const subId = getPlaceSubfolder(place);
              const subLabel = dict.catalog.subfolders[subId];
              const numText = String(idx + 1).padStart(2, '0');
              return (
                <div
                  key={place.id}
                  className="p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center gap-4 hover:bg-[#FFF9F7] transition-colors"
                >
                  <div className="flex items-center gap-3.5 flex-1 min-w-0">
                    <span
                      className="text-base font-extrabold tabular-nums w-7 shrink-0"
                      style={{ color: getAccentTextColor(cat.color) }}
                    >
                      {numText}.
                    </span>
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place)}
                      className="shrink-0 cursor-pointer"
                    >
                      <SmartImage
                        src={place.images[0]}
                        alt={place.name}
                        accent={cat.color}
                        className="w-16 h-12 rounded-xl"
                      />
                    </button>
                    <div className="min-w-0 flex-1">
                      <button
                        type="button"
                        onClick={() => onSelectPlace(place)}
                        className="text-left cursor-pointer max-w-full"
                      >
                        <h2 className="text-sm sm:text-base font-extrabold text-[#162E35] hover:text-[#E1674C] transition-colors truncate">
                          {place.name}
                        </h2>
                      </button>
                      <p className="text-xs text-[#516B73] mt-0.5 truncate">
                        <span>{subLabel}</span>
                        {' · '}
                        <span>{place.address}</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-end gap-2 sm:shrink-0">
                    <button
                      type="button"
                      onClick={() => onFocusOnMap(place)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold text-[#E1674C] bg-[#FFF5F2] hover:bg-[#FDE9E3] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{dict.catalog.mapShort}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectPlace(place)}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-[#FAF8F2] hover:bg-[#FDE9E3] text-[#162E35] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{dict.catalog.details}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
