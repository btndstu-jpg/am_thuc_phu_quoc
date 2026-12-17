import { useCallback, useMemo, useState } from 'react';
import { CulinaryPlace } from './data/phuQuocData';
import { I18nProvider, useI18n } from './i18n/I18nContext';
import { Navbar } from './components/Navbar';
import { LocalCuisineFolder } from './components/LocalCuisineFolder';
import { PhuQuocIllustratedMap } from './components/PhuQuocIllustratedMap';
import { Top20Catalog } from './components/Top20Catalog';
import { PhotoGallery } from './components/PhotoGallery';
import { PlaceDetailModal } from './components/PlaceDetailModal';
import { FolderId, resolveFolderId } from './utils/placesFilter';

function updateFolderHashPreservingSearch(folder: FolderId) {
  if (typeof window === 'undefined') return;
  const nextUrl = `${window.location.pathname}${window.location.search}#${folder}`;
  window.history.replaceState(null, '', nextUrl);
}

function AppContent() {
  const { placesById } = useI18n();
  const [activeFolder, setActiveFolder] = useState<FolderId>(() =>
    typeof window !== 'undefined'
      ? resolveFolderId(window.location.hash)
      : 'ban-do-am-thuc'
  );
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [focusedPlaceTarget, setFocusedPlaceTarget] = useState<{
    id: string;
    token: number;
  } | null>(null);

  const selectedPlace = useMemo(
    () => (selectedPlaceId ? placesById.get(selectedPlaceId) ?? null : null),
    [selectedPlaceId, placesById]
  );

  const focusedPlace = useMemo(() => {
    if (!focusedPlaceTarget) return null;
    const place = placesById.get(focusedPlaceTarget.id);
    return place ? { place, token: focusedPlaceTarget.token } : null;
  }, [focusedPlaceTarget, placesById]);

  const handleSelectFolder = useCallback((folder: FolderId) => {
    setActiveFolder(folder);
    updateFolderHashPreservingSearch(folder);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleSelectPlace = useCallback((place: CulinaryPlace) => {
    setSelectedPlaceId(place.id);
  }, []);

  const handleFocusOnMap = useCallback((place: CulinaryPlace) => {
    setFocusedPlaceTarget({ id: place.id, token: Date.now() });
    setActiveFolder('ban-do-am-thuc');
    updateFolderHashPreservingSearch('ban-do-am-thuc');
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  return (
    <div className="min-h-screen bg-white text-[#162E35] flex flex-col">
      <Navbar
        activeFolder={activeFolder}
        onSelectFolder={handleSelectFolder}
      />

      <main className="flex-1">
        {activeFolder === 'am-thuc-ban-dia' && (
          <LocalCuisineFolder
            onJumpToMap={() => handleSelectFolder('ban-do-am-thuc')}
            onJumpToCatalog={() => handleSelectFolder('quan-ngon-quan-dep')}
            onSelectPlace={handleSelectPlace}
            onFocusOnMap={handleFocusOnMap}
          />
        )}

        {activeFolder === 'quan-ngon-quan-dep' && (
          <Top20Catalog
            onSelectPlace={handleSelectPlace}
            onFocusOnMap={handleFocusOnMap}
          />
        )}

        {activeFolder === 'ban-do-am-thuc' && (
          <PhuQuocIllustratedMap
            focusedPlace={focusedPlace}
            onOpenDetail={handleSelectPlace}
          />
        )}

        {activeFolder === 'thu-vien-anh' && (
          <PhotoGallery
            onSelectPlace={handleSelectPlace}
            onFocusOnMap={handleFocusOnMap}
          />
        )}
      </main>

      <PlaceDetailModal
        place={selectedPlace}
        onClose={() => setSelectedPlaceId(null)}
        onFocusOnMap={handleFocusOnMap}
      />
    </div>
  );
}

export default function App() {
  return (
    <I18nProvider>
      <AppContent />
    </I18nProvider>
  );
}
