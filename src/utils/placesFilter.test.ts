import test from 'node:test';
import assert from 'node:assert/strict';
import { CULINARY_PLACES } from '../data/phuQuocData';
import {
  BENTO_LEADING_LIMIT,
  FOLDER_ITEMS,
  SUBFOLDER_ITEMS,
  buildGalleryPhotos,
  filterPlaces,
  getAdjacentSpotlightIndex,
  getBentoSlot,
  getEditorialCardLayout,
  getGreatAndScenicPlaces,
  getLocalCuisinePlaces,
  getPlaceSubfolder,
  resolveFolderId,
  splitBentoAndSpotlight,
} from './placesFilter';

test('FOLDER_ITEMS contains exact 4 requested folders without Hanh trinh and leads with Ban do am thuc', () => {
  assert.equal(FOLDER_ITEMS.length, 4);
  assert.deepEqual(
    FOLDER_ITEMS.map((f) => f.labelVi),
    ['Bản đồ ẩm thực', 'Ẩm thực bản địa', 'Quán ngon, quán đẹp', 'Thư viện ảnh']
  );
  assert.ok(!FOLDER_ITEMS.some((f) => f.labelVi.includes('Hành trình')));
});

test('SUBFOLDER_ITEMS matches the 4 requested subfolders and partitions all culinary places cleanly', () => {
  assert.deepEqual(
    SUBFOLDER_ITEMS.map((s) => s.labelVi),
    ['Tất cả địa điểm', 'Bar & cà-phê', 'Nhà hàng', 'Quán ăn địa phương']
  );

  const barCafe = filterPlaces(CULINARY_PLACES, { subfolder: 'bar-cafe' });
  const restaurants = filterPlaces(CULINARY_PLACES, { subfolder: 'nha-hang' });
  const localEateries = filterPlaces(CULINARY_PLACES, { subfolder: 'quan-an-dia-phuong' });

  assert.ok(barCafe.some((p) => p.id === 'chuon-chuon-bistro'));
  assert.ok(barCafe.some((p) => p.id === 'on-the-rocks'));
  assert.ok(restaurants.some((p) => p.id === 'quan-ra-khoi'));
  assert.ok(restaurants.some((p) => p.id === 'nha-hang-xin-chao'));
  assert.ok(localEateries.some((p) => p.id === 'bun-quay-kien-xay'));
  assert.ok(localEateries.some((p) => p.id === 'bun-ken-ut-luom'));

  assert.equal(
    barCafe.length + restaurants.length + localEateries.length,
    CULINARY_PLACES.length
  );
  assert.equal(getPlaceSubfolder(CULINARY_PLACES[0]), 'quan-an-dia-phuong');
});

test('filterPlaces filters by category, zone, and Vietnamese search query', () => {
  const dacSanDuongDong = filterPlaces(CULINARY_PLACES, {
    category: 'dac-san',
    zone: 'duong-dong',
  });
  assert.ok(dacSanDuongDong.length >= 4);
  for (const p of dacSanDuongDong) {
    assert.equal(p.category, 'dac-san');
    assert.equal(p.zone, 'duong-dong');
  }

  const bunQuay = filterPlaces(CULINARY_PLACES, { query: 'bún quậy' });
  assert.ok(bunQuay.some((p) => p.id === 'bun-quay-kien-xay'));

  const bachDang = filterPlaces(CULINARY_PLACES, { query: 'Bạch Đằng' });
  assert.ok(bachDang.length >= 1);
});

test('getLocalCuisinePlaces returns authentic Phú Quốc specialties', () => {
  const local = getLocalCuisinePlaces(CULINARY_PLACES);
  assert.ok(local.some((p) => p.id === 'bun-quay-kien-xay'));
  assert.ok(local.some((p) => p.id === 'bun-ken-ut-luom'));
  assert.ok(local.some((p) => p.id === 'hu-tieu-muc-tu-huong'));
  assert.ok(local.some((p) => p.id === 'banh-canh-ghe-quoc-anh'));
});

test('getGreatAndScenicPlaces orders ranked top spots before unranked night hubs', () => {
  const ordered = getGreatAndScenicPlaces(CULINARY_PLACES);
  assert.equal(ordered[0].id, 'bun-quay-kien-xay');
  assert.equal(ordered.length, CULINARY_PLACES.length);
});

test('buildGalleryPhotos returns deduplicated images and supports category filter', () => {
  const allPhotos = buildGalleryPhotos(CULINARY_PLACES, 'all');
  const uniqueUrls = new Set(allPhotos.map((item) => item.src));
  assert.equal(allPhotos.length, uniqueUrls.size);
  assert.ok(allPhotos.length > 20);

  const bistroPhotos = buildGalleryPhotos(CULINARY_PLACES, 'bistro-au');
  assert.ok(bistroPhotos.length >= 5);
  for (const photo of bistroPhotos) {
    assert.equal(photo.category, 'bistro-au');
  }
});

test('resolveFolderId falls back safely to ban-do-am-thuc', () => {
  assert.equal(resolveFolderId('#ban-do-am-thuc'), 'ban-do-am-thuc');
  assert.equal(resolveFolderId('thu-vien-anh'), 'thu-vien-anh');
  assert.equal(resolveFolderId('hanh-trinh'), 'ban-do-am-thuc');
  assert.equal(resolveFolderId(undefined), 'ban-do-am-thuc');
});

test('getBentoSlot produces balanced magazine spreads for full and partial groups', () => {
  // 5-item spread: hero, compact, compact, wide, wide
  assert.equal(getBentoSlot(0, 5).variant, 'hero');
  assert.equal(getBentoSlot(1, 5).variant, 'compact');
  assert.equal(getBentoSlot(2, 5).variant, 'compact');
  assert.equal(getBentoSlot(3, 5).variant, 'wide');
  assert.equal(getBentoSlot(4, 5).variant, 'wide');

  // Remainders
  assert.equal(getBentoSlot(0, 1).variant, 'full');
  assert.equal(getBentoSlot(1, 2).variant, 'wide');
  assert.equal(getBentoSlot(2, 3).variant, 'standard');
  assert.equal(getBentoSlot(3, 4).variant, 'wide');
  assert.equal(getBentoSlot(7, 8).variant, 'standard');
});

test('splitBentoAndSpotlight keeps first 2 Bento layouts (5 spots) and sends remaining to Spotlight', () => {
  const ordered = getGreatAndScenicPlaces(CULINARY_PLACES);
  const { bentoPlaces, spotlightPlaces } = splitBentoAndSpotlight(ordered);
  assert.equal(bentoPlaces.length, BENTO_LEADING_LIMIT);
  assert.equal(spotlightPlaces.length, ordered.length - BENTO_LEADING_LIMIT);
  assert.equal(spotlightPlaces[0].id, ordered[5].id);

  const fiveOnly = splitBentoAndSpotlight(ordered.slice(0, 5));
  assert.equal(fiveOnly.bentoPlaces.length, 5);
  assert.equal(fiveOnly.spotlightPlaces.length, 0);

  const allRestaurants = filterPlaces(ordered, { subfolder: 'nha-hang' });
  const restSplit = splitBentoAndSpotlight(allRestaurants);
  assert.equal(restSplit.bentoPlaces.length, BENTO_LEADING_LIMIT);
  assert.equal(restSplit.spotlightPlaces.length, allRestaurants.length - BENTO_LEADING_LIMIT);
});

test('getAdjacentSpotlightIndex wraps cleanly across bounds', () => {
  assert.equal(getAdjacentSpotlightIndex(0, 1, 18), 1);
  assert.equal(getAdjacentSpotlightIndex(0, -1, 18), 17);
  assert.equal(getAdjacentSpotlightIndex(17, 1, 18), 0);
  assert.equal(getAdjacentSpotlightIndex(0, 1, 1), 0);
  assert.equal(getAdjacentSpotlightIndex(2, 1, 0), 0);
});

test('Vinpearl, Hòn Thơm, Sunset Town, Hàm Ninh, and Bãi Sao places are added cleanly without duplicates', () => {
  const uniqueIds = new Set(CULINARY_PLACES.map((p) => p.id));
  const uniqueNames = new Set(CULINARY_PLACES.map((p) => p.name.toLowerCase()));
  assert.equal(uniqueIds.size, CULINARY_PLACES.length);
  assert.equal(uniqueNames.size, CULINARY_PLACES.length);
  assert.equal(CULINARY_PLACES.length, 64);

  // Ensure Kungfu Noodle and Draft Beer each appear strictly once (deduplicated across articles)
  assert.equal(
    CULINARY_PLACES.filter((p) => p.name.toLowerCase().includes('kungfu')).length,
    1
  );
  assert.equal(
    CULINARY_PLACES.filter((p) => p.name.toLowerCase().includes('draft beer')).length,
    1
  );

  const barCafe = filterPlaces(CULINARY_PLACES, { subfolder: 'bar-cafe' });
  const restaurants = filterPlaces(CULINARY_PLACES, { subfolder: 'nha-hang' });
  const localEateries = filterPlaces(CULINARY_PLACES, { subfolder: 'quan-an-dia-phuong' });

  assert.ok(barCafe.some((p) => p.id === 'sunset-story-ganh-dau'));
  assert.ok(barCafe.some((p) => p.id === '40six-beach-haus'));
  assert.ok(barCafe.some((p) => p.id === 'panorama-san-ga-cafe'));
  assert.ok(barCafe.some((p) => p.id === 'sun-bavaria-gastropub'));
  assert.ok(barCafe.some((p) => p.id === 'cafe-runam-sunset-town'));
  assert.ok(barCafe.some((p) => p.id === 'eric-kayser-sunset-town'));
  assert.ok(barCafe.some((p) => p.id === 'the-gangs-sunset-town'));

  assert.ok(restaurants.some((p) => p.id === 'taras-vinpearl-phu-quoc'));
  assert.ok(restaurants.some((p) => p.id === 'lagoon-bbq-sunset-town'));
  assert.ok(restaurants.some((p) => p.id === 'sorrento-restaurant-bar-sunset-town'));
  assert.ok(restaurants.some((p) => p.id === 'nha-be-thuan-kieu-2'));
  assert.ok(restaurants.some((p) => p.id === 'nha-hang-bien-xanh-ham-ninh'));
  assert.ok(restaurants.some((p) => p.id === 'long-beach-resort-restaurant'));

  assert.ok(localEateries.some((p) => p.id === 'kungfu-noodle-sunset-town'));
  assert.ok(localEateries.some((p) => p.id === 'tau-hu-di-tu-sunset-town'));
  assert.ok(localEateries.some((p) => p.id === 'nha-be-be-ghe-ham-ninh'));
  assert.ok(localEateries.some((p) => p.id === 'quan-my-lan-bai-sao'));
  assert.ok(localEateries.some((p) => p.id === 'paradiso-bai-sao'));
  assert.ok(localEateries.some((p) => p.id === 'quan-bai-sao'));
  assert.ok(localEateries.some((p) => p.id === 'quan-ai-si-bungalow-bai-sao'));

  const localCuisine = getLocalCuisinePlaces(CULINARY_PLACES);
  assert.ok(localCuisine.some((p) => p.id === 'nha-be-thuan-kieu-2'));
  assert.ok(localCuisine.some((p) => p.id === 'quan-my-lan-bai-sao'));
  assert.ok(localCuisine.some((p) => p.id === 'tau-hu-di-tu-sunset-town'));
});

test('getEditorialCardLayout alternates Featured, Editorial, and Compact cards in complete 12-col rows', () => {
  const spanValue = (colSpanClass: string) => {
    const match = colSpanClass.match(/lg:col-span-(\d+)/);
    return match ? Number(match[1]) : 0;
  };

  for (const total of [1, 2, 3, 4, 5, 6, 12, 22]) {
    const layouts = Array.from({ length: total }, (_, idx) =>
      getEditorialCardLayout(idx, total)
    );
    const sum = layouts.reduce((acc, item) => acc + spanValue(item.colSpanClass), 0);
    assert.equal(sum % 12, 0, `Total ${total} must fill exact 12-column rows`);
  }

  // For 22 items, verify all 3 archetypes appear in rhythm
  const twentyTwo = Array.from({ length: 22 }, (_, idx) =>
    getEditorialCardLayout(idx, 22)
  );
  assert.equal(twentyTwo[0].variant, 'featured');
  assert.equal(twentyTwo[1].variant, 'editorial');
  assert.equal(twentyTwo[2].variant, 'editorial');
  assert.equal(twentyTwo[3].variant, 'compact');
  assert.equal(twentyTwo[4].variant, 'compact');
  assert.equal(twentyTwo[5].variant, 'compact');
  assert.equal(twentyTwo[18].variant, 'featured');
  assert.equal(twentyTwo[21].variant, 'compact');
});
