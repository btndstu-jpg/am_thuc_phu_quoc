import { ArrowRight, Compass, MapPin } from 'lucide-react';
import {
  CATEGORIES,
  CULINARY_PLACES,
  CulinaryPlace,
} from '../data/phuQuocData';
import { AppLang } from '../utils/placesFilter';
import { SmartImage } from './SmartImage';

interface BrightHeroProps {
  lang: AppLang;
  onJumpToMap: () => void;
  onJumpToCatalog: () => void;
  onSelectPlace: (place: CulinaryPlace) => void;
  onFocusOnMap: (place: CulinaryPlace) => void;
}

export function BrightHero({
  lang,
  onJumpToMap,
  onJumpToCatalog,
  onSelectPlace,
  onFocusOnMap,
}: BrightHeroProps) {
  const featured = CULINARY_PLACES[0];
  const featuredCat = CATEGORIES[featured.category];

  return (
    <section className="bg-white border-b border-[#162E35]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <div className="lg:col-span-6">
            <p className="text-xs sm:text-sm font-semibold text-[#516B73] mb-3">
              <span className="text-[#42AE85] font-bold">
                {lang === 'vi' ? 'Đảo Ngọc Phú Quốc' : 'Phú Quốc Pearl Island'}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>
                {lang === 'vi'
                  ? 'Hương vị địa phương & Tư liệu Đặc khu'
                  : 'Authentic Flavors & Island Archive'}
              </span>
            </p>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#162E35] leading-[1.12] tracking-tight mb-4">
              {lang === 'vi' ? (
                <>
                  Tinh hoa <span className="text-[#42AE85]">Ẩm thực bản địa</span> Phú Quốc
                </>
              ) : (
                <>
                  Authentic <span className="text-[#42AE85]">Local Cuisine</span> of Phú Quốc
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed max-w-xl mb-6">
              {lang === 'vi'
                ? 'Từ tô bún quậy sợi tươi ép tại chỗ, bún kèn cá nhồng cốt dừa đến hủ tiếu mực, gỏi cá trích và nhịp sống làng chài đảo Ngọc.'
                : 'Explore freshly pressed bún quậy, coconut-infused bún kèn, squid noodle soup, herring salad, and coastal fishing village kitchens.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={onJumpToMap}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#42AE85] hover:bg-[#359671] text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>{lang === 'vi' ? 'Mở bản đồ ẩm thực' : 'Open food map'}</span>
              </button>

              <button
                type="button"
                onClick={onJumpToCatalog}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#F4FAF8] hover:bg-[#E4F4EE] text-[#162E35] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{lang === 'vi' ? 'Xem quán ngon, quán đẹp' : 'Browse top spots'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <p className="text-xs font-medium text-[#516B73] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{lang === 'vi' ? '4 đặc sản trứ danh' : '4 signature dishes'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'vi' ? '20 quán tuyển chọn' : '20 curated eateries'}</span>
              <span aria-hidden="true">·</span>
              <span>{lang === 'vi' ? 'Bản đồ OpenStreetMap' : 'OpenStreetMap island view'}</span>
            </p>
          </div>

          <div className="lg:col-span-6">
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
                  <p className="text-xs text-[#516B73] mb-0.5">
                    <span className="font-bold text-[#42AE85]">
                      {lang === 'vi' ? 'Đặc sản #1' : 'Local #1'}
                    </span>
                    {' · '}
                    <span>{featuredCat.shortLabel}</span>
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
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F4FAF8] hover:bg-[#E4F4EE] text-xs font-bold text-[#24A4D3] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'Định vị' : 'Map'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPlace(featured)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#162E35] hover:bg-[#23454E] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{lang === 'vi' ? 'Chi tiết' : 'Details'}</span>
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
