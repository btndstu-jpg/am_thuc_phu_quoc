import { useState } from 'react';
import { CulinaryPlace } from './data/phuQuocData';
import { Navbar } from './components/Navbar';
import { LocalCuisineFolder } from './components/LocalCuisineFolder';
import { PhuQuocIllustratedMap } from './components/PhuQuocIllustratedMap';
import { Top20Catalog } from './components/Top20Catalog';
import { PhotoGallery } from './components/PhotoGallery';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import {
  AppLang,
  FolderId,
  resolveFolderId,
} from './utils/placesFilter';

export default function App() {
  const [activeFolder, setActiveFolder] = useState<FolderId>(() =>
    typeof window !== 'undefined'
      ? resolveFolderId(window.location.hash)
      : 'ban-do-am-thuc'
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

      <PlaceDetailModal
        lang={lang}
        place={selectedPlace}
        onClose={() => setSelectedPlace(null)}
        onFocusOnMap={handleFocusOnMap}
      />
    </div>
  );
}
