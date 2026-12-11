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
              <span className="text-[#E1674C] font-bold">
                {lang === 'vi' ? 'Đảo Ngọc Phú Quốc' : 'Phú Quốc Pearl Island'}
              </span>
              <span aria-hidden="true" className="mx-2">·</span>
              <span>
                {lang === 'vi'
                  ? 'Hương vị địa phương & Tư liệu Đặc khu'
                  : 'Authentic Flavors & Island Archive'}
              </span>
            </p>

            <h1 className="text-3xl sm:text-5xl font-extrabold text-[#141718] leading-[1.12] tracking-tight mb-4">
              {lang === 'vi' ? (
                <>
                  Ẩm thực <span className="text-[#E1674C]">bản địa</span>
                </>
              ) : (
                <>
                  Local <span className="text-[#E1674C]">Cuisine</span>
                </>
              )}
            </h1>

            <p className="text-sm sm:text-base text-[#516B73] leading-relaxed max-w-xl mb-6">
              {lang === 'vi'
                ? 'Ẩm thực Phú Quốc hấp dẫn du khách bởi những món ăn mang đậm hương vị biển đảo, từ bún quậy với sợi bún tươi ép tại chỗ, bún kèn cá nhồng béo thơm vị cốt dừa đến hủ tiếu mực, gỏi cá trích. Mỗi món ăn không chỉ mang hương vị riêng mà còn góp phần tạo nên bản sắc ẩm thực đặc trưng, gắn liền với đời sống của người dân làng chài trên đảo Ngọc.'
                : 'Phú Quốc cuisine captivates travelers with authentic island-sea flavors, from bún quậy with freshly pressed noodles and creamy coconut bún kèn to squid noodle soup and fresh herring salad. Each dish carries its own distinct taste and shapes a signature culinary heritage woven into fishing-village life across the Pearl Island.'}
            </p>

            <div className="flex flex-wrap items-center gap-3 mb-6">
              <button
                type="button"
                onClick={onJumpToMap}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#E1674C] hover:bg-[#cc553b] text-white font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>{lang === 'vi' ? 'Mở bản đồ ẩm thực' : 'Open food map'}</span>
              </button>

              <button
                type="button"
                onClick={onJumpToCatalog}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FFF5F2] hover:bg-[#FDE9E3] text-[#162E35] font-bold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{lang === 'vi' ? 'Xem quán ngon, quán đẹp' : 'Browse top spots'}</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>

            <p className="text-xs font-medium text-[#516B73] flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>{lang === 'vi' ? '4 đặc sản trứ danh' : '4 signature dishes'}</span>
              <span aria-hidden="true">·</span>
              <span>
                {lang === 'vi'
                  ? `${CULINARY_PLACES.length} điểm tuyển chọn`
                  : `${CULINARY_PLACES.length} curated spots`}
              </span>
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
                    <span className="font-bold text-[#E1674C]">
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
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FFF5F2] hover:bg-[#FDE9E3] text-xs font-bold text-[#E1674C] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{lang === 'vi' ? 'Định vị' : 'Map'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectPlace(featured)}
                    className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-[#162E35] hover:bg-[#E1674C] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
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
