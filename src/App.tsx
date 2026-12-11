import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CulinaryPlace } from './data/phuQuocData';
import { Navbar } from './components/Navbar';
import { LocalCuisineFolder } from './components/LocalCuisineFolder';
import { PhuQuocIllustratedMap } from './components/PhuQuocIllustratedMap';
import { Top20Catalog } from './components/Top20Catalog';
import { PhotoGallery } from './components/PhotoGallery';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import {
  AppLang,
  FOLDER_ITEMS,
  FolderId,
  resolveFolderId,
} from './utils/placesFilter';

export default function App() {
  const [activeFolder, setActiveFolder] = useState<FolderId>(() =>
    typeof window !== 'undefined'
      ? resolveFolderId(window.location.hash)
      : 'am-thuc-ban-dia'
  );
  const [lang, setLang] = useState<AppLang>('vi');
  const [selectedPlace, setSelectedPlace] = useState<CulinaryPlace | null>(null);
  const [focusedPlace, setFocusedPlace] = useState<CulinaryPlace | null>(null);

  const handleSelectFolder = (folder: FolderId) => {
    setActiveFolder(folder);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${folder}`);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFocusOnMap = (place: CulinaryPlace) => {
    setFocusedPlace({ ...place });
    setActiveFolder('ban-do-am-thuc');
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', '#ban-do-am-thuc');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-[#162E35] flex flex-col">
      <Navbar
        activeFolder={activeFolder}
        lang={lang}
        onSelectFolder={handleSelectFolder}
        onToggleLang={() => setLang((prev) => (prev === 'vi' ? 'en' : 'vi'))}
      />

      <main className="flex-1">
        {activeFolder === 'am-thuc-ban-dia' && (
          <LocalCuisineFolder
            lang={lang}
            onJumpToMap={() => handleSelectFolder('ban-do-am-thuc')}
            onJumpToCatalog={() => handleSelectFolder('quan-ngon-quan-dep')}
            onSelectPlace={setSelectedPlace}
            onFocusOnMap={handleFocusOnMap}
          />
        )}

        {activeFolder === 'quan-ngon-quan-dep' && (
          <Top20Catalog
            lang={lang}
            onSelectPlace={setSelectedPlace}
            onFocusOnMap={handleFocusOnMap}
          />
        )}

        {activeFolder === 'ban-do-am-thuc' && (
          <PhuQuocIllustratedMap
            lang={lang}
            focusedPlace={focusedPlace}
            onOpenDetail={setSelectedPlace}
          />
        )}

        {activeFolder === 'thu-vien-anh' && (
          <PhotoGallery
            lang={lang}
            onSelectPlace={setSelectedPlace}
            onFocusOnMap={handleFocusOnMap}
          />
        )}
      </main>

      <footer className="bg-[#FAF8F2] text-[#516B73]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-8 border-b border-[#162E35]/10">
            <div>
              <p className="text-base font-extrabold text-[#162E35] tracking-tight mb-1">
                {lang === 'vi' ? 'Ẩm Thực Phú Quốc' : 'Phú Quốc Culinary'}
              </p>
              <p className="text-xs sm:text-sm text-[#516B73]">
                {lang === 'vi'
                  ? 'Bản đồ tương tác từ OpenStreetMap · Tư liệu Visit Phú Quốc & Đặc khu Phú Quốc.'
                  : 'Interactive OpenStreetMap island map · Curated from Visit Phú Quốc & Phú Quốc Portal.'}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium">
              <a
                href="https://visitphuquoc.com.vn/vi/an-uong-phu-quoc"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#42AE85] transition-colors"
              >
                <span>Visit Phú Quốc</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://phuquoc.angiang.gov.vn/top-20-quan-an-ngon-phu-quoc-cuc-hut-khach"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#E1674C] transition-colors"
              >
                <span>Top 20 Đặc khu Phú Quốc</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href="https://www.openstreetmap.org/relation/12033833"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-[#24A4D3] transition-colors"
              >
                <span>OpenStreetMap</span>
                <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
              </a>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#516B73]">
            <p>© 2026 Cẩm nang Ẩm Thực Phú Quốc.</p>
            <div className="flex flex-wrap items-center gap-5 font-medium">
              {FOLDER_ITEMS.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelectFolder(item.id)}
                  className={`transition-colors cursor-pointer ${
                    activeFolder === item.id
                      ? 'font-bold text-[#42AE85]'
                      : 'hover:text-[#162E35]'
                  }`}
                >
                  {lang === 'vi' ? item.labelVi : item.labelEn}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <PlaceDetailModal
        lang={lang}
        place={selectedPlace}
        onClose={() => setSelectedPlace(null)}
        onFocusOnMap={handleFocusOnMap}
      />
    </div>
  );
}
