export type CulinaryCategory =
  | 'dac-san'
  | 'hai-san'
  | 'nuong-lau'
  | 'bistro-au'
  | 'chay-xanh'
  | 'cho-dem';

export type IslandZone = 'bac-dao' | 'duong-dong' | 'duong-to' | 'nam-dao';

export interface CategoryMeta {
  id: CulinaryCategory;
  label: string;
  shortLabel: string;
  color: string;
  textOnColor: string;
  description: string;
}

export interface ZoneMeta {
  id: IslandZone;
  label: string;
  subtitle: string;
  center: [number, number];
  zoom: number;
}

export interface CulinaryPlace {
  id: string;
  rank?: number;
  name: string;
  shortName: string;
  category: CulinaryCategory;
  zone: IslandZone;
  zoneLabel: string;
  timeOfDay: 'sang' | 'trua' | 'hoang-hon' | 'dem';
  address: string;
  branches?: string[];
  hours?: string;
  summary: string;
  story: string;
  signatureDishes: string[];
  images: string[];
  imageCredit?: string;
  lat: number;
  lng: number;
  source:
    | 'angiang-gov'
    | 'visit-phu-quoc'
    | 'vinpearl'
    | 'sun-paradise'
    | 'phuquoctrip'
    | 'sunworld';
  isHub?: boolean;
}

export interface StoryChapter {
  id: 'sang' | 'trua' | 'hoang-hon' | 'dem';
  index: string;
  timeRange: string;
  title: string;
  subtitle: string;
  accent: string;
  textOnAccent: string;
  narrative: string;
  quote: string;
  heroImage: string;
  heroCaption: string;
  featuredPlaceIds: string[];
}

export interface EditorialStory {
  id: string;
  kicker: string;
  title: string;
  excerpt: string;
  fullText: string[];
  highlights: string[];
  image: string;
  accent: string;
  relatedPlaceId?: string;
  sourceUrl: string;
}

export interface CuratedTour {
  id: string;
  title: string;
  duration: string;
  description: string;
  accent: string;
  placeIds: string[];
}

export const HERO_MEDIA = {
  image:
    'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/243/image-thumb__243__1980_jpg/food.e9ce2f58.jpg',
  alt: 'Ẩm thực đặc sắc Phú Quốc — nguồn Visit Phú Quốc',
  buffetImage:
    'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/240/image-thumb__240__720_jpg/buffet-hon-thom%202.36e56109.jpg',
};

export const CATEGORIES: Record<CulinaryCategory, CategoryMeta> = {
  'dac-san': {
    id: 'dac-san',
    label: 'Đặc sản bản địa',
    shortLabel: 'Đặc sản',
    color: '#42AE85',
    textOnColor: '#FFFFFF',
    description: 'Bún quậy, bún kèn, bánh canh ghẹ, hủ tiếu mực đậm hồn đảo Ngọc.',
  },
  'hai-san': {
    id: 'hai-san',
    label: 'Hải sản & Làng chài',
    shortLabel: 'Hải sản',
    color: '#24A4D3',
    textOnColor: '#FFFFFF',
    description: 'Hải sản đánh bắt trong ngày, nhà bè trên biển và gỏi cá trích trứ danh.',
  },
  'nuong-lau': {
    id: 'nuong-lau',
    label: 'Nướng, Lẩu & Quán đêm',
    shortLabel: 'Nướng & Lẩu',
    color: '#E1674C',
    textOnColor: '#FFFFFF',
    description: 'Lẩu dê, BBQ nướng, quán nhậu bình dân và tiệc lửa trại ven biển.',
  },
  'bistro-au': {
    id: 'bistro-au',
    label: 'Âu – Á, Bistro & Skybar',
    shortLabel: 'Bistro & Âu',
    color: '#AB69CE',
    textOnColor: '#FFFFFF',
    description: 'Pizza cá trích sáng tạo, không gian ngắm hoàng hôn và skybar toàn cảnh.',
  },
  'chay-xanh': {
    id: 'chay-xanh',
    label: 'Ẩm thực Xanh & Chay',
    shortLabel: 'Xanh & Chay',
    color: '#98C44C',
    textOnColor: '#142126',
    description: 'Nguyên liệu tự trồng dưới tán rừng và ẩm thực chay thuần Việt tinh tế.',
  },
  'cho-dem': {
    id: 'cho-dem',
    label: 'Chợ đêm & Sunset Town',
    shortLabel: 'Chợ đêm',
    color: '#FFCC00',
    textOnColor: '#142126',
    description: 'Thiên đường ẩm thực đêm, phố biển rực rỡ và trải nghiệm pháo hoa đại dương.',
  },
};

export const ZONES: Record<IslandZone, ZoneMeta> = {
  'bac-dao': {
    id: 'bac-dao',
    label: 'Bắc Đảo',
    subtitle: 'Gành Dầu · Rạch Vẹm · Cửa Cạn · Cửa Dương',
    center: [10.334, 103.892],
    zoom: 12,
  },
  'duong-dong': {
    id: 'duong-dong',
    label: 'Trung tâm Dương Đông',
    subtitle: 'Trái tim ẩm thực · 15 địa chỉ trứ danh',
    center: [10.2145, 103.9628],
    zoom: 14,
  },
  'duong-to': {
    id: 'duong-to',
    label: 'Dương Tơ – Hàm Ninh',
    subtitle: 'Trục Trần Hưng Đạo · Làng chài Hàm Ninh',
    center: [10.1805, 104.006],
    zoom: 13,
  },
  'nam-dao': {
    id: 'nam-dao',
    label: 'Nam Đảo – Sunset Town',
    subtitle: 'Thị trấn Hoàng Hôn · Bãi Sao · Hòn Thơm',
    center: [10.0268, 104.0068],
    zoom: 14,
  },
};

export const CULINARY_PLACES: CulinaryPlace[] = [
  {
    id: 'bun-quay-kien-xay',
    rank: 1,
    name: 'Quán bún quậy Kiến – Xây',
    shortName: 'Bún quậy Kiến – Xây',
    category: 'dac-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'sang',
    address: '28 Bạch Đằng, P. Dương Đông, Phú Quốc',
    branches: [
      'Chi nhánh 1: 28 Bạch Đằng, P. Dương Đông (T2–T5: 7h–0h00; T6–CN: 6h45–0h00)',
      'Chi nhánh 2: 71A Trần Hưng Đạo, P. Dương Đông (7h–21h15)',
      'Chi nhánh 3: Hẻm đối diện 222 Trần Phú, P. Dương Đông (7h–10h30 & 17h–22h30)',
      'Chi nhánh 4: Nguyễn Trung Trực, P. Dương Đông (17h30–22h30)',
      'Chi nhánh 5: SA-01-43, Khu phố Shanghai, Grand World, Bãi Dài, Gành Dầu',
    ],
    hours: '06:45 – 00:00 (tùy chi nhánh)',
    summary:
      'Sợi bún tươi ép trực tiếp tại quán ăn kèm chả tôm, chả cá, bò, mực và chén nước chấm tắc – ớt xay tự tay pha.',
    story:
      'Bún quậy được xem là món ăn nổi tiếng của người dân Phú Quốc. Điểm đặc trưng của món bún này chính là phần bún tươi được làm trực tiếp tại quán, ăn kèm với chả tôm, chả cá, bò và mực. Điểm nhấn làm nên thương hiệu của món ăn nằm ở chén nước chấm được tự tay thực khách pha gồm đường, hạt nêm, muối, tắc và ớt xay. Dù không quá cầu kì nhưng hương vị thanh ngọt của nước bún cùng chén nước chấm đậm vị tự pha khiến ai thưởng thức một lần cũng nhớ mãi.',
    signatureDishes: ['Bún quậy chả tôm – chả cá', 'Bún quậy mực tươi – bò', 'Nước chấm tắc ớt tự pha'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu1.jpg',
    ],
    imageCredit: 'Fb Bún quậy KIẾN – XÂY · Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.2179,
    lng: 103.9574,
    source: 'angiang-gov',
  },
  {
    id: 'pizza-regina',
    rank: 2,
    name: 'Pizza Regina Phú Quốc',
    shortName: 'Pizza Regina',
    category: 'bistro-au',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'hoang-hon',
    address: '100/2c Đường Trần Hưng Đạo, Khu Phố 7, P. Dương Đông, Phú Quốc',
    hours: '11:00 – 22:00',
    summary:
      'Đổi khẩu vị theo phong cách Tây với pizza và burger đa dạng hương vị trong không gian rộng rãi, sạch sẽ.',
    story:
      'Nếu bạn muốn đổi khẩu vị với những món ăn theo kiểu Tây thì Pizza Regina là một trong những quán ăn ngon Phú Quốc chuyên về pizza rất đáng ghé. Tại đây, thực khách được thưởng thức pizza và burger với nhiều hương vị khác nhau, từng mức giá và nguyên liệu đều được giới thiệu rõ ràng. Không gian quán rộng rãi, sạch sẽ mang đến điểm dừng chân ăn uống thoải mái cho du khách.',
    signatureDishes: ['Pizza nướng kiểu Ý', 'Burger bò & hải sản', 'Mì Ý sốt tươi'],
    images: [
      'https://cdn3.ivivu.com/2025/10/525694705_1368871571908625_6083926113756183653_n-rotated.jpg',
      'https://cdn3.ivivu.com/2025/10/488859840_1259335206195596_5666818735114548414_n.jpg',
    ],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.2028,
    lng: 103.9622,
    source: 'angiang-gov',
  },
  {
    id: 'bun-ken-ut-luom',
    rank: 3,
    name: 'Bún kèn Út Lượm Phú Quốc',
    shortName: 'Bún kèn Út Lượm',
    category: 'dac-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'sang',
    address: '42 Đường 30 Tháng 4, P. Dương Đông, Phú Quốc',
    hours: '06:00 – 12:00',
    summary:
      'Đặc sản bún kèn Phú Quốc trứ danh với cá ngân hoặc cá nhồng xay nhuyễn chiên giòn, nước cốt dừa béo thơm mùi sả ớt.',
    story:
      'Dù ít được nhắc đến trong danh sách ẩm thực phổ biến trên đất liền, bún kèn lại là đặc sản Phú Quốc được rất nhiều thực khách yêu thích. Một tô bún kèn chuẩn vị gồm cá ngân hoặc cá nhồng, nước cốt dừa, đu đủ bào, rau sống và bún tươi. Điều đặc biệt làm nên linh hồn món ăn là phần thịt cá xay nhuyễn, chiên giòn dậy mùi sả, ớt và tỏi thơm lừng, ăn kèm rau thơm và ớt đỏ đầy kích thích vị giác.',
    signatureDishes: ['Bún kèn cá nhồng cốt dừa', 'Bún kèn cá ngân chiên giòn', 'Đu đủ bào & rau sống đảo'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu5-e1766136604577.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu6-e1766054154494.jpg',
    ],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.2156,
    lng: 103.9628,
    source: 'angiang-gov',
  },
  {
    id: 'quan-ra-khoi',
    rank: 4,
    name: 'Quán Ra Khơi Phú Quốc',
    shortName: 'Quán Ra Khơi',
    category: 'hai-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'trua',
    address: '131 Đường 30 Tháng 4, P. Dương Đông, Phú Quốc',
    hours: '09:00 – 22:00',
    summary:
      'Nhà hàng hải sản tươi sống nuôi bể kính ngay trung tâm Dương Đông, nổi tiếng với gỏi cá trích, tôm hùm, nhum biển.',
    story:
      'Ra Khơi là nhà hàng Phú Quốc chuyên về hải sản tươi sống nổi tiếng và uy tín. Hải sản tại đây được đánh bắt trong ngày và nuôi dưỡng trong bể kính để thực khách trực tiếp lựa chọn cách chế biến hấp, luộc hay nướng tùy sở thích. Thực đơn phong phú không thiếu các loại hải sản hiếm gặp như tôm hùm cỡ đại, tôm tích, nhum biển, cá mặt quỷ cùng món gỏi cá trích ngon trứ danh.',
    signatureDishes: ['Gỏi cá trích trứ danh', 'Tôm hùm & tôm tích bể kính', 'Nhum biển & cá mặt quỷ'],
    images: [
      'https://cdn3.ivivu.com/2025/10/51356434_2231994280389286_8115075878108528640_n.jpg',
      'https://cdn3.ivivu.com/2025/10/caption-1.jpg',
      'https://cdn3.ivivu.com/2025/10/photo1jpg-1.jpg',
    ],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.2128,
    lng: 103.9688,
    source: 'angiang-gov',
  },
  {
    id: 'lau-de-cay-duong',
    rank: 5,
    name: 'Lẩu dê Cây Dương',
    shortName: 'Lẩu dê Cây Dương',
    category: 'nuong-lau',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'dem',
    address: '54 Mạc Cửu, P. Dương Đông, Phú Quốc',
    hours: '16:00 – 23:00',
    summary:
      'Địa chỉ quen thuộc của người dân địa phương với thực đơn thịt dê tẩm ướp kỹ, đậm hương vị trong không gian rộng rãi.',
    story:
      'Lẩu dê Cây Dương là cái tên quen thuộc với người dân bản địa lẫn du khách sành ăn tại Phú Quốc. Quán sở hữu thực đơn đa dạng chuyên các món chế biến từ thịt dê, được tẩm ướp kỹ lưỡng trước khi nấu để từng thớ thịt thấm gia vị và dậy mùi thơm đặc trưng. Không gian quán rộng rãi, rất phù hợp cho những buổi tối quây quần cùng bạn bè và gia đình.',
    signatureDishes: ['Lẩu dê thuốc bắc', 'Dê nướng mọi', 'Dê xào lăn đậm vị'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu8.jpg',
      'https://cdn3.ivivu.com/2025/10/509355193_1239876314706963_7207390188848948528_n.jpg',
    ],
    imageCredit: 'Fb Lẩu Dê Cây Dương Phú Quốc',
    lat: 10.2192,
    lng: 103.9625,
    source: 'angiang-gov',
  },
  {
    id: 'nha-hang-xin-chao',
    rank: 6,
    name: 'Nhà hàng Xin Chào Phú Quốc',
    shortName: 'Xin Chao Seafood',
    category: 'hai-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'hoang-hon',
    address: '66 Đường Trần Hưng Đạo, P. Dương Đông, Phú Quốc',
    hours: '06:00 – 23:00',
    summary:
      'Không gian 2 tầng kề sát bờ biển thơ mộng: tầng trệt phục vụ hải sản tươi nhập trong ngày, tầng 2 là quầy bar ngắm biển.',
    story:
      'Xin Chao Seafood Restaurant sở hữu vị trí đắc địa ngay sát bờ biển lãng mạn, là điểm hẹn ẩm thực được đông đảo du khách và người dân địa phương yêu thích. Nguồn hải sản tươi sống như cá, tôm, cua biển, mực, ghẹ, hàu được nhập mới mỗi ngày và chế biến theo công thức riêng. Tầng trệt là không gian thưởng thức đặc sản Phú Quốc thoáng đãng, còn tầng 2 là quầy bar phục vụ đồ uống mát lạnh ngắm trọn khung cảnh biển trời.',
    signatureDishes: ['Hải sản tươi sống chế biến công thức riêng', 'Ghẹ & hàu nướng', 'Cocktail quầy bar tầng 2'],
    images: [
      'https://cdn3.ivivu.com/2025/10/518323346_1062917592596872_2076870285760095739_n.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu11.jpg',
      'https://cdn3.ivivu.com/2025/10/577609418_1157804833108147_135731278259243018_n.jpg',
    ],
    imageCredit: 'Fb Nhà Hàng Xin Chào Phú Quốc',
    lat: 10.2098,
    lng: 103.9598,
    source: 'angiang-gov',
  },
  {
    id: 'hu-tieu-muc-tu-huong',
    rank: 7,
    name: 'Quán hủ tiếu mực Tư Hường',
    shortName: 'Hủ tiếu mực Tư Hường',
    category: 'dac-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'sang',
    address: '42 Đường 30 Tháng 4, Khu 1, P. Dương Đông, Phú Quốc',
    hours: '06:00 – 22:00',
    summary:
      'Tô hủ tiếu đầy ắp tôm, mực tươi rói và thịt băm hòa quyện cùng phần nước dùng đậm đà, ngọt thanh chuẩn vị biển.',
    story:
      'Đến Phú Quốc mà bỏ lỡ món hủ tiếu mực thì thật đáng tiếc. Quán hủ tiếu mực Tư Hường chinh phục thực khách bằng tô hủ tiếu nóng hổi đầy đủ hải sản tươi sống gồm mực giòn ngọt, tôm tươi, thịt băm và rau ăn kèm. Bí quyết làm nên sức hút của quán nằm ở phần nước dùng trong, đậm đà và ngọt thanh tự nhiên.',
    signatureDishes: ['Hủ tiếu mực tươi đặc biệt', 'Hủ tiếu tôm mực thịt băm', 'Nước chấm hải sản chua cay'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu13.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu15.jpg',
    ],
    imageCredit: 'Fb Hủ Tiếu Mực Tư Hường',
    lat: 10.2151,
    lng: 103.9642,
    source: 'angiang-gov',
  },
  {
    id: 'nha-ghe-phu-quoc',
    rank: 8,
    name: 'Nhà Ghẹ Phú Quốc (Crab House)',
    shortName: 'Nhà Ghẹ Phú Quốc',
    category: 'hai-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'trua',
    address: '26 Đường Nguyễn Trãi, P. Dương Đông, Phú Quốc',
    hours: '07:00 – 22:00',
    summary:
      'Không gian 2 tầng ấm cúng nổi tiếng với King Crab, Crawfish, Cua Cà Mau, bánh pateso nhân ghẹ và điểm tâm bánh canh ghẹ.',
    story:
      'Nhà Ghẹ Phú Quốc (Crab House) gây ấn tượng từ vẻ ngoài độc đáo đến không gian 2 tầng rộng rãi, ấm cúng bên trong. Bên cạnh thực đơn hải sản cao cấp như King Crab, Crawfish, Lobster hay Cua Cà Mau, nhà hàng còn nổi danh với những chiếc bánh pateso nhân ghẹ thơm lừng và món điểm tâm sáng bánh canh ghẹ hấp dẫn.',
    signatureDishes: ['King Crab & Cua Cà Mau sốt đặc trưng', 'Bánh pateso nhân ghẹ trứ danh', 'Bánh canh ghẹ điểm tâm'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu16-e1766135676853.jpg',
      'https://cdn3.ivivu.com/2025/10/591881876_1436989434748346_6234159675889179081_n.jpg',
      'https://cdn3.ivivu.com/2025/10/530256573_1339262811187676_563731418492050581_n.jpg',
    ],
    imageCredit: 'Fb Crab House / Nhà Ghẹ Phú Quốc',
    lat: 10.2162,
    lng: 103.9612,
    source: 'angiang-gov',
  },
  {
    id: 'the-home-pizza',
    rank: 9,
    name: 'The Home Pizza Trần Hưng Đạo',
    shortName: 'The Home Pizza',
    category: 'bistro-au',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'hoang-hon',
    address: '128 Đường Trần Hưng Đạo, P. Dương Đông, Phú Quốc',
    hours: '11:00 – 23:00',
    summary:
      'Kết hợp độc đáo giữa ẩm thực Ý truyền thống và nguyên liệu bản địa Việt Nam — nổi tiếng nhất với Pizza cá trích.',
    story:
      'Điểm khác biệt làm nên dấu ấn của The Home Pizza là sự giao thoa sáng tạo giữa nghệ thuật làm pizza Ý truyền thống và nguyên liệu tươi ngon từ Phú Quốc cũng như khắp các vùng miền Việt Nam. Nếu ghé quán, thực khách đừng bỏ lỡ món pizza cá trích nghe có vẻ lạ miệng nhưng lại là biểu tượng ẩm thực chỉ có tại The Home Pizza.',
    signatureDishes: ['Pizza cá trích Phú Quốc', 'Pizza nguyên liệu đặc sản Việt', 'Mì Ý tươi thủ công'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu22.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu201.jpg',
    ],
    imageCredit: 'Fb The Home Pizza Phu Quoc',
    lat: 10.1972,
    lng: 103.9639,
    source: 'angiang-gov',
  },
  {
    id: 'quan-viet-phu-quoc',
    rank: 10,
    name: 'Quán Việt Phú Quốc',
    shortName: 'Quán Việt Phú Quốc',
    category: 'hai-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'trua',
    address: '261 Nguyễn Trung Trực, P. Dương Đông, Phú Quốc',
    hours: '09:00 – 22:00',
    summary:
      'Không gian thoáng mát phục vụ bữa cơm đảo thanh đạm với gỏi cá trích, canh nấm tràm, ghẹ hấp và cá bóp kho tộ.',
    story:
      'Sở hữu không gian thoáng mát dễ chịu, Quán Việt Phú Quốc là lựa chọn lý tưởng cho những thực khách tìm kiếm hương vị thanh đạm, chuẩn mực của mâm cơm biển đảo. Thực đơn nổi bật với các món đặc sản truyền thống như gỏi cá trích, nấm tràm Phú Quốc, ghẹ hấp ngọt thịt, súp hải sản và cá bóp kho tộ đậm đà.',
    signatureDishes: ['Gỏi cá trích', 'Canh nấm tràm Phú Quốc', 'Ghẹ hấp & cá bóp kho tộ'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu24.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu25.jpg',
    ],
    imageCredit: 'Fb Quán Việt Phú Quốc',
    lat: 10.2268,
    lng: 103.9659,
    source: 'angiang-gov',
  },
  {
    id: 'nha-hang-la-gom',
    rank: 11,
    name: 'Nhà hàng Lá Gốm – Vegetarian Kitchen',
    shortName: 'Nhà hàng Lá Gốm',
    category: 'chay-xanh',
    zone: 'duong-to',
    zoneLabel: 'Xã Dương Tơ',
    timeOfDay: 'trua',
    address: 'Đường Trần Hưng Đạo, Xã Dương Tơ, Phú Quốc',
    hours: '10:00 – 22:00',
    summary:
      'Không gian sang trọng, sạch sẽ với các món thuần Việt và ẩm thực chay tinh tế chinh phục cả những người lần đầu ăn chay.',
    story:
      'Nhà hàng Lá Gốm mang đến không gian sang trọng, tĩnh tại cùng thực đơn thuần Việt — đặc biệt là các món chay được chăm chút tỉ mỉ và tinh tế. Hương vị hài hòa khiến không chỉ người ăn chay trường mà cả những thực khách chưa từng thử món chay cũng cảm thấy ngon miệng và thích thú, cộng hưởng cùng phong cách phục vụ tận tâm của đội ngũ nhân viên.',
    signatureDishes: ['Thực đơn chay thuần Việt tinh tế', 'Lẩu nấm thực dưỡng', 'Gỏi rau củ bản địa'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu29.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu28.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu27.jpg',
    ],
    imageCredit: 'Fb Lá Gốm – Vegetarian Kitchen',
    lat: 10.1758,
    lng: 103.9702,
    source: 'angiang-gov',
  },
  {
    id: 'bbq-koze',
    rank: 12,
    name: 'Nhà hàng BBQ KOZE Phú Quốc',
    shortName: 'BBQ KOZE Phú Quốc',
    category: 'nuong-lau',
    zone: 'duong-to',
    zoneLabel: 'Xã Dương Tơ',
    timeOfDay: 'dem',
    address: '129 Đường Trần Hưng Đạo, Xã Dương Tơ, Phú Quốc',
    hours: '11:00 – 22:30',
    summary:
      'Điểm hẹn đồ nướng rộng rãi thoáng khí với các set thịt bò tươi ngon, hủ tiếu xào bò Wagyu, mì lạnh và bạch tuộc xào cay.',
    story:
      'Dành cho các tín đồ đồ nướng tại Phú Quốc, BBQ KOZE nổi bật với những set thịt bò tươi chọn lọc kỹ càng cùng hệ thống hút khói thoáng đãng, không gây cảm giác bí bách. Bên cạnh món nướng tại bàn, thực đơn bếp nấu còn đa dạng với hủ tiếu xào bò Wagyu, mì lạnh thanh mát và bạch tuộc xào cay — rất lý tưởng cho nhóm bạn và gia đình.',
    signatureDishes: ['Set thịt bò nướng chọn lọc', 'Hủ tiếu xào bò Wagyu', 'Mì lạnh & bạch tuộc xào cay'],
    images: [
      'https://cdn3.ivivu.com/2025/10/482226733_634614689321709_361613201248484238_n.jpg',
      'https://cdn3.ivivu.com/2025/10/480927649_621207963995715_1897282039881177458_n-rotated.jpg',
    ],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.1845,
    lng: 103.9675,
    source: 'angiang-gov',
  },
  {
    id: 'trung-duong-marina',
    rank: 13,
    name: 'Nhà hàng Trùng Dương Marina',
    shortName: 'Trùng Dương Marina',
    category: 'hai-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'trua',
    address: '136 Đường 30 Tháng 4, P. Dương Đông, Phú Quốc',
    hours: '09:00 – 23:00',
    summary:
      'Nhà hàng hải sản rộng rãi, sang trọng nổi tiếng với cơm chiên ghẹ, lẩu hải sản, gỏi cá trích và mực xào sa tế.',
    story:
      'Trùng Dương Marina được đông đảo thực khách đánh giá cao nhờ nguồn hải sản tươi sống và phong cách chế biến đặc sắc. Những món ăn bán chạy nhất làm nên tên tuổi của nhà hàng gồm cơm chiên ghẹ tơi thơm, lẩu hải sản đậm đà, gỏi cá trích và mực xào sa tế. Không gian rộng rãi, sang trọng cùng sự nhiệt tình của đội ngũ nhân viên tạo cảm giác thoải mái cho mọi bữa tiệc.',
    signatureDishes: ['Cơm chiên ghẹ', 'Lẩu hải sản tươi sống', 'Gỏi cá trích & mực xào sa tế'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu38.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu37.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu36.jpg',
    ],
    imageCredit: 'Fb Nhà Hàng TRÙNG DƯƠNG Marina Phú Quốc',
    lat: 10.2123,
    lng: 103.9698,
    source: 'angiang-gov',
  },
  {
    id: 'on-the-rocks',
    rank: 14,
    name: 'Nhà hàng On The Rocks Phú Quốc',
    shortName: 'On The Rocks (Mango Bay)',
    category: 'bistro-au',
    zone: 'bac-dao',
    zoneLabel: 'Xã Cửa Dương (Ông Lang)',
    timeOfDay: 'hoang-hon',
    address: 'Mango Bay, Hẻm 8 Đường Lê Thúc Nha, Xã Cửa Dương, Phú Quốc',
    hours: '07:00 – 22:30',
    summary:
      'Tọa lạc ngay trên ghềnh đá sát biển Ông Lang — điểm săn hoàng hôn lãng mạn bậc nhất cùng thực đơn Á – Âu tinh tế.',
    story:
      'Với lợi thế nằm ngay bờ biển đá tự nhiên thuộc Mango Bay, On The Rocks trở thành điểm hẹn ẩm thực được săn đón bậc nhất mỗi buổi chiều tà. Thực khách vừa thưởng thức những món ăn Á – Âu được chế biến tỉ mỉ, nêm nếm tinh tế hợp khẩu vị Việt kết hợp đặc sản Phú Quốc, vừa ngắm nhìn bức tranh hoàng hôn lãng mạn buông xuống mặt biển.',
    signatureDishes: ['Ẩm thực Á – Âu tinh tế', 'Hải sản nướng vị đảo', 'Cocktail hoàng hôn bên ghềnh đá'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu40.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu41.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu43.jpg',
    ],
    imageCredit: 'Fb On The Rock and On The Sand · Mango Bay Resort',
    lat: 10.2686,
    lng: 103.9194,
    source: 'angiang-gov',
  },
  {
    id: 'banh-canh-ghe-quoc-anh',
    rank: 15,
    name: 'Bánh canh ghẹ Quốc Anh Phú Quốc',
    shortName: 'Bánh canh ghẹ Quốc Anh',
    category: 'dac-san',
    zone: 'duong-dong',
    zoneLabel: 'Phường Dương Đông',
    timeOfDay: 'sang',
    address: '176 Đường Nguyễn Trung Trực, P. Dương Đông, Phú Quốc',
    hours: '07:00 – 22:00',
    summary:
      'Sợi bánh canh dài dai vừa tới, ghẹ tươi chắc thịt ngọt mềm quyện trong nước dùng thanh, sền sệt ánh đỏ hấp dẫn.',
    story:
      'Đến thiên đường hải sản Phú Quốc mà chưa thử bánh canh ghẹ Quốc Anh thì chưa trọn vẹn. Tô bánh canh chuẩn vị chinh phục thực khách nhờ sợi bánh dài dai không bị bở, phần thịt ghẹ tươi ngọt mềm và nồi nước dùng ninh thanh, hơi sền sệt mang sắc đỏ cam tự nhiên đầy mời gọi.',
    signatureDishes: ['Bánh canh ghẹ nguyên con', 'Bánh canh ghẹ thịt bóc sẵn', 'Chả cá thu ăn kèm'],
    images: ['https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu44.jpg'],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.2238,
    lng: 103.9646,
    source: 'angiang-gov',
  },
  {
    id: 'con-sao-quan',
    rank: 16,
    name: 'Con Sao Quán – Nhà bè Rạch Vẹm',
    shortName: 'Con Sao Quán (Rạch Vẹm)',
    category: 'hai-san',
    zone: 'bac-dao',
    zoneLabel: 'Làng chài Rạch Vẹm',
    timeOfDay: 'trua',
    address: 'Tổ 5, Ấp Rạch Vẹm, Phú Quốc',
    hours: '08:00 – 21:00',
    summary:
      'Nhà bè gỗ lợp lá dựng trực tiếp trên mặt biển Rạch Vẹm — tự tay bắt hải sản tươi sống và nhờ chế biến tại chỗ.',
    story:
      'Con Sao Quán mang dấu ấn kiến trúc đặc biệt với những ngôi nhà bè bằng gỗ lợp lá vươn ra giữa mặt biển trong xanh của làng chài Rạch Vẹm. Nhờ nuôi thả trực tiếp dưới lồng bè, hải sản tại đây luôn giữ độ tươi sống tuyệt đối — thực khách có thể tự tay chọn bắt và nhờ chủ quán chế biến ngay theo yêu cầu.',
    signatureDishes: ['Ghẹ & cá bớp bắt sống tại bè', 'Nhum nướng mỡ hành', 'Lẩu cá mú biển Bắc đảo'],
    images: [
      'https://cdn3.ivivu.com/2025/10/519630857_1442719890340267_6695625117712236205_n.jpg',
    ],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.3652,
    lng: 103.9351,
    source: 'angiang-gov',
  },
  {
    id: 'quan-quen-ganh-dau',
    rank: 17,
    name: 'Quán Quen – Gành Dầu Phú Quốc',
    shortName: 'Quán Quen Gành Dầu',
    category: 'nuong-lau',
    zone: 'bac-dao',
    zoneLabel: 'Xã Gành Dầu',
    timeOfDay: 'dem',
    address: '7 Liên Ấp, Xã Gành Dầu, Phú Quốc',
    hours: '10:00 – 22:30',
    summary:
      'Quán bình dân sạch sẽ, gần gũi, giá cả hợp lý với gỏi cá trích, lẩu hải sản và lẩu gà được lòng thực khách Bắc đảo.',
    story:
      'Quán Quen – Gành Dầu là địa chỉ bình dân được nhiều du khách yêu mến nhờ không gian gần gũi, sạch sẽ, phục vụ nhanh nhẹn và thân thiện. Với mức giá dễ chịu, quán ghi điểm bằng các món đặc sản tươi ngon như gỏi cá trích, lẩu hải sản nóng hổi, lẩu gà cùng nhiều món hải sản địa phương hấp dẫn.',
    signatureDishes: ['Gỏi cá trích Gành Dầu', 'Lẩu hải sản bình dân', 'Lẩu gà & hải sản nướng'],
    images: ['https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu46.jpg'],
    imageCredit: 'Cổng TTĐT Đặc khu Phú Quốc',
    lat: 10.3712,
    lng: 103.8548,
    source: 'angiang-gov',
  },
  {
    id: 'tree-house-phu-quoc',
    rank: 18,
    name: 'Quán Tree House Phú Quốc',
    shortName: 'Tree House Cửa Cạn',
    category: 'chay-xanh',
    zone: 'bac-dao',
    zoneLabel: 'Xã Cửa Cạn',
    timeOfDay: 'trua',
    address: 'Ấp 4, Xã Cửa Cạn, Phú Quốc',
    hours: '09:00 – 21:30',
    summary:
      'Không gian xanh rợp bóng cây cổ thụ tự nhiên, hải sản mua trực tiếp từ ngư dân kết hợp rau thảo mộc tự trồng tại vườn.',
    story:
      'Tree House mang đến trải nghiệm dùng bữa hòa mình vào thiên nhiên giữa khuôn viên cây xanh và những tán cây cổ thụ phủ bóng mát tự nhiên không cần mái che. Toàn bộ hải sản được thu mua trực tiếp từ ngư dân địa phương, kết hợp cùng rau xanh và thảo mộc do chính quán tự gieo trồng nên chất lượng món ăn luôn tươi lành và được đánh giá rất cao.',
    signatureDishes: ['Hải sản ngư dân đánh bắt trong ngày', 'Salad rau & thảo mộc tự trồng', 'Món biển phong cách bản địa'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu51.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu50.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu49.jpg',
    ],
    imageCredit: 'Fb Tree House Phu Quoc',
    lat: 10.3045,
    lng: 103.8618,
    source: 'angiang-gov',
  },
  {
    id: 'chuon-chuon-bistro',
    rank: 19,
    name: 'Chuồn Chuồn Bistro & Skybar',
    shortName: 'Chuồn Chuồn Bistro',
    category: 'bistro-au',
    zone: 'duong-dong',
    zoneLabel: 'Đồi Sao Mai, Dương Đông',
    timeOfDay: 'hoang-hon',
    address: 'Đồi Sao Mai, 69 Trần Hưng Đạo, P. Dương Đông, Phú Quốc',
    hours: '07:30 – 22:30',
    summary:
      'Vị trí đắc địa trên đỉnh Đồi Sao Mai ngắm trọn toàn cảnh thị trấn và biển trời, chuyên món Âu trong không gian lãng mạn.',
    story:
      'Tọa lạc tại vị trí đắc địa trên Đồi Sao Mai với tầm nhìn bao trọn toàn thành phố biển Phú Quốc, Chuồn Chuồn Bistro & Skybar là điểm hẹn cực hút khách mỗi dịp hoàng hôn. Thực đơn chuyên về món Âu tinh tế kết hợp đồ uống pha chế công phu, mang lại trải nghiệm ẩm thực lãng mạn giữa gió biển trên cao.',
    signatureDishes: ['Ẩm thực Âu & Brunch trên đồi', 'Cocktail hoàng hôn', 'Bánh ngọt & cà phê ngắm toàn cảnh'],
    images: [
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu55.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu53.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu54.jpg',
      'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu52.jpg',
    ],
    imageCredit: 'Fb Chuồn Chuồn Bistro & Bar',
    lat: 10.2089,
    lng: 103.9618,
    source: 'angiang-gov',
  },
  {
    id: 'nha-hang-hai-dang',
    rank: 20,
    name: 'Nhà hàng Hải Đăng – Gành Dầu',
    shortName: 'Nhà hàng Hải Đăng',
    category: 'nuong-lau',
    zone: 'bac-dao',
    zoneLabel: 'Xã Gành Dầu',
    timeOfDay: 'dem',
    address: 'Khu vực Gành Dầu, Phú Quốc',
    hours: '09:00 – 23:00',
    summary:
      'Bao bọc giữa núi rừng và bãi biển rộng lớn phía trước, nổi bật với bar biển hằng đêm và tiệc lửa trại sôi động.',
    story:
      'Nhà hàng Hải Đăng sở hữu vị trí ấn tượng khi tựa lưng vào núi rừng xanh mát và mở ra trước mắt là bãi biển Gành Dầu rộng lớn. Hằng đêm, không gian ven biển nơi đây trở nên sống động với các buổi bar biển, tiệc liên hoan, sinh nhật kết hợp đốt lửa trại rộn ràng — nơi du khách dễ dàng hòa mình vào nhịp vui phóng khoáng của đảo Ngọc.',
    signatureDishes: ['Hải sản nướng BBQ bãi biển', 'Tiệc lửa trại & Bar biển đêm', 'Đặc sản cá biển Gành Dầu'],
    images: ['/src/assets/images/hai_dang_ganh_dau_1796924002397.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Địa điểm từ Đặc khu Phú Quốc',
    lat: 10.3765,
    lng: 103.8492,
    source: 'angiang-gov',
  },
  // 3 Iconic Culinary Hubs + 2 Featured Sunset Town Venues from visitphuquoc.com.vn
  {
    id: 'cho-dem-duong-dong',
    name: 'Chợ đêm Dương Đông Phú Quốc',
    shortName: 'Chợ đêm Dương Đông',
    category: 'cho-dem',
    zone: 'duong-dong',
    zoneLabel: 'Trung tâm Dương Đông',
    timeOfDay: 'dem',
    address: 'Đường Bạch Đằng & Võ Thị Sáu, P. Dương Đông, Phú Quốc',
    hours: '17:00 – 23:30',
    summary:
      'Khu chợ đêm náo nhiệt bậc nhất đảo Ngọc — nơi cảm nhận nhịp sống bản địa và thưởng thức hải sản nướng đậm vị địa phương.',
    story:
      'Chợ đêm Phú Quốc thu hút khách du lịch bởi sự náo nhiệt, đông đúc và là địa điểm nên ghé tại đảo Ngọc để hiểu về đời sống người dân bản địa. Đây cũng là một địa chỉ tuyệt vời để thưởng thức những món ăn đặc sản, nhất là các món hải sản tươi sống mang đậm vị địa phương cùng vô vàn quà vặt đường phố.',
    signatureDishes: ['Hải sản nướng than hoa tại quầy', 'Kẹo chỉ & kem cuộn Thái', 'Đậu phộng Chou Chou & đặc sản tiêu'],
    images: [
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1740/image-thumb__1740__720_jpg/cho%20dem%20phu%20quoc.d04ea8b3.jpg',
    ],
    imageCredit: 'Visit Phú Quốc',
    lat: 10.2166,
    lng: 103.9587,
    source: 'visit-phu-quoc',
    isHub: true,
  },
  {
    id: 'cho-dem-vui-phet',
    name: 'Chợ Đêm Vui Phết (VUI-Fest Bazaar)',
    shortName: 'VUI-Fest Bazaar',
    category: 'cho-dem',
    zone: 'nam-dao',
    zoneLabel: 'Thị trấn Hoàng Hôn, Nam Đảo',
    timeOfDay: 'dem',
    address: 'Thị trấn Hoàng Hôn (Sunset Town), An Thới, Nam Phú Quốc',
    hours: '16:00 – 00:00',
    summary:
      'Khu chợ đêm sáng tạo bên biển đầu tiên tại Việt Nam với hơn 40 gian hàng ẩm thực, sản vật toàn quốc và Vietnam Selected.',
    story:
      'Vui Phết – VUI-Fest Bazaar là khu chợ đêm sáng tạo bên biển đầu tiên tại Việt Nam. Với hơn 40 gian hàng ẩm thực đặc sắc, vô vàn sản vật vùng miền trên toàn quốc cùng đại siêu thị Vietnam Selected, nơi đây kết hợp trọn vẹn giữa trải nghiệm thưởng thức món ngon, dạo phố biển và không khí lễ hội nghệ thuật đường phố.',
    signatureDishes: ['Hơn 40 gian hàng ẩm thực biển & 3 miền', 'Bia thủ công mát lạnh', 'Sản vật đặc trưng Vietnam Selected'],
    images: [
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1739/image-thumb__1739__720_jpg/A2..a6c1c848.jpg',
    ],
    imageCredit: 'Visit Phú Quốc',
    lat: 10.0268,
    lng: 104.0064,
    source: 'visit-phu-quoc',
    isHub: true,
  },
  {
    id: 'sunset-town-phu-quoc',
    name: 'Thị trấn Hoàng Hôn – Sunset Town',
    shortName: 'Thị trấn Hoàng Hôn',
    category: 'cho-dem',
    zone: 'nam-dao',
    zoneLabel: 'An Thới, Nam Đảo',
    timeOfDay: 'hoang-hon',
    address: 'Phường An Thới, Nam Đảo Phú Quốc',
    hours: 'Mở cửa cả ngày · Pháo hoa hằng đêm',
    summary:
      'Thế giới ẩm thực và giải trí ven biển rực rỡ sắc màu với nhà hàng, cafe, quán bar và trình diễn pháo hoa nghệ thuật.',
    story:
      'Thị trấn Hoàng Hôn Phú Quốc về đêm mở ra một thế giới ẩm thực và giải trí đầy màu sắc. Dọc theo bờ biển Nam đảo là chuỗi nhà hàng, quán cafe và quán bar hướng biển — nơi du khách vừa nâng ly thưởng thức món ngon, vừa chiêm ngưỡng những màn trình diễn pháo hoa nghệ thuật hoành tráng trên mặt đại dương.',
    signatureDishes: ['Nhà hàng & Bar ven biển Á – Âu', 'Sun Bavaria Buffet 100+ món', 'Kiss Bazaar 41 gian hàng ven biển'],
    images: [
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1741/image-thumb__1741__720_jpg/Thi%20tran%20Hoang%20hon%20dong%20khach%20%288%29.c71418c1.jpg',
    ],
    imageCredit: 'Visit Phú Quốc',
    lat: 10.0254,
    lng: 104.0082,
    source: 'visit-phu-quoc',
    isHub: true,
  },
  // Curated additions around Vinpearl / Grand World / Almaz / Gành Dầu (North Island)
  {
    id: 'taras-vinpearl-phu-quoc',
    name: 'Nhà hàng Taras & The Delight',
    shortName: 'Nhà hàng Taras',
    category: 'bistro-au',
    zone: 'bac-dao',
    zoneLabel: 'Bãi Dài, Vinpearl Bắc Đảo',
    timeOfDay: 'hoang-hon',
    address: 'Taras House Club, Vinpearl Wonderworld, Bãi Dài, Gành Dầu, Phú Quốc',
    hours: '06:00 – 22:00',
    summary:
      'Không gian ẩm thực sang trọng hơn 1.350 m² chuyên buffet Á – Âu và thực đơn À la Carte bò beefsteak, cá hồi, cừu cao cấp.',
    story:
      'Tọa lạc tại khu vực Vinpearl Wonderworld Phú Quốc bên bờ Bãi Dài, Nhà hàng Taras và The Delight mang đến trải nghiệm ẩm thực chuẩn 5 sao trong không gian rộng hơn 1.350 m². Thực khách có thể lựa chọn tiệc buffet quốc tế phong phú hoặc gọi món À la Carte tinh tế như bò beefsteak, sườn cừu nướng và cá hồi áp chảo do đội ngũ đầu bếp giàu kinh nghiệm chế biến.',
    signatureDishes: ['Bò beefsteak & sườn cừu nướng', 'Cá hồi áp chảo sốt bơ thảo mộc', 'Buffet Á – Âu cao cấp'],
    images: ['/src/assets/images/taras_vinpearl_dining_1796976094095.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3375,
    lng: 103.8512,
    source: 'vinpearl',
  },
  {
    id: 'seashell-nemo-vinpearl',
    name: 'Nhà hàng Seashell & Nemo',
    shortName: 'Seashell & Nemo',
    category: 'hai-san',
    zone: 'bac-dao',
    zoneLabel: 'Bãi Dài, Vinpearl Bắc Đảo',
    timeOfDay: 'trua',
    address: 'Tòa Ocean & Coral, Vinpearl Resort & Spa, Bãi Dài, Gành Dầu, Phú Quốc',
    hours: '06:00 – 22:00',
    summary:
      'Nhà hàng tân cổ điển bên bờ biển Bãi Dài phục vụ buffet hải sản Phú Quốc tươi sống và ẩm thực truyền thống Việt Nam.',
    story:
      'Nằm ngay tầng trệt tòa Ocean và Coral thuộc Vinpearl Resort & Spa Phú Quốc, cặp nhà hàng Seashell và Nemo gây ấn tượng với kiến trúc tân cổ điển hướng thẳng ra biển Bãi Dài xanh ngọc. Thực đơn nổi bật với quầy hải sản địa phương tươi rói chế biến tại chỗ bên cạnh các món Việt đậm đà bản sắc và biểu diễn văn hóa truyền thống.',
    signatureDishes: ['Buffet hải sản Bãi Dài tươi sống', 'Hàu nướng & tôm hùm hấp', 'Ẩm thực truyền thống Việt Nam'],
    images: ['/src/assets/images/seashell_buffet_seafood_1796976093993.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3338,
    lng: 103.8495,
    source: 'vinpearl',
  },
  {
    id: 'almaz-phu-quoc',
    name: 'Tổ hợp Ẩm thực Almaz Phú Quốc',
    shortName: 'Almaz Phú Quốc',
    category: 'bistro-au',
    zone: 'bac-dao',
    zoneLabel: 'Bãi Dài, Gành Dầu',
    timeOfDay: 'hoang-hon',
    address: 'Trung tâm Ẩm thực Almaz Corona, Bãi Dài, Xã Gành Dầu, Phú Quốc',
    hours: '11:00 – 22:00',
    summary:
      'Trung tâm ẩm thực quốc tế liền kề Vinpearl quy tụ nhà hàng hải sản Ozone, Trung Hoa Bách Giai, Thái Bow Thai, nướng Hàn Chingu và Topaz Ruby.',
    story:
      'Nằm trong quần thể Phú Quốc United Center đối diện khu nghỉ dưỡng Bắc Đảo, Almaz Phú Quốc là thiên đường hội tụ nhiều nền ẩm thực tinh hoa thế giới trên cùng một tuyến phố. Du khách có thể thưởng thức hải sản cao cấp tại Ozone Seafood, vịt quay Bắc Kinh tại Bách Giai, đồ Thái cay nồng ở Bow Thai, thịt nướng Hàn Quốc Chingu hay pizza và rượu vang tại Topaz Ruby.',
    signatureDishes: ['Hải sản Ozone & món Thái Bow Thai', 'Vịt quay Bách Giai & nướng Chingu', 'Ẩm thực Âu – Ý Topaz Ruby'],
    images: [
      'https://statics.vinpearl.com/styles/image_1440_x_465/public/2020_12/Hinh-anh-Almaz-Phu-Quoc-banner-16x9-so-2.png.webp',
    ],
    imageCredit: 'Vinpearl / Almaz Phú Quốc',
    lat: 10.3264,
    lng: 103.8576,
    source: 'vinpearl',
  },
  {
    id: 'com-nieu-ba-mien-grand-world',
    name: 'Cơm Niêu Ba Miền – Grand World',
    shortName: 'Cơm Niêu Ba Miền',
    category: 'dac-san',
    zone: 'bac-dao',
    zoneLabel: 'Grand World, Gành Dầu',
    timeOfDay: 'trua',
    address: 'Đường Hội Hè, Grand World, Bãi Dài, Xã Gành Dầu, Phú Quốc',
    hours: '10:00 – 21:30',
    summary:
      'Bữa cơm gia đình Việt gần gũi ngay trong Grand World với cơm niêu dẻo thơm, cá kho tộ, canh chua và thịt luộc cà pháo.',
    story:
      'Giữa không gian sôi động của Grand World Bắc Đảo, Cơm Niêu Ba Miền là điểm dừng chân quen thuộc cho các gia đình muốn tìm lại hương vị cơm nhà mộc mạc, giá cả dễ chịu. Từng niêu cơm cháy giòn thơm ăn kèm cá bớp kho tộ đậm đà, canh chua thanh mát và cà pháo giòn tan giúp thực khách nạp đầy năng lượng cho cả ngày vui chơi.',
    signatureDishes: ['Cơm niêu cháy giòn', 'Cá kho tộ & canh chua', 'Thịt luộc cà pháo ba miền'],
    images: ['/src/assets/images/com_nieu_ba_mien_1796976096140.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3282,
    lng: 103.8548,
    source: 'vinpearl',
  },
  {
    id: 'cho-dem-grand-world',
    name: 'Chợ đêm & Phố ẩm thực Grand World',
    shortName: 'Chợ đêm Grand World',
    category: 'cho-dem',
    zone: 'bac-dao',
    zoneLabel: 'Grand World, Bắc Đảo',
    timeOfDay: 'dem',
    address: 'Khu kênh đào Venice & Quảng trường Grand World, Bãi Dài, Gành Dầu, Phú Quốc',
    hours: '15:00 – 00:00',
    summary:
      'Tuyến phố ẩm thực sầm uất bên kênh đào Venice với nhà hàng hải sản Mai Hương, Vua Hải Sản và hàng loạt quầy nướng đêm.',
    story:
      'Được mệnh danh là tâm điểm ăn chơi không ngủ ở Bắc Đảo, khu phố ẩm thực và Chợ đêm Grand World quy tụ từ các nhà hàng hải sản chọn sống tại bể như Mai Hương (Lô TH1-09), Vua Hải Sản đến hàng chục gian hàng đồ nướng than hoa, bún quậy, ghẹ Hàm Ninh và quà vặt nhộn nhịp suốt đêm.',
    signatureDishes: ['Hải sản tươi tại bể Mai Hương', 'Ghẹ Hàm Ninh & mực nướng than', 'Ẩm thực đường phố ven kênh Venice'],
    images: ['/src/assets/images/grand_world_night_food_1796976095831.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3296,
    lng: 103.8562,
    source: 'vinpearl',
    isHub: true,
  },
  {
    id: 'sunset-story-ganh-dau',
    name: 'Nhà hàng & cà-phê Sunset Story',
    shortName: 'Sunset Story Gành Dầu',
    category: 'hai-san',
    zone: 'bac-dao',
    zoneLabel: 'Mũi Gành Dầu',
    timeOfDay: 'hoang-hon',
    address: 'Tổ 1, Ấp Gành Dầu, Xã Gành Dầu, Phú Quốc',
    hours: '09:00 – 22:00',
    summary:
      'Nhà hàng hải sản kết hợp quán cà phê sát biển Gành Dầu ngắm hoàng hôn cực phẩm, có xe đưa đón miễn phí từ Vinpearl & Grand World.',
    story:
      'Nằm bên bờ biển Tây lộng gió thuộc ấp Gành Dầu, Sunset Story luôn góp mặt trong danh sách tọa độ ngắm hoàng hôn và ăn hải sản được đánh giá cao nhất gần Vinpearl. Thực khách vừa nhâm nhi cà phê hoặc chọn trực tiếp tôm hùm, ghẹ, hàu nướng phô mai tại bể vừa ngắm mặt trời buông xuống mặt biển, lại thuận tiện với xe shuttle bus đưa đón từ khu resort.',
    signatureDishes: ['Tôm hùm cháy tỏi & ghẹ hấp tại bể', 'Hàu nướng phô mai & mực một nắng', 'Cà phê ngắm hoàng hôn biển Tây'],
    images: ['/src/assets/images/sunset_story_ganh_dau_1796976094762.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3736,
    lng: 103.8475,
    source: 'vinpearl',
  },
  {
    id: '40six-beach-haus',
    name: '40six Beach Haus Gành Dầu',
    shortName: '40six Beach Haus',
    category: 'bistro-au',
    zone: 'bac-dao',
    zoneLabel: 'Mũi Gành Dầu',
    timeOfDay: 'hoang-hon',
    address: 'Tổ 1, Đường ĐT45, Ấp Gành Dầu, Xã Gành Dầu, Phú Quốc',
    hours: '10:00 – 22:00 (nghỉ Thứ 2)',
    summary:
      'Quán bar – nhà hàng phong cách beach house trẻ trung sát mép biển Gành Dầu, nổi bật với cocktail thủ công và món fusion Thái – Ý.',
    story:
      'Chỉ cách quần thể Vinpearl vài phút di chuyển, 40six Beach Haus chinh phục du khách bằng tinh thần phóng khoáng ngay trên bãi cát Gành Dầu. Không gian ghế lười hướng biển kết hợp âm nhạc êm dịu là bối cảnh hoàn hảo để nhâm nhi cocktail thủ công, thưởng thức tapas hải sản và các món fusion Thái – Ý dưới ánh chiều tà.',
    signatureDishes: ['Cocktail nhiệt đới & bia thủ công', 'Tapas hải sản & sò điệp áp chảo', 'Ẩm thực fusion Thái – Ý bên biển'],
    images: ['/src/assets/images/beach_haus_cocktails_1796976094397.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3719,
    lng: 103.8452,
    source: 'vinpearl',
  },
  {
    id: 'nha-hang-bien-phuc-ngan',
    name: 'Nhà hàng biển Phúc Ngân',
    shortName: 'Hải sản Phúc Ngân',
    category: 'hai-san',
    zone: 'bac-dao',
    zoneLabel: 'Làng chài Gành Dầu',
    timeOfDay: 'trua',
    address: 'Bờ biển Làng chài Gành Dầu, Xã Gành Dầu, Phú Quốc',
    hours: '08:30 – 23:00',
    summary:
      'Quán hải sản dân dã ngay sát bờ biển Gành Dầu với mức giá hợp lý, chuyên gỏi cá trích, ốc nhảy, còi biên mai và tôm mực tươi.',
    story:
      'Nếu muốn rời xa không khí resort để tìm bữa hải sản đúng chất ngư dân Bắc Đảo, Nhà hàng biển Phúc Ngân tại làng chài Gành Dầu là gợi ý lý tưởng. Nằm sát mép sóng lộng gió, quán giữ trọn độ tươi ngọt tự nhiên của cá trích cuốn bánh tráng, còi biên mai nướng muối ớt và ốc nhảy luộc sả với mức giá rất dễ chịu.',
    signatureDishes: ['Gỏi cá trích Gành Dầu', 'Còi biên mai nướng muối ớt', 'Ốc nhảy & hải sản làng chài'],
    images: ['/src/assets/images/phuc_ngan_seafood_beach_1796976096148.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Vinpearl Phú Quốc',
    lat: 10.3788,
    lng: 103.8432,
    source: 'vinpearl',
  },
  // 7 Curated Venues at Hòn Thơm from Sun Paradise Land
  {
    id: 'mango-buffet-hon-thom',
    name: 'Mango Buffet Restaurant – Hòn Thơm',
    shortName: 'Mango Buffet Hòn Thơm',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Đảo Hòn Thơm, Nam Đảo',
    timeOfDay: 'trua',
    address: 'Sun World Hon Thom, Đảo Hòn Thơm, An Thới, Nam Phú Quốc',
    hours: '11:00 – 15:00',
    summary:
      'Nhà hàng buffet sức chứa lớn hướng biển tại Hòn Thơm với hàng chục món Việt, Á – Âu, hải sản tươi ngon và quầy tráng miệng đa dạng.',
    story:
      'Mango Buffet Restaurant là điểm dừng chân ẩm thực nổi bật nhất trên đảo Hòn Thơm nhờ không gian rộng rãi, thoáng mát hướng trọn ra biển xanh Nam đảo. Thực đơn buffet phong phú quy tụ từ hải sản Phú Quốc tươi ngon, salad, các món nướng đến ẩm thực Việt – Á – Âu hấp dẫn, rất lý tưởng cho gia đình và nhóm bạn nạp năng lượng giữa ngày vui chơi.',
    signatureDishes: ['Buffet hải sản & món nướng Hòn Thơm', 'Ẩm thực Việt – Á – Âu đa dạng', 'Quầy salad & tráng miệng nhiệt đới'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_24417/AD_4nXf0Ic68uqy6jF9n3XbJsF7j2RB89tBS3zcQICLjbRBYp8_qA9gDaLStSUadMIf8YptlVt-i3cHuG5MSwuqLBiOzZi5VbkVy6HJz7zsgj2YeYGgdbwr4aRX3MrxyGpGpXqLw2ui4G-o-qrdBKcQU-PCKkO3lHNAwGwUUJq0Z_NrHsnVCv86iotE%3Ds2048.webp',
      HERO_MEDIA.buffetImage,
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9565,
    lng: 104.0185,
    source: 'sun-paradise',
  },
  {
    id: 'coconut-garden-hon-thom',
    name: 'Nhà hàng Coconut Garden – Hòn Thơm',
    shortName: 'Coconut Garden',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Đảo Hòn Thơm, Nam Đảo',
    timeOfDay: 'trua',
    address: 'Khu ẩm thực nhiệt đới, Sun World Hon Thom, An Thới, Phú Quốc',
    hours: '10:30 – 15:30',
    summary:
      'Không gian xanh lấy cảm hứng từ thiên nhiên nhiệt đới, phục vụ buffet ba miền Việt Nam truyền thống phù hợp cả gia đình.',
    story:
      'Coconut Garden là lựa chọn lý tưởng dành cho những thực khách yêu thích hương vị truyền thống Việt Nam giữa hành trình khám phá Hòn Thơm. Lấy cảm hứng từ rặng dừa nhiệt đới gần gũi, nhà hàng mang đến thực đơn buffet ba miền chế biến từ nguyên liệu tươi ngon, dễ ăn cho cả người lớn và trẻ nhỏ trước khi tiếp tục vui chơi tại Sun World Hon Thom.',
    signatureDishes: ['Buffet hương vị ba miền Việt Nam', 'Món gia đình truyền thống tươi ngon', 'Gỏi & món biển nhiệt đới'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_24417/AD_4nXf8IGJuD7Gpk-Rrd5_TmE4ZyVI1uUOp2rt6yQmXyHjzXKEmNpLwSTJZPPHEzDBSEiVxkVI2yi2Ym9JGWH3YcJpPH9y3OPd7GETwsoLo-WV4LIMI4hQDUJies3YUjcUbx5Ph5Aek_3dWUmvYJGwL85AYkb6QCgkOfkHR6JtN0Sbk0ktQxXs4TWw%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9548,
    lng: 104.0168,
    source: 'sun-paradise',
  },
  {
    id: 'cho-que-hon-thom',
    name: 'Nhà hàng Chợ Quê – Hòn Thơm',
    shortName: 'Chợ Quê Hòn Thơm',
    category: 'dac-san',
    zone: 'nam-dao',
    zoneLabel: 'Đảo Hòn Thơm, Nam Đảo',
    timeOfDay: 'trua',
    address: 'Sun World Hon Thom, Đảo Hòn Thơm, An Thới, Phú Quốc',
    hours: '10:00 – 16:30',
    summary:
      'Tái hiện không gian chợ quê truyền thống mộc mạc với các món dân dã Việt Nam và đặc sản mang đậm hương vị Phú Quốc.',
    story:
      'Nhà hàng Chợ Quê mang đến trải nghiệm ẩm thực đậm chất Việt ngay giữa đảo Hòn Thơm với kiến trúc tái hiện hình ảnh phiên chợ quê truyền thống mộc mạc, gần gũi. Tại đây, thực khách có thể thưởng thức nhiều món đặc sản địa phương và món ăn quê nhà thân thuộc — lựa chọn hoàn hảo để đổi vị sau những bữa tiệc buffet.',
    signatureDishes: ['Đặc sản dân dã & món quê Việt', 'Gỏi cá trích & bún đặc sản đảo', 'Bánh dân gian truyền thống'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_24417/AD_4nXf-y58nZTg95SxJ28lqVjoDWi8JR3VjBTWwm3_1C3oxlTlJHLW7a63B6x3tqKcqhHZIL8xhptjJsaU6agzh5ktsI-nlQgC-RdQaoE60WM6YQ-z_1UgPZ6zngFYM1NDBIRJlTlBPK2af7LfKCVHDon-7Mpi4kWOTaBgpoe4CjN-DODlI3bwUnG4%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9582,
    lng: 104.0205,
    source: 'sun-paradise',
  },
  {
    id: 'slice-of-paradise-hon-thom',
    name: 'Slice of Paradise – Hòn Thơm',
    shortName: 'Slice of Paradise',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Aquatopia, Hòn Thơm',
    timeOfDay: 'trua',
    address: 'Gần Công viên nước Aquatopia, Sun World Hon Thom, An Thới, Phú Quốc',
    hours: '10:00 – 17:00',
    summary:
      'Nhà hàng phong cách nhiệt đới trẻ trung ngay gần Aquatopia Water Park, chuyên pizza, pasta và ẩm thực Ý hiện đại.',
    story:
      'Dành cho du khách muốn đổi khẩu vị sang ẩm thực phương Tây giữa đảo Hòn Thơm, Slice of Paradise nổi bật với các loại pizza đế giòn, pasta sốt tươi và món Ý hiện đại. Vị trí thuận tiện ngay cạnh Aquatopia Water Park cùng không gian nhiệt đới phóng khoáng giúp nơi đây trở thành điểm nạp năng lượng nhanh gọn và ngon miệng.',
    signatureDishes: ['Pizza nướng kiểu Ý', 'Pasta & mì Ý hiện đại', 'Đồ uống giải nhiệt nhiệt đới'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_24417/AD_4nXdySApq9Njn61X_ZVsoBX5AF8c9tvzmG7Vpfawl2NoA-_2dnDA0TMsTRRDnrlSxOUfCfF5WJP4JWtt76I8uzUYdFnSZM8V9Wg5lW1E6jHSNGfi3rhEvgPBSOeR5vz2sbQZ4gmuRUrZSaLaYxYIUce2IcPcdA1UQ0uqLJmRMG80qDd2llOmx19s%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9598,
    lng: 104.0176,
    source: 'sun-paradise',
  },
  {
    id: 'sun-buns-hon-thom',
    name: 'Sun Buns – Aquatopia Hòn Thơm',
    shortName: 'Sun Buns Hòn Thơm',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Aquatopia, Hòn Thơm',
    timeOfDay: 'trua',
    address: 'Công viên nước Aquatopia, Sun World Hon Thom, An Thới, Phú Quốc',
    hours: '09:30 – 17:00',
    summary:
      'Quầy đồ ăn nhanh tiện lợi cho gia đình và nhóm bạn vui chơi tại Hòn Thơm với burger, gà rán giòn, khoai tây chiên và nước mát.',
    story:
      'Sun Buns là điểm dừng chân được các gia đình có trẻ nhỏ và nhóm bạn trẻ ưa chuộng khi vui chơi cả ngày tại Công viên nước Aquatopia. Thực đơn gọn gàng gồm burger nóng hổi, gà rán giòn rụm, khoai tây chiên và các loại đồ uống mát lạnh cùng thời gian phục vụ nhanh chóng giúp hành trình khám phá không bị gián đoạn.',
    signatureDishes: ['Burger bò & gà giòn', 'Gà rán & khoai tây chiên', 'Combo đồ ăn nhanh & nước giải khát'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_24417/AD_4nXc8cNY7JDBMK_oM37k81kP-tvd44NZAc9xq1cE0Jn2ptqBYhRFeqtcwiWRO61hIhx0suAZHTY0s93kk6hsZR1wnqk8fnWK3Lp5jnaOD6hC1U7dHRcNvBp-EBGADCvKc6ohmwsYrLUXvtZO6yr_19zsUCDczbw78p4XdW5rqCUyrAS_OTvOho48%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9614,
    lng: 104.0195,
    source: 'sun-paradise',
  },
  {
    id: 'sunshine-restaurant-coffee',
    name: 'Sunshine Restaurant & Coffee – Hòn Thơm',
    shortName: 'Sunshine Coffee',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Ga Cáp Treo Hòn Thơm',
    timeOfDay: 'hoang-hon',
    address: 'Khu vực Ga Cáp Treo, Sun World Hon Thom, An Thới, Phú Quốc',
    hours: '08:30 – 17:30',
    summary:
      'Nhà hàng kết hợp quán cà phê thoáng mát ngay gần ga cáp treo Hòn Thơm, phục vụ cà phê, nước ép, trà và bữa ăn nhẹ tiện lợi.',
    story:
      'Tọa lạc ngay gần khu vực ga cáp treo Hòn Thơm, Sunshine Restaurant & Coffee là điểm nghỉ chân thuận tiện trước hoặc sau chuyến vượt biển bằng tuyến cáp treo ba dây dài nhất thế giới. Không gian mở thoáng mát phục vụ đa dạng cà phê, trà trái cây, nước ép tươi và các món ăn nhẹ giàu năng lượng.',
    signatureDishes: ['Cà phê & nước ép nhiệt đới', 'Món ăn nhẹ trước/sau cáp treo', 'Trà giải khát & bánh ngọt'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/thumbnail/SunParadiseLandPhuQuoc/google-doc/post_id_24417/102017/image-thumb__102017__1920/AD_4nXc-v0dSHV1pcKG-d7d_ktJYz0Dkr2iT6dfdPUgrxVLrkVDEeDAAZgOf1TDO_v9k6wgP7wVVD1MWpc72EfPOHhEk72vzeZbKCtBtmKH6cKMGPWsGp5uxJokNuUG6QkC8JW8qSrrc-Eni5koLNdH4zzwj9seQiZfR1PgrI8lOmig31MHMJqO0%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9632,
    lng: 104.0162,
    source: 'sun-paradise',
  },
  {
    id: 'panorama-san-ga-cafe',
    name: 'Panorama Cafe & Sân Ga Cafe – Hòn Thơm',
    shortName: 'Panorama & Sân Ga Cafe',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Đảo Hòn Thơm, Nam Đảo',
    timeOfDay: 'hoang-hon',
    address: 'Khu vực Ga Cáp Treo & Đồi Hướng Biển, Đảo Hòn Thơm, An Thới, Phú Quốc',
    hours: '08:30 – 18:00',
    summary:
      'Hai quán cà phê không gian mở hướng biển và ga cáp treo Địa Trung Hải, điểm nghỉ chân ngắm hoàng hôn và check-in yêu thích tại Hòn Thơm.',
    story:
      'Nếu muốn tìm một góc thư giãn nhẹ nhàng giữa thiên nhiên Hòn Thơm, Panorama Cafe và Sân Ga Cafe là những tọa độ không thể bỏ qua. Với thiết kế mở hướng trọn ra biển trời Nam đảo và khung cảnh ga cáp treo ấn tượng, thực khách có thể vừa thưởng thức cà phê, trà, nước ép, bánh ngọt vừa săn trọn khoảnh khắc hoàng hôn rực rỡ trước giờ trở về đất liền.',
    signatureDishes: ['Cà phê & bánh ngọt ngắm hoàng hôn', 'Trà trái cây & nước ép mát lạnh', 'Không gian check-in hướng biển & ga cáp treo'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_24417/AD_4nXeiaQDyCMbbd7YWTox_uadeR4KU_DYpXEe_j-YbO1DQJrujB8monyygopFM-mkigEczW0P3AWEajNgR2meKGhBfGnhKcwhczqswoa7HkZpunviytvrzcttjBYCaxHq637fAvUN9oSvlqV5ZIge2sAG7jpTWu4nzgPRtt8TppvYQe33rTW7u%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Hòn Thơm',
    lat: 9.9532,
    lng: 104.0218,
    source: 'sun-paradise',
  },
  // 14 Curated Sunset Town Venues (deduplicated across Phú Quốc Trip & Sun World)
  {
    id: 'kungfu-noodle-sunset-town',
    name: 'Kungfu Noodle Phú Quốc',
    shortName: 'Kungfu Noodle',
    category: 'dac-san',
    zone: 'nam-dao',
    zoneLabel: 'Chợ đêm VUI-Fest, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Chợ đêm VUI-Fest Bazaar, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '08:00 – 23:00',
    summary:
      'Quán mì Trung Hoa kéo sợi thủ công trực tiếp bên bờ biển Sunset Town với nước dùng đậm vị, mì hoành thánh, xá xíu gà xé và mì thập cẩm.',
    story:
      'Tọa lạc ngay trung tâm Chợ đêm VUI-Fest Bazaar sát bờ biển Thị trấn Hoàng Hôn, Kungfu Noodle thu hút thực khách nhờ màn biểu diễn kéo mì thủ công tại chỗ của đầu bếp. Sợi mì tươi dai ngon hòa quyện cùng nước súp thanh ngọt đậm đà hương vị Á Đông với các lựa chọn như mì hoành thánh, mì xá xíu gà xé và mì thập cẩm đặc biệt, rất lý tưởng để nạp năng lượng giữa hành trình dạo biển ngắm hoàng hôn.',
    signatureDishes: ['Mì kéo thủ công Kungfu đặc biệt', 'Mì hoành thánh & xá xíu gà xé', 'Mì thập cẩm nước dùng đậm vị'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(33).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(34).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0262,
    lng: 104.0061,
    source: 'phuquoctrip',
  },
  {
    id: 'lagoon-bbq-sunset-town',
    name: 'Nhà hàng Lagoon – BBQ & Vietnamese Cuisine',
    shortName: 'Lagoon BBQ',
    category: 'nuong-lau',
    zone: 'nam-dao',
    zoneLabel: 'Đường Venice, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Căn FB2-05, Đường Venice, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '08:00 – 23:00',
    summary:
      'Không gian sang trọng ôm trọn bờ biển hướng thẳng Cầu Hôn, phục vụ hải sản hấp lạnh kiểu Pháp, set lẩu nướng và thực đơn hơn 50 món Á – Âu.',
    story:
      'Sở hữu không gian kiến trúc tinh tế cùng tầm nhìn trực diện ra Cầu Hôn và mặt biển Nam đảo, Lagoon – BBQ & Vietnamese Cuisine là điểm hẹn lãng mạn cho cặp đôi và gia đình dưới ánh hoàng hôn. Thực đơn hơn 50 món được chế biến bởi đội ngũ bếp 5 sao nổi bật với combo hải sản hấp lạnh kiểu Pháp giữ trọn vị tươi ngọt, các set lẩu nướng cao cấp cùng ẩm thực Việt – Nhật – Hàn phong phú.',
    signatureDishes: ['Combo hải sản hấp lạnh kiểu Pháp', 'Set lẩu & BBQ nướng cao cấp', 'Thực đơn Á – Việt 50+ món'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/478178596_574350582262625_7852650959458348094_n.jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/469512881_529689680062049_2162720147070069637_n.jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/469326286_529689783395372_3942936898908120938_n.jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(36).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0285,
    lng: 104.0046,
    source: 'phuquoctrip',
  },
  {
    id: 'the-gangs-sunset-town',
    name: 'The Gangs Sunset – Thị trấn Hoàng Hôn',
    shortName: 'The Gangs Sunset',
    category: 'nuong-lau',
    zone: 'nam-dao',
    zoneLabel: 'Đường Amalfi, Sunset Town',
    timeOfDay: 'dem',
    address: '65 Đường Amalfi, Thị trấn Hoàng Hôn (Sunset Town), P. An Thới, Phú Quốc',
    hours: '11:00 – 00:00',
    summary:
      'Không gian mở trẻ trung với ban công hướng biển, bia thủ công hợp tác cùng East West và thực đơn nướng đường phố, hàu Miyagi, sò đỏ Nhật.',
    story:
      'Mang không khí "mồi ngon – bia chất" sôi động đến đường Amalfi của Thị trấn Hoàng Hôn, The Gangs Sunset kết hợp khoảng sân ngoài trời thoáng rộng cùng góc ban công lãng mạn cho nhóm bạn và cặp đôi. Điểm nhấn làm nên sức hút của quán là dòng bia thủ công riêng chế tác cùng chuyên gia East West, dùng kèm hàu Nhật Miyagi sashimi, ốc hương sốt Pháp và các combo hải sản – thịt nướng đậm vị.',
    signatureDishes: ['Bia thủ công The Gangs & East West', 'Hàu Nhật Miyagi & ốc hương Pháp', 'Combo hải sản & thịt nướng'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(38).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0273,
    lng: 104.0074,
    source: 'phuquoctrip',
  },
  {
    id: 'green-tree-buffet-sunset-town',
    name: 'Green Tree Buffet SeaFood – Sunset Town',
    shortName: 'Green Tree Buffet',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Thị trấn Hoàng Hôn, Nam Đảo',
    timeOfDay: 'hoang-hon',
    address: 'Căn FB3-03, Thị trấn Hoàng Hôn (Sunset Town), P. An Thới, Phú Quốc',
    hours: '08:00 – 22:00',
    summary:
      'Nhà hàng buffet hải sản hơn 100 món tươi sống gồm tôm tích, bề bề, tôm mũ ni, ghẹ, sashimi và các loại thịt nướng cùng tầm nhìn hoàng hôn.',
    story:
      'Tọa lạc tại khu vực FB3-03 với cả không gian trong nhà ấm cúng lẫn khu vực ngoài trời ngắm trọn Thị trấn Hoàng Hôn, Green Tree Buffet SeaFood là lựa chọn được nhiều gia đình yêu thích. Quầy buffet quy tụ hơn 100 món hải sản Phú Quốc như mực ống, bề bề, tôm mũ ni, ghẹ, sashimi cá hồi – cá ngừ bên cạnh quầy nướng đa dạng và tráng miệng kem tươi, chè, trái cây phong phú.',
    signatureDishes: ['Buffet 100+ hải sản Phú Quốc tươi sống', 'Tôm mũ ni, bề bề, ghẹ & sashimi', 'Quầy thịt nướng & tráng miệng đa dạng'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(40).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(41).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(42).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0246,
    lng: 104.0088,
    source: 'phuquoctrip',
  },
  {
    id: 'draft-beer-sunset-town',
    name: 'Draft Beer Phú Quốc – Hải sản & Bia',
    shortName: 'Draft Beer Sunset',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Ga Ánh Dương, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Căn FB 03-02, Khu vực Cáp treo Ánh Dương, Sunset Town, P. An Thới, Phú Quốc',
    hours: '09:30 – 23:00',
    summary:
      'Nhà hàng ngoài trời hướng trọn Cầu Hôn và sân khấu Kiss of the Sea — vừa thưởng thức gỏi cá trích, chả cá Phú Quốc, bề bề xóc tỏi vừa uống bia tươi ngắm pháo hoa.',
    story:
      'Sở hữu vị trí "triệu đô" ngay gần ga Cáp treo Ánh Dương với không gian hai khu vực trong nhà và ngoài trời hướng thẳng ra Cầu Hôn cùng sân khấu Kiss of the Sea, Draft Beer là tọa độ lý tưởng để ăn tối và xem pháo hoa hằng đêm. Thực đơn đậm hương vị bản địa với gỏi cá trích, chả cá Phú Quốc, bề bề xóc tỏi, ốc hương nướng, cá mú hấp xì dầu và cơm rang cá mặn dùng kèm bia tươi mát lạnh.',
    signatureDishes: ['Gỏi cá trích & chả cá Phú Quốc', 'Bề bề xóc tỏi & cá mú hấp xì dầu', 'Bia tươi nhập khẩu ngắm pháo hoa'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(43).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/479697360_638971828642676_2328131552498558110_n.jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/480122402_638971505309375_7820829571254054607_n.jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sun World Sunset Town',
    lat: 10.0235,
    lng: 104.0094,
    source: 'phuquoctrip',
  },
  {
    id: 'yushima-japanese-sunset-town',
    name: 'Yushima Japanese Restaurant',
    shortName: 'Yushima Japanese',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Địa Trung Hải, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Căn FB3-04B, Khu Đô Thị Sun Premier Village Primavera, Địa Trung Hải, P. An Thới, Phú Quốc',
    hours: '14:00 – 22:00',
    summary:
      'Nhà hàng Nhật Bản với quầy bếp mở tinh tế, nổi bật với sashimi cá mú – cá nhồng Phú Quốc, mì ramen tươi chuẩn vị Nhật và rượu Sake.',
    story:
      'Yushima mang tinh thần ẩm thực xứ sở hoa anh đào đến Thị trấn Hoàng Hôn từ lối bài trí tối giản đến quầy bếp mở để thực khách chiêm ngưỡng từng công đoạn chế biến tỉ mỉ. Nguyên liệu biển địa phương như cá mú, cá nhồng, cá thu, mực được xử lý tinh tế thành những phần sashimi tươi giòn, dùng kèm mì ramen nấu chuẩn Nhật, mì soba lạnh và các dòng rượu Sake, rượu mận đặc sắc.',
    signatureDishes: ['Sashimi cá mú & cá nhồng Phú Quốc', 'Mì Ramen & Soba lạnh chuẩn Nhật', 'Rượu Etsuno Sake & rượu mận Nhật'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(45).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(46).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(47).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0241,
    lng: 104.0079,
    source: 'phuquoctrip',
  },
  {
    id: 'lucia-phu-quoc-sunset-town',
    name: 'Lucia Phú Quốc – Restaurant & Bar',
    shortName: 'Lucia Phú Quốc',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Đường Venice, Sunset Town',
    timeOfDay: 'dem',
    address: 'Căn FB2-06, Đường Venice, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '15:00 – 01:30',
    summary:
      'Tổ hợp nhà hàng – bar sang trọng nhìn thẳng Cầu Hôn với cua nướng phô mai, thịt bò Iberico, cocktail sáng tạo, live band và tiệc DJ đêm.',
    story:
      'Mang phong cách giao thoa cổ điển và hiện đại rực rỡ sắc màu Địa Trung Hải, Lucia Phú Quốc sở hữu không gian nhà hàng hướng thẳng Cầu Hôn và góc ngắm pháo hoa tuyệt đẹp bên biển. Thực đơn tinh tuyển gồm hàu tươi sống, cua nướng phô mai, cá bỏ lò, bò Iberico thượng hạng kết hợp thực đơn bar đặc sắc, thường xuyên khuấy động buổi tối bằng live band và DJ sôi động.',
    signatureDishes: ['Cua nướng phô mai & cá bỏ lò', 'Thịt bò Iberico & hàu tươi sống', 'Cocktail Bar, Live Band & ngắm pháo hoa'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(48).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(50).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(51).jpg',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(49).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0292,
    lng: 104.0041,
    source: 'phuquoctrip',
  },
  {
    id: 'sorrento-restaurant-bar-sunset-town',
    name: 'Sorrento Restaurant & Bar – Sunset Town',
    shortName: 'Sorrento Restaurant',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Đường Sorrento, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Căn FB03-01, Đường Sorrento, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '09:00 – 23:00',
    summary:
      'Nhà hàng 5 sao ngay sát ga Ánh Dương và sân khấu Kiss of the Sea, trứ danh với lẩu hải sâm Sorrento, lẩu ghẹ, lẩu nấm tràm bào ngư.',
    story:
      'Mang tên con phố sầm uất bậc nhất tại Thị trấn Hoàng Hôn và tọa lạc cạnh ga Ánh Dương cùng sân khấu Kiss of the Sea, Sorrento Restaurant & Bar ghi dấu ấn bởi kiến trúc cổ điển ấm áp và view biển xem pháo hoa mãn nhãn. Thực đơn Á – Âu giao hòa đặc sản đảo Ngọc với các món độc quyền như lẩu hải sâm Sorrento, lẩu ghẹ Sorrento, lẩu nấm tràm bào ngư, tôm hùm sốt riêng kèm rượu vang và cocktail.',
    signatureDishes: ['Lẩu hải sâm & lẩu ghẹ sốt Sorrento', 'Lẩu nấm tràm bào ngư & tôm hùm', 'Rượu vang & cocktail ngắm Kiss of the Sea'],
    images: [
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(22).png',
      'https://phuquoctrip.com/files/images/vui-choi-phu-quoc/Sunset%20Town/nh%C3%A0%20h%C3%A0ng/unnamed%20(53).jpg',
    ],
    imageCredit: 'Phú Quốc Trip · Sunset Town',
    lat: 10.0229,
    lng: 104.0086,
    source: 'phuquoctrip',
  },
  {
    id: 'sun-bavaria-gastropub',
    name: 'Sun Bavaria GastroPub – Sunset Town',
    shortName: 'Sun Bavaria GastroPub',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Quảng trường Biển, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Bãi biển Thị trấn Hoàng Hôn (Sunset Town), P. An Thới, Nam Phú Quốc',
    hours: '10:00 – 00:00',
    summary:
      'Nhà hàng mái vòm đỏ biểu tượng bên biển Sunset Town phục vụ bia tươi thủ công, ẩm thực châu Âu – hải sản Phú Quốc và Dinner Show Symphony of the Sea.',
    story:
      'Nổi bật giữa Thị trấn Hoàng Hôn với công trình mái vòm đỏ rực hướng thẳng ra Cầu Hôn và mặt biển, Sun Bavaria GastroPub sở hữu hai tầng cùng tầng lửng mái kính thông tầng rộng mở. Thực khách đến đây để thưởng thức bia tươi thủ công chuẩn vị Đức, thực đơn kết hợp tinh tế giữa món Âu và hải sản Phú Quốc, đồng thời tận hưởng không khí sôi động ngay sát sân khấu show Bản giao hưởng đại dương – Symphony of the Sea.',
    signatureDishes: ['Bia tươi thủ công chuẩn Bavaria', 'Ẩm thực châu Âu & hải sản Phú Quốc', 'Dinner Show Symphony of the Sea'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_17561/AD_4nXeSs0SSu6vLch8Kg3UdF9LwdoxJjmPafB_Pi2oCNn22anQuS_zyxZXQTk3y7928FsfbbCUnQnku4AMD1qcEyoroMCoNVY0vTGmb9tXIzedGrzQCt8MTwsZnPishy2Z59OyTbWPkCSJYj5v3wYCIyq_LMy7lyvHHhvDxIpmk0zgsSvCn.webp',
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_17561/AD_4nXc6Mh5UaWOcD1hFreEnQuN2GL3SKrZwHylItmOa5FYfJFAqXN5O6usj3XIxnSIEJKzKZxkGNF5A7ovDOIdul2nrUJCtpeUJJ4C4_ij6UzxZXQ7HS2kI-m8zfgpwXHCYjwaOSUbx8MTTcQ9WRg5KmEzWZ4TZd9c3zjvpPDlvXMFJHZz06KA.webp',
    ],
    imageCredit: 'Sun World · Sunset Town',
    lat: 10.0277,
    lng: 104.0055,
    source: 'sunworld',
  },
  {
    id: 'gion-bar-sunset-town',
    name: 'Giòn Bar – Chợ đêm VUI-Fest Bazaar',
    shortName: 'Giòn Bar Sunset',
    category: 'cho-dem',
    zone: 'nam-dao',
    zoneLabel: 'VUI-Fest Bazaar, Sunset Town',
    timeOfDay: 'dem',
    address: 'Khu Chợ đêm VUI-Fest Bazaar, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '16:00 – 00:00',
    summary:
      'Quán bar phong cách phóng khoáng trong lòng VUI-Fest Bazaar với đồ uống mát lạnh, khoai tây chiên muối tỏi, thịt cừu nướng và nhạc đêm ven biển.',
    story:
      'Nằm giữa không khí lễ hội của Chợ đêm VUI-Fest Bazaar, Giòn Bar là chốn dừng chân "chill" đúng điệu để thư giãn sau khi dạo chợ, ngắm hoàng hôn hay nghe nhạc đêm. Thực khách yêu thích quán nhờ không gian mở thoải mái, đồ uống mát lạnh cùng loạt món nhậu nhẹ dễ chia sẻ như thịt cừu nướng thơm lừng và khoai tây chiên muối tỏi.',
    signatureDishes: ['Thịt cừu nướng', 'Khoai tây chiên muối tỏi', 'Đồ uống chill & nhạc đêm VUI-Fest'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_17561/AD_4nXc4OzbuwMKZEwG35hLvMnYz4aEGbNMCM0I_TpUJs_oiJ7fX3DJWtMAF7EJvVs3qXemOagT984XOLskZUso7VWeQmFcxtYJhLpfyPcrTqXwBOMttyXMBRD4XaSQBDrCYhUjUE18QYaSL2pSV2081vG0lHLTvaPCK96av1g-CaN5AH0OZ3j8.webp',
    ],
    imageCredit: 'Sun World · Sunset Town',
    lat: 10.0258,
    lng: 104.0057,
    source: 'sunworld',
  },
  {
    id: 'eric-kayser-sunset-town',
    name: 'Tiệm bánh Eric Kayser – Sunset Bazaar',
    shortName: 'Eric Kayser Sunset',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Sunset Bazaar, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Khu Sunset Bazaar, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '08:00 – 22:00',
    summary:
      'Cửa hàng Maison Kayser đầu tiên tại đảo Ngọc, phục vụ bánh mì men tự nhiên, bánh ngọt Pháp tinh tế và trà chiều bên bờ biển Nam đảo.',
    story:
      'Là dấu ấn đầu tiên của thương hiệu bánh nổi tiếng Maison Kayser tại Phú Quốc, Tiệm bánh Eric Kayser mang hương vị bánh mì và bánh ngọt Pháp chuẩn mực đến khu phố Sunset Bazaar. Không gian tinh tế bên biển đặc biệt lý tưởng cho một buổi trà chiều thư thái, nhâm nhi croissant bơ thơm hay chọn bánh tráng miệng sau bữa tối tại Thị trấn Hoàng Hôn.',
    signatureDishes: ['Bánh mì & Croissant chuẩn Pháp', 'Bánh ngọt thủ công Maison Kayser', 'Trà chiều & cà phê ngắm biển'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_17561/AD_4nXfqj6GAjB9oiTNrELGAwWtEMSPB3vC7_Z_BxJxcJgDNFZaUXViHAWy4fOuqzCXqW76bxycqJijlpwPNVEfuL-2efUxInUp-3w1TzoZJLGIv3bH4b4lER_M7cRA1YJoUTMrcNnC96uoWCFca005FKdZAQPeSMcI-MlLZWiAEr8lQniHo.webp',
    ],
    imageCredit: 'Sun World · Sunset Town',
    lat: 10.0251,
    lng: 104.0069,
    source: 'sunworld',
  },
  {
    id: 'tau-hu-di-tu-sunset-town',
    name: 'Tàu hũ Dì Tư – Chợ đêm VUI-Fest',
    shortName: 'Tàu hũ Dì Tư',
    category: 'cho-dem',
    zone: 'nam-dao',
    zoneLabel: 'VUI-Fest Bazaar, Sunset Town',
    timeOfDay: 'dem',
    address: 'Chợ đêm VUI-Fest Bazaar, Thị trấn Hoàng Hôn, P. An Thới, Phú Quốc',
    hours: '16:30 – 23:30',
    summary:
      'Món tráng miệng bình dị giữa chợ đêm VUI-Fest với chén tàu hũ nóng thơm mùi đậu nành, nước đường gừng ấm và topping nhà làm thanh mát.',
    story:
      'Giữa không khí nhộn nhịp của Chợ đêm VUI-Fest Bazaar, Tàu hũ Dì Tư giữ chân du khách bằng hương vị đường phố gần gũi và nhẹ bụng. Từng chén tàu hũ mịn nóng tỏa mùi đậu nành tự nhiên hòa cùng nước đường gừng ngọt dịu và trân châu, thạch topping nhà làm mang đến cái kết êm ái cho buổi tối dạo chơi Thị trấn Hoàng Hôn.',
    signatureDishes: ['Tàu hũ nóng nước đường gừng', 'Tàu hũ trân châu lá dứa nhà làm', 'Tráng miệng nhẹ bụng chợ đêm'],
    images: ['/src/assets/images/tau_hu_di_tu_sunset_1796982751114.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Sun World',
    lat: 10.0265,
    lng: 104.0068,
    source: 'sunworld',
  },
  {
    id: 'sunset-tiger-tea-sunset-town',
    name: 'Sunset Tiger Tea – Thị trấn Hoàng Hôn',
    shortName: 'Sunset Tiger Tea',
    category: 'cho-dem',
    zone: 'nam-dao',
    zoneLabel: 'Thị trấn Hoàng Hôn, Nam Đảo',
    timeOfDay: 'hoang-hon',
    address: 'Phố đi bộ Thị trấn Hoàng Hôn (Sunset Town), P. An Thới, Phú Quốc',
    hours: '14:00 – 23:00',
    summary:
      'Quán trà sữa và thức uống pha chế công thức riêng tiện lợi cho du khách vừa dạo phố biển Địa Trung Hải vừa ngắm hoàng hôn.',
    story:
      'Sunset Tiger Tea là điểm dừng chân trẻ trung dành cho du khách thích vừa thong thả dạo bước qua những con phố sắc màu của Sunset Town vừa nhâm nhi ly trà mát lạnh. Thực đơn đa dạng từ trà sữa trân châu đường đen đến các dòng trà trái cây pha chế theo công thức riêng dễ uống cho mọi lứa tuổi.',
    signatureDishes: ['Trà sữa trân châu đường đen', 'Trà trái cây nhiệt đới pha chế riêng', 'Thức uống mang đi dạo phố biển'],
    images: ['/src/assets/images/sunset_tiger_tea_1796982751233.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Sun World',
    lat: 10.0243,
    lng: 104.0062,
    source: 'sunworld',
  },
  {
    id: 'cafe-runam-sunset-town',
    name: 'Cafe RuNam – Nhà Lục Giác Sunset Town',
    shortName: 'Cafe RuNam',
    category: 'bistro-au',
    zone: 'nam-dao',
    zoneLabel: 'Nhà Lục Giác, Sunset Town',
    timeOfDay: 'hoang-hon',
    address: 'Khu Nhà Lục Giác, cạnh sân khấu Kiss of the Sea, Sunset Town, P. An Thới, Phú Quốc',
    hours: '08:00 – 23:00',
    summary:
      'Không gian cà phê mở yên tĩnh bên cạnh sân khấu Kiss of the Sea với tầm nhìn trực diện Cầu Hôn, biển trời hoàng hôn và pháo hoa buổi tối.',
    story:
      'Tọa lạc tại khu Nhà Lục Giác ngay bên cạnh sân khấu Kiss of the Sea, Cafe RuNam mang đến khoảng lặng sang trọng giữa tâm điểm giải trí của Thị trấn Hoàng Hôn. Từ không gian mở hướng thẳng ra biển và Cầu Hôn biểu tượng, thực khách có thể thư thái thưởng thức cà phê Việt tinh tuyển từ chiều hoàng hôn cho tới khoảnh khắc pháo hoa rực sáng bầu trời đêm.',
    signatureDishes: ['Cà phê Việt tinh tuyển RuNam', 'Trà, bánh ngọt & thức uống chiều', 'Góc ngắm Cầu Hôn & pháo hoa trực diện'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_17561/AD_4nXclDrHyLWSK05Jp0JSI9GhDd0KqsyyBN0FB1Ud7wDRa_KCDVhevYNypIeVqvd8IVKsKu4OiJacugmPXTxO6fNOzYwOb6Btn7lRThzncR5gIZ6d4u5Kh0hRYgkWWj6cP4B3RVcAPaAh6xT8TA8DyLqS3Vavn9VLARZitDglvkwM5A_KL.webp',
    ],
    imageCredit: 'Sun World · Sunset Town',
    lat: 10.0298,
    lng: 104.0036,
    source: 'sunworld',
  },
  // 7 Famous Seafood Rafts & Eateries at Làng chài Hàm Ninh (Sun Paradise Land)
  {
    id: 'nha-be-thuan-kieu-2',
    name: 'Nhà bè Thuận Kiều 2 – Hàm Ninh',
    shortName: 'Nhà bè Thuận Kiều 2',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Cầu cảng Làng chài Hàm Ninh',
    timeOfDay: 'trua',
    address: 'Khu vực Cầu cảng, Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '08:00 – 22:00',
    summary:
      'Nhà bè nổi tiếng ngay cầu cảng Hàm Ninh với không gian thoáng rộng nhìn ra biển Đông, chuyên hải sản tươi chọn tại bè chế biến giữ vị nguyên bản.',
    story:
      'Tọa lạc ngay khu vực Cầu cảng Làng chài Hàm Ninh, Nhà bè Thuận Kiều 2 gây ấn tượng với không gian thoáng mở vươn ra mặt biển lộng gió và cách bài trí gọn gàng, gần gũi. Hải sản tại bè được tuyển chọn tươi sống mỗi ngày từ tàu ngư dân và chế biến chú trọng giữ trọn vị ngọt tự nhiên của ghẹ Hàm Ninh, tôm hùm, cá biển và các loại ốc.',
    signatureDishes: ['Ghẹ Hàm Ninh hấp chọn tại bè', 'Tôm hùm & cá biển tươi sống', 'Ốc hương & sò nướng muối ớt'],
    images: ['/src/assets/images/thuan_kieu_ham_ninh_1796982752047.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Sun Paradise Land',
    lat: 10.1786,
    lng: 104.0518,
    source: 'sun-paradise',
  },
  {
    id: 'nha-be-be-ghe-ham-ninh',
    name: 'Nhà bè Bé Ghẹ – Làng chài Hàm Ninh',
    shortName: 'Nhà bè Bé Ghẹ',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Ấp Rạch Hàm, Hàm Ninh',
    timeOfDay: 'trua',
    address: 'Ấp Rạch Hàm, Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '09:00 – 22:00',
    summary:
      'Nhà bè bình dân được yêu thích tại Rạch Hàm nhờ món cá mú hấp xì dầu, hàu nướng phô mai, nhum nướng mỡ hành và hải sản xào nấm tràm.',
    story:
      'Nằm tại ấp Rạch Hàm thuộc làng chài Hàm Ninh, Nhà bè Bé Ghẹ mang phong cách dân dã thân thiện nhưng chinh phục thực khách bằng thực đơn đa dạng và mức giá dễ chịu. Ngoài món ghẹ Hàm Ninh chắc thịt và cơm ghẹ trứ danh, quán còn nổi tiếng với cá mú hấp xì dầu ngọt thanh, hàu nướng phô mai béo ngậy, tôm mũ ni cháy tỏi và các món hải sản xào nấm tràm thơm lừng.',
    signatureDishes: ['Cá mú hấp xì dầu & ghẹ Hàm Ninh', 'Hàu nướng phô mai & nhum mỡ hành', 'Hải sản xào nấm tràm & cơm ghẹ'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_20361/AD_4nXe7mQEYffUdh622_I2ymSdsKiirSijQ3OycELfiSh2NFmmVhT4a3VLnpvvAZLij95xBS2pW4ziyTXpSKBTgLmQcO6LeqidBsWW8bchQmnx2FP0GxkAXeJ01PV610OgVF0q86B90etofr5FZPyL4qjffKFvemJY4HypzSvPxP4-s4__03VqY%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Làng chài Hàm Ninh',
    lat: 10.1812,
    lng: 104.0485,
    source: 'sun-paradise',
  },
  {
    id: 'son-trang-quan-ham-ninh',
    name: 'Sơn Trang Quán – Làng chài Hàm Ninh',
    shortName: 'Sơn Trang Quán',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Cuối Làng chài Hàm Ninh',
    timeOfDay: 'hoang-hon',
    address: 'Cuối tuyến Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '09:00 – 22:00',
    summary:
      'Góc thưởng thức hải sản yên bình cuối làng chài Hàm Ninh với tôm tít nướng mỡ hành, nhum biển nướng phô mai, mực nhồi và cá mú tươi.',
    story:
      'Nằm yên tĩnh hơn so với khu vực cầu cảng trung tâm, Sơn Trang Quán ở đoạn cuối làng Hàm Ninh phù hợp cho những ai tìm kiếm không gian nhẹ nhàng để thong thả thưởng thức hải sản bên sóng biển. Quán được thực khách đánh giá cao về độ tươi sống và mức giá hợp lý qua các món tủ như tôm tít nướng mỡ hành béo thơm, nhum nướng phô mai bùi ngậy và mực nhồi đậm đà.',
    signatureDishes: ['Tôm tít nướng mỡ hành', 'Nhum biển nướng phô mai', 'Mực nhồi & cá mú tươi Hàm Ninh'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_20361/AD_4nXf3ykZIWK2JapeEE35x6NtI4LpH9laqFG5WbQxnAyZowIA40Kro3SFojAq8VEbESOt6F__OLprIyqpk6FS23DGyW9NajEZRCZPlHLKDD8fZq4jeXcMayqVoV3uRG40YNU_GGioS2DlgAT70-oLoPOC4IyNuEPU37CeiYxWnQS7tT3YV3dTj%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Làng chài Hàm Ninh',
    lat: 10.1748,
    lng: 104.0504,
    source: 'sun-paradise',
  },
  {
    id: 'nha-be-tinh-bien-ham-ninh',
    name: 'Nhà bè Tình Biển – Hàm Ninh',
    shortName: 'Nhà bè Tình Biển',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Làng chài Hàm Ninh',
    timeOfDay: 'hoang-hon',
    address: 'Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '08:30 – 22:00',
    summary:
      'Không gian nhà bè trên mặt biển lãng mạn, nổi bật với ghẹ Hàm Ninh tươi chắc thịt cùng cua, mực, ốc giữ nguyên vị ngọt tự nhiên.',
    story:
      'Nhà bè Tình Biển là một trong những địa chỉ quen thuộc mỗi khi nhắc tới hải sản làng chài Hàm Ninh. Giữa không gian nhà bè lộng gió bồng bềnh trên mặt nước lúc hoàng hôn hay chiều mát, thực khách có thể tự tay chọn những mẻ ghẹ Hàm Ninh chắc thịt, cua biển, mực tươi và ốc hương để chế biến tại chỗ giữ trọn độ ngọt thanh bản địa.',
    signatureDishes: ['Ghẹ Hàm Ninh hấp chắc thịt', 'Cua biển & mực tươi hấp gừng', 'Ốc biển chế biến tại bè'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_20361/AD_4nXfEJDc18wIVzOcJ3PbtXsW8hSKxdPnNs7Q0tWe5mSRW7eZQESmhVFAonnSqS9A2f265AI1S_mXzWo8sxW40UDaYXdZTBZ_CXSzlZw5574gGgMtKitYbCQ4l3bPYljHSKEtwnDH5H2tGTi8Db8wctk-_T_V6fc-lrjWsubfTANOb_ik-Pu-9WLs%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Làng chài Hàm Ninh',
    lat: 10.1774,
    lng: 104.0532,
    source: 'sun-paradise',
  },
  {
    id: 'nha-hang-bien-xanh-ham-ninh',
    name: 'Nhà hàng Biển Xanh – Hàm Ninh',
    shortName: 'Nhà hàng Biển Xanh',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Trung tâm Làng chài Hàm Ninh',
    timeOfDay: 'trua',
    address: 'Trung tâm Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '08:00 – 22:00',
    summary:
      'Địa chỉ nổi danh giữa làng chài Hàm Ninh với lẩu ghẹ đậm vị biển, cá bớp lúc lắc, gỏi cá trích, chả ghẹ sốt nấm và bề bề cháy tỏi.',
    story:
      'Nằm ngay khu vực trung tâm làng chài Hàm Ninh, Nhà hàng Biển Xanh được lòng cả khách đoàn lẫn gia đình nhờ thực đơn đa dạng, phục vụ nhanh và mức giá hợp lý. Thực khách tới đây khó lòng bỏ qua nồi lẩu ghẹ nóng hổi, đĩa gỏi cá trích tươi cuốn bánh tráng, chả ghẹ sốt nấm, bề bề cháy tỏi, sò mai nướng mỡ hành và canh nấm tràm hải sản đậm chất Phú Quốc.',
    signatureDishes: ['Lẩu ghẹ & chả ghẹ sốt nấm', 'Cá bớp lúc lắc & gỏi cá trích', 'Bề bề cháy tỏi & canh nấm tràm'],
    images: ['/src/assets/images/bien_xanh_ham_ninh_1796982751776.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Sun Paradise Land',
    lat: 10.1795,
    lng: 104.0496,
    source: 'sun-paradise',
  },
  {
    id: 'be-ha-quyen-ham-ninh',
    name: 'Bè Hà Quyền – Làng chài Hàm Ninh',
    shortName: 'Bè Hà Quyền',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Làng chài Hàm Ninh',
    timeOfDay: 'trua',
    address: 'Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '08:30 – 22:00',
    summary:
      'Nhà bè được người dân địa phương tin tưởng nhờ nguồn hải sản nuôi thả tươi sống tại chỗ, cân chọn minh bạch và giá cả phải chăng.',
    story:
      'Được nhiều ngư dân và người dân Phú Quốc giới thiệu, Bè Hà Quyền ghi điểm bằng nguồn hải sản tươi sống nuôi ngay dưới lồng bè, phong cách phục vụ chuyên nghiệp và mức giá hợp lý cho phần lớn thực khách. Tại đây, bạn có thể tự chọn hải sản đang bơi, trao đổi cách hấp, nướng hay xào me và thưởng thức trọn vẹn hương vị biển Hàm Ninh.',
    signatureDishes: ['Hải sản sống cân chọn tại bè', 'Ghẹ hấp & tôm hùm Hàm Ninh', 'Mực & ốc biển giá bình dân'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_20361/AD_4nXekdV7GTv6Qv_t0_HN_iTP5a5aeU7SzivGBH9TqzSUz_NFzD8XbZaF-DAv4Io-tu3Q69accWC-6Er5SyGo1PtNqqk4_PuBjJ7oEasZBTuaXpfu62DAt0G3DOPzNpSwBYxfRqigV7LHUu6LsBQZH1-73Wf8a-xkbiMiBYja2Eo_H8RINwlLc%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Làng chài Hàm Ninh',
    lat: 10.1825,
    lng: 104.0512,
    source: 'sun-paradise',
  },
  {
    id: 'nha-hang-kim-cuong-ham-ninh',
    name: 'Nhà hàng Kim Cương – Hàm Ninh',
    shortName: 'Nhà hàng Kim Cương',
    category: 'hai-san',
    zone: 'duong-to',
    zoneLabel: 'Ấp Rạch Hàm, Hàm Ninh',
    timeOfDay: 'trua',
    address: 'Ấp Rạch Hàm, Làng chài Hàm Ninh, Xã Hàm Ninh, Phú Quốc',
    hours: '10:00 – 22:00',
    summary:
      'Nhà hàng hải sản tại ấp Rạch Hàm nổi bật nhờ tốc độ lên món nhanh, hải sản tươi chuẩn vị và phong cách tiếp đón chu đáo.',
    story:
      'Tọa lạc tại ấp Rạch Hàm, Nhà hàng Kim Cương là lựa chọn tin cậy cho những đoàn khách hoặc gia đình muốn thưởng thức hải sản Hàm Ninh tươi ngon mà không phải chờ đợi lâu. Các món ghẹ hấp, tôm mực nướng hay lẩu hải sản được lên món nhanh chóng, nóng hổi cùng thái độ phục vụ nhiệt tình từ đội ngũ nhân viên.',
    signatureDishes: ['Ghẹ Hàm Ninh hấp lên món nhanh', 'Hải sản nướng & hấp giữ vị ngọt', 'Lẩu hải sản gia đình Rạch Hàm'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunParadiseLandPhuQuoc/google-doc/post_id_20361/AD_4nXfJ5x6z0qbO3ZRjiifle4HmWNDJO6W9EQQnSxEnaubhOQr6f8zDjuwx3udaIKxyE0zT0H4_2QZ433EmRzX7L-7VaOETFhGzYqCITxTpaaziydNmpgLM5L4XIfdN8q9p4094atkn8S_YZnlRkf-Gt0r1V5zrX_2MZGnC_aNptR42dkmQXBxwlgY%3Ds2048.webp',
    ],
    imageCredit: 'Sun Paradise Land · Làng chài Hàm Ninh',
    lat: 10.1836,
    lng: 104.0472,
    source: 'sun-paradise',
  },
  // 5 Culinary Spots from Sun World Bãi Sao Guide
  {
    id: 'long-beach-resort-restaurant',
    name: 'Long Beach Resort & Restaurant',
    shortName: 'Long Beach Restaurant',
    category: 'hai-san',
    zone: 'duong-dong',
    zoneLabel: 'Trần Hưng Đạo, Dương Đông · Gợi ý Bãi Sao',
    timeOfDay: 'hoang-hon',
    address: '124 Đường Trần Hưng Đạo, Khu phố 7, P. Dương Đông, Phú Quốc',
    hours: '07:00 – 22:30',
    summary:
      'Nhà hàng quy mô lớn gần biển với thực đơn tôm, ghẹ, hàu, nhum tươi sống và các buổi tiệc BBQ bãi biển dành cho gia đình, nhóm bạn.',
    story:
      'Thường xuyên được du khách kết hợp lựa chọn trong lịch trình khám phá Dương Đông và Bãi Sao, Long Beach Resort & Restaurant sở hữu khuôn viên rộng rãi sát bờ biển cùng nhiều khu vực dùng bữa thoáng đãng. Thực đơn phong phú với tôm, ghẹ, hàu, nhum và cá biển chế biến đa dạng bên cạnh dịch vụ tiệc BBQ ngoài trời ngay trên bãi biển đầy hứng khởi.',
    signatureDishes: ['Tiệc BBQ hải sản trên bãi biển', 'Tôm, ghẹ, hàu & nhum tươi sống', 'Hải sản nướng & lẩu cho đoàn đông'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_36239/ALKuztZZlKfOadMXm174MBr4w_g_aA6qp1R9hXHfZWEEoDGpxj-VR4iKJaMh11VF44eU2S813qQ7TCo2PqdkS85Gk1cND3IRbpcKY-iFIKeaBOYkco66k6yAf9MVce961LMTF1PhgE9pZAy4ncz-bAf8XaLlp0WzWHJyb_j116dMF-U41z8Uactf%3Ds2048.webp',
    ],
    imageCredit: 'Sun World · Phú Quốc',
    lat: 10.1984,
    lng: 103.9636,
    source: 'sunworld',
  },
  {
    id: 'quan-my-lan-bai-sao',
    name: 'Quán Mỹ Lan – Bãi Sao',
    shortName: 'Quán Mỹ Lan Bãi Sao',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Bãi Sao, An Thới',
    timeOfDay: 'trua',
    address: 'Ấp 4 (Bãi Sao), P. An Thới, Nam Đảo Phú Quốc',
    hours: '08:00 – 22:00',
    summary:
      'Không gian chòi lá mở sát mép sóng Bãi Sao phục vụ còi biên mai, lẩu cá nhám, nhum nướng mỡ hành cùng thực đơn Việt – Âu đa dạng.',
    story:
      'Quán Mỹ Lan là địa chỉ quen thuộc của du khách sau khi tắm biển và vui chơi tại Bãi Sao. Thiết kế chòi lá rộng thoáng sát bờ cát trắng giúp thực khách vừa đón gió biển mát lành vừa thưởng thức những đặc sản tươi sống như còi biên mai nướng, lẩu cá nhám, nhum nướng mỡ hành bên cạnh thực đơn món Việt – Âu hợp khẩu vị cả gia đình.',
    signatureDishes: ['Còi biên mai nướng & lẩu cá nhám', 'Nhum biển nướng mỡ hành', 'Hải sản Bãi Sao & món Việt – Âu'],
    images: ['/src/assets/images/my_lan_bai_sao_1796982751417.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Sun World',
    lat: 10.0568,
    lng: 104.0368,
    source: 'sunworld',
  },
  {
    id: 'paradiso-bai-sao',
    name: 'Paradiso Restaurant – Bãi Sao',
    shortName: 'Paradiso Bãi Sao',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Bãi Sao, An Thới',
    timeOfDay: 'trua',
    address: 'Ấp 4 (Bãi Sao), P. An Thới, Nam Đảo Phú Quốc',
    hours: '08:00 – 21:00',
    summary:
      'Nhà hàng ngay trên bãi cát trắng Bãi Sao nổi tiếng với cơm chiên ghẹ, hải sản tươi, hàng dừa cổ thụ và chiếc xích đu biểu tượng hướng ra biển xanh.',
    story:
      'Tọa lạc ngay trên dải cát trắng mịn của Bãi Sao dưới bóng hàng dừa cổ thụ, Paradiso vừa là nhà hàng hải sản thoáng đãng vừa là góc check-in trứ danh với những chiếc xích đu vươn ra mặt nước xanh ngọc. Du khách đến đây sau khi tắm biển thường gọi đĩa cơm chiên ghẹ thơm lừng, các món hải sản tươi và dừa tươi giải nhiệt với mức giá dễ chịu.',
    signatureDishes: ['Cơm chiên ghẹ Bãi Sao', 'Hải sản tươi & nước dừa mát lạnh', 'Xích đu bãi biển & hàng dừa check-in'],
    images: ['/src/assets/images/paradiso_bai_sao_1796982754137.jpg'],
    imageCredit: 'Ảnh minh họa biên tập · Gợi ý từ Sun World',
    lat: 10.0551,
    lng: 104.0381,
    source: 'sunworld',
  },
  {
    id: 'quan-bai-sao',
    name: 'Quán Bãi Sao – Hải sản ven biển',
    shortName: 'Quán Bãi Sao',
    category: 'hai-san',
    zone: 'nam-dao',
    zoneLabel: 'Bãi Sao, An Thới',
    timeOfDay: 'trua',
    address: 'Bãi Sao, P. An Thới, Nam Đảo Phú Quốc',
    hours: '08:00 – 21:30',
    summary:
      'Quán ăn bình dân không gian rộng thoáng sát bờ biển Bãi Sao, nổi bật với cơm ghẹ, gỏi cá trích, còi biên mai nướng cùng thực đơn Á – Âu.',
    story:
      'Nằm ngay sát bờ biển Bãi Sao, Quán Bãi Sao là điểm dừng chân thân thiện với túi tiền cho các nhóm bạn du lịch tự túc và gia đình. Thực đơn tại quán phong phú từ đặc sản địa phương như cơm ghẹ, gỏi cá trích, còi biên mai nướng đến món Việt và món Âu – Nga dễ chọn, kết hợp không khí biển xanh thoáng mát.',
    signatureDishes: ['Cơm ghẹ & gỏi cá trích Bãi Sao', 'Còi biên mai nướng', 'Hải sản tươi bình dân sát biển'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_36239/ALKuztYqIx5vFhE58Qg6mIT9g6HGnas7PjT_MUWdYwUVl2EuRcSIysP0RfKw4bzi_RCzEg2lGG7ExoRjGL-FgIsXHw0shK-tX7utMMLCCAhdVAIOaik0hQjLm-o890ayAW_9-OPSopfqXhToW1DWc_iSTTmr9uiHDNCsU-ghYHNVQILNbQqLxY0F%3Ds2048.webp',
    ],
    imageCredit: 'Sun World · Bãi Sao Phú Quốc',
    lat: 10.0534,
    lng: 104.0358,
    source: 'sunworld',
  },
  {
    id: 'quan-ai-si-bungalow-bai-sao',
    name: 'Quán Ai Si Bungalow – Bãi Sao',
    shortName: 'Ai Si Bungalow',
    category: 'dac-san',
    zone: 'nam-dao',
    zoneLabel: 'Bãi Sao, An Thới',
    timeOfDay: 'trua',
    address: 'Bãi Sao, P. An Thới, Nam Đảo Phú Quốc',
    hours: '07:30 – 21:30',
    summary:
      'Không gian ăn uống yên bình gần biển Bãi Sao chuyên các món cơm Việt truyền thống mộc mạc, đậm đà và giá cả nhẹ nhàng.',
    story:
      'Khác với nhiều nhà hàng phục vụ đa dạng ẩm thực quốc tế quanh Bãi Sao, Ai Si Bungalow giữ nét mộc mạc với thực đơn tập trung vào các món ăn truyền thống Việt Nam đậm đà hương vị nhà nấu. Không gian gần gũi thiên nhiên, đón gió biển mát lành cùng mức giá dễ chịu biến nơi đây thành chốn nghỉ chân bình yên sau buổi sáng tắm biển.',
    signatureDishes: ['Mâm cơm Việt truyền thống đảo Ngọc', 'Hải sản chế biến dân dã đậm đà', 'Không gian bungalow yên bình sát biển'],
    images: [
      'https://sun-ecommerce-cdn.azureedge.net/ecommerce/service-sites/asset/SunWorldHaNam/google-doc/post_id_36239/ALKuztYqC9EsQFqw4_inAEMSli8qdwtF3tQErx1587W6rqNEB6Eeg1iMRoM5EXdWr7qWDw3BI5wdE61n6yBlzpZfmd2IgdimTkT97v6V-Wrkyg0INVPtMijFSVk9IgZ0ZN1DeyiIwbdgbSDmdm2kk4o9dXEpdhxm4Wr6mlttP05FDxHJXeJAMcm3%3Ds2048.webp',
    ],
    imageCredit: 'Sun World · Bãi Sao Phú Quốc',
    lat: 10.0585,
    lng: 104.0342,
    source: 'sunworld',
  },
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    id: 'sang',
    index: '01',
    timeRange: '06:30 – 10:30',
    title: 'Sáng Đảo Ngọc — Nồi Nước Dùng Đánh Thức Vị Giác',
    subtitle: 'Bún quậy tươi ép tại chỗ · Bún kèn cốt dừa · Hủ tiếu mực · Bánh canh ghẹ',
    accent: '#42AE85',
    textOnAccent: '#FFFFFF',
    narrative:
      'Bình minh ở Dương Đông bắt đầu từ hơi nghi ngút của những nồi nước dùng ninh ngọt vị cá biển và ghẹ tươi. Thực khách tự tay quậy chén nước chấm tắc ớt đỏ au tại Kiến – Xây, hít hà mùi sả tỏi quyện nước cốt dừa béo ngậy của tô bún kèn Út Lượm, hay gọi một tô hủ tiếu mực Tư Hường và bánh canh ghẹ Quốc Anh nóng hổi trên trục đường 30/4 và Nguyễn Trung Trực.',
    quote: '“Hương vị thanh ngọt của sợi bún tươi ép tại chỗ cùng chén nước chấm tự pha khiến bạn nhớ mãi một sớm Phú Quốc.”',
    heroImage: 'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu1.jpg',
    heroCaption: 'Bún quậy Kiến – Xây — sợi bún tươi, chả tôm cá và chén nước chấm tự pha trứ danh.',
    featuredPlaceIds: [
      'bun-quay-kien-xay',
      'bun-ken-ut-luom',
      'hu-tieu-muc-tu-huong',
      'banh-canh-ghe-quoc-anh',
    ],
  },
  {
    id: 'trua',
    index: '02',
    timeRange: '11:00 – 15:30',
    title: 'Trưa Biển Lặng — Từ Làng Chài Nhà Bè Đến Tán Rừng Xanh',
    subtitle: 'Hải sản đánh bắt trong ngày · Gỏi cá trích · Nấm tràm · Ẩm thực chay tinh tế',
    accent: '#24A4D3',
    textOnAccent: '#FFFFFF',
    narrative:
      'Khi nắng đứng bóng, hành trình ẩm thực rẽ về những không gian khoáng đạt: ngồi trên nhà bè gỗ lợp lá Con Sao giữa sóng nước Rạch Vẹm tự tay chọn hải sản, ẩn mình dưới tán cây cổ thụ ở Tree House Cửa Cạn thưởng thức rau thảo mộc tự trồng, hay trở về Dương Đông – Dương Tơ khám phá hải sản bể kính Ra Khơi, Trùng Dương Marina, Nhà Ghẹ, mâm cơm Quán Việt và ẩm thực chay thanh tịnh tại Lá Gốm.',
    quote: '“Hải sản vừa kéo từ biển khơi, rau thảo mộc hái ngay tại vườn — sự tươi nguyên chính là gia vị đắt giá nhất của đảo Ngọc.”',
    heroImage: 'https://cdn3.ivivu.com/2025/10/51356434_2231994280389286_8115075878108528640_n.jpg',
    heroCaption: 'Hải sản tươi sống đánh bắt trong ngày tại Quán Ra Khơi Phú Quốc.',
    featuredPlaceIds: [
      'quan-ra-khoi',
      'con-sao-quan',
      'tree-house-phu-quoc',
      'nha-hang-la-gom',
    ],
  },
  {
    id: 'hoang-hon',
    index: '03',
    timeRange: '16:30 – 19:00',
    title: 'Hoàng Hôn Đỏ Lửa — Bàn Tiệc Giữa Biển Trời & Đồi Cao',
    subtitle: 'Săn hoàng hôn bờ Tây · Pizza cá trích sáng tạo · Skybar toàn cảnh · Sunset Town',
    accent: '#AB69CE',
    textOnAccent: '#FFFFFF',
    narrative:
      'Khoảnh khắc rực rỡ nhất trong ngày ở Phú Quốc là khi mặt trời nhuộm vàng bờ biển phía Tây. Từ ghềnh đá sóng vỗ tại On The Rocks (Mango Bay), tầng 2 lộng gió của Xin Chào Seafood, đỉnh Đồi Sao Mai ở Chuồn Chuồn Bistro, đến chiếc Pizza cá trích có một không hai tại The Home Pizza hay dạo bước xuống Thị trấn Hoàng Hôn Nam Đảo — mỗi bàn ăn là một khung tranh sống động.',
    quote: '“Vừa thưởng thức bữa ăn Á – Âu tinh tế, vừa chiêm ngưỡng hoàng hôn buông xuống đại dương.”',
    heroImage: 'https://cdn3.ivivu.com/2023/11/mon-an-ngon-phu-quoc-ivivu40.jpg',
    heroCaption: 'Nhà hàng On The Rocks bên bờ biển Mango Bay lúc chiều tà.',
    featuredPlaceIds: [
      'on-the-rocks',
      'nha-hang-xin-chao',
      'chuon-chuon-bistro',
      'the-home-pizza',
    ],
  },
  {
    id: 'dem',
    index: '04',
    timeRange: '19:00 – 00:00',
    title: 'Đêm Rực Rỡ — Chợ Đêm, Lửa Trại & Pháo Hoa Đại Dương',
    subtitle: 'Chợ đêm Dương Đông · VUI-Fest Bazaar · Sun Bavaria · Lẩu dê & BBQ',
    accent: '#E1674C',
    textOnAccent: '#FFFFFF',
    narrative:
      'Phú Quốc về đêm không ngủ. Phía trung tâm rộn ràng ánh đèn Chợ đêm Dương Đông, mùi lẩu dê Cây Dương thơm lừng phố Mạc Cửu và bếp nướng BBQ KOZE đỏ lửa. Phía Bắc đảo là quán nhậu bình dân Quán Quen và đêm bar biển đốt lửa trại tại Hải Đăng Gành Dầu. Còn tại Nam đảo, Chợ Đêm Vui Phết (VUI-Fest Bazaar), Kiss Bazaar và Sun Bavaria thắp sáng đường bờ biển với bia thủ công, buffet 100+ món và pháo hoa nghệ thuật.',
    quote: '“Khi ánh hoàng hôn nhường chỗ cho phố lên đèn, cả hòn đảo bước vào đại tiệc vị giác và ánh sáng.”',
    heroImage:
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1741/image-thumb__1741__720_jpg/Thi%20tran%20Hoang%20hon%20dong%20khach%20%288%29.c71418c1.jpg',
    heroCaption: 'Thị trấn Hoàng Hôn – Sunset Town rực rỡ ẩm thực và giải trí về đêm (Visit Phú Quốc).',
    featuredPlaceIds: [
      'cho-dem-duong-dong',
      'cho-dem-vui-phet',
      'lau-de-cay-duong',
      'bbq-koze',
    ],
  },
];

export const VISIT_PQ_HUBS = [
  {
    id: 'cho-dem-vui-phet',
    tag: 'Nam Đảo · Bãi biển sáng tạo',
    title: 'Chợ Đêm Vui Phết (VUI-Fest Bazaar)',
    description:
      'Vui Phết – VUI-Fest Bazaar là khu chợ đêm sáng tạo bên biển đầu tiên tại Việt Nam. Với hơn 40 gian hàng ẩm thực và vô vàn sản vật trên toàn quốc cùng đại siêu thị Vietnam Selected.',
    metric: '40+ gian hàng ven biển',
    accent: '#FFCC00',
    image:
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1739/image-thumb__1739__720_jpg/A2..a6c1c848.jpg',
  },
  {
    id: 'cho-dem-duong-dong',
    tag: 'Trung tâm · Nhịp sống bản địa',
    title: 'Chợ đêm Dương Đông',
    description:
      'Chợ đêm Phú Quốc thu hút khách du lịch bởi sự náo nhiệt, đông đúc và là địa điểm nên ghé tại đảo Ngọc để hiểu về đời sống người dân bản địa và thưởng thức hải sản đậm vị địa phương.',
    metric: 'Tâm điểm hải sản đêm',
    accent: '#42AE85',
    image:
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1740/image-thumb__1740__720_jpg/cho%20dem%20phu%20quoc.d04ea8b3.jpg',
  },
  {
    id: 'sunset-town-phu-quoc',
    tag: 'Nam Đảo · Ẩm thực & Pháo hoa',
    title: 'Thị trấn Hoàng Hôn – Sunset Town',
    description:
      'Thị trấn Hoàng hôn Phú Quốc về đêm là một thế giới ẩm thực và giải trí đầy màu sắc với những nhà hàng, cafe và quán bar ven biển nơi du khách chiêm ngưỡng màn trình diễn pháo hoa nghệ thuật hoành tráng.',
    metric: 'Pháo hoa nghệ thuật mỗi đêm',
    accent: '#E1674C',
    image:
      'https://visitphuquoc.com.vn/VisitPhuQuoc/Photo/%E1%BA%A8m%20th%E1%BB%B1c/Giai%20tri%20ve%20dem/1741/image-thumb__1741__720_jpg/Thi%20tran%20Hoang%20hon%20dong%20khach%20%288%29.c71418c1.jpg',
  },
];

export const EDITORIAL_STORIES: EditorialStory[] = [
  {
    id: 'sun-bavaria',
    kicker: 'Dinner Show & Buffet · Nam Đảo',
    title: 'Nhà hàng Sun Bavaria Phú Quốc: Vị trí, buffet, Dinner Show và kinh nghiệm đặt chỗ',
    excerpt:
      'Không gian rộng tới 14.000 m², gần 7.000 chỗ ngồi, buffet quốc tế hơn 100 món cùng trải nghiệm Symphony of the Sea mùa 3 ngay bên bàn tiệc.',
    fullText: [
      'Khi những tia nắng cuối ngày nhuộm vàng Thị trấn Hoàng Hôn, nhà hàng Sun Bavaria Phú Quốc trở thành điểm hẹn để du khách thưởng thức ẩm thực giữa khung cảnh biển trời lãng mạn và đón chờ những màn pháo hoa rực rỡ trên đại dương.',
      'Với diện mạo mới ra mắt cuối tháng 11/2026, nơi đây mang đến không gian rộng tới 14.000 m², gần 7.000 chỗ ngồi, thực đơn buffet quốc tế hơn 100 món kết hợp bia thủ công mát lạnh cùng trải nghiệm Dinner Show Symphony of the Sea mùa 3 ngay sát bàn tiệc.',
      'Kinh nghiệm hay cho du khách là nên đặt bàn sớm trước 17h30 để chọn vị trí hướng trực diện ra biển, đón trọn khoảnh khắc hoàng hôn chuyển sang màn trình diễn ánh sáng và pháo hoa trên mặt nước.',
    ],
    highlights: ['Diện tích 14.000 m² · gần 7.000 chỗ ngồi', 'Buffet quốc tế hơn 100 món', 'Symphony of the Sea mùa 3 ngay bên bàn tiệc'],
    image:
      'https://visitphuquoc.com.vn/google_docs_media/post/post-23477/83561/image-thumb__83561__720_jpg/AIpPl2B9Sq72a6J3FK80JdT89-EM9-T128-1zoEVuNHBDq1XiFq1oJOkcFylnhDQCq0DjsC-k0lp_e5grrlDJlMEHWpfbpOz6w6IhnWRSrBw_mosTazxpDc33DbU1uz56gy-EwyZpTJV00QUtRw5t-BKkrhBSaKMHQekWquH61lvMKiexQnFLW6w%3Ds2048.d71aa873.jpg',
    accent: '#FFCC00',
    relatedPlaceId: 'sun-bavaria-gastropub',
    sourceUrl: 'https://visitphuquoc.com.vn/vi/an-uong-phu-quoc',
  },
  {
    id: 'kiss-bazaar',
    kicker: 'Lễ hội bên biển · Sunset Town',
    title: 'Kiss Bazaar Phú Quốc: Tâm điểm lễ hội bên biển tại Sunset Town',
    excerpt:
      '41 gian hàng ẩm thực, mua sắm và giải trí góp mặt trên tuyến trải nghiệm ven biển dài 1,4 km sôi động tại Nam đảo.',
    fullText: [
      'Kiss Bazaar Phú Quốc chính thức khai trương ngày 16/11/2026 tại Thị trấn Hoàng Hôn (Sunset Town), mở ra không gian quy tụ 41 gian hàng ẩm thực, mua sắm và giải trí ngay bên bờ biển.',
      'Góp mặt trong tuyến trải nghiệm ven biển dài 1,4 km tại Nam đảo, khu chợ mang đến điểm dừng chân mới đầy sức sống để du khách tiếp tục hành trình thưởng thức món ngon khi ánh hoàng hôn dần nhường chỗ cho phố lên đèn.',
    ],
    highlights: ['41 gian hàng ẩm thực & mua sắm', 'Tuyến ven biển dài 1,4 km', 'Kết nối trực tiếp với Sunset Town & VUI-Fest'],
    image:
      'https://visitphuquoc.com.vn/google_docs_media/post/post-23276/81714/image-thumb__81714__720_jpg/AIpPl2CvvxancPXJxIqmsO0E_KS8jFTYMWngV3iODqFZxIVcSRtkbS_09bbMLnS6wdqy9X7naI_5GKpHxTExK4C-t3PTysi8-cOdwi_PPetzTfvatcCp-0b-v22-rfneiiu3YeT1FcuxaMJW2XSh-XCHDSq1x-gJ1hH_LAXxe3rsHorVQ2vbKd59%3Ds2048.4e07b22b.jpg',
    accent: '#E1674C',
    relatedPlaceId: 'cho-dem-vui-phet',
    sourceUrl: 'https://visitphuquoc.com.vn/vi/an-uong-phu-quoc',
  },
  {
    id: 'ngoc-trai-phu-quoc',
    kicker: 'Văn hóa bản địa · Làng nghề',
    title: 'Tìm hiểu quy trình cấy ngọc trai tại Phú Quốc và trải nghiệm tham quan',
    excerpt:
      'Khám phá hành trình kỳ công đằng sau mỗi viên ngọc trai đảo Ngọc từ kỹ thuật cấy nhân đến chăm sóc giữa làn nước biển xanh.',
    fullText: [
      'Đằng sau mỗi viên ngọc trai Phú Quốc là quá trình nuôi cấy đòi hỏi kỹ thuật tỉ mỉ, thời gian kiên nhẫn và điều kiện tự nhiên lý tưởng của vùng biển đảo Ngọc.',
      'Hành trình tham quan giúp du khách tận mắt chứng kiến cách nhân ngọc được đưa vào cơ thể trai, hiểu cơ chế hình thành lớp xà cừ óng ánh cũng như các yếu tố quyết định đến chất lượng thành phẩm — kết hợp hoàn hảo cùng chuyến du ngoạn ẩm thực làng chài.',
    ],
    highlights: ['Tham quan cơ sở nuôi cấy truyền thống', 'Tìm hiểu kỹ thuật tạo lớp xà cừ tự nhiên', 'Kết hợp hành trình khám phá Dương Tơ – Nam đảo'],
    image:
      'https://visitphuquoc.com.vn/google_docs_media/post/post-23264/81671/image-thumb__81671__720_jpg/AIpPl2AvhyVjl-ujcTlJ55l4n4ogfln64m88Le1Q0IXMaD0Ee2_UC5WfVqXgoityjGJeyjEWCBkZnWZE87EG2WneVuwrhNnxh3QFNDwnhYBIMjsKyp_yJAfg9LUJpIZcgiNCa7f7fb8UVDjNuVfza5jaqhHDbbv_HBCBlYd-gXGPvgjz2lxlIw%3Ds2048.daab26fd.jpg',
    accent: '#24A4D3',
    relatedPlaceId: 'nha-hang-la-gom',
    sourceUrl: 'https://visitphuquoc.com.vn/vi/an-uong-phu-quoc',
  },
  {
    id: 'lam-ngu-dan',
    kicker: 'Trải nghiệm làng chài · Biển đảo',
    title: 'Khám phá cuộc sống dân chài qua trải nghiệm làm ngư dân Phú Quốc',
    excerpt:
      'Thức dậy giữa biển khơi, theo thuyền ra khơi tự tay kéo những mẻ lưới đầy cá và thưởng thức vị biển nguyên bản ngay trên sóng.',
    fullText: [
      'Bạn đã bao giờ thử một ngày thức dậy giữa biển khơi, theo thuyền ngư dân ra khơi sớm và tự tay kéo những mẻ lưới đầy cá tươi lấp lánh dưới nắng mai?',
      'Trải nghiệm làm ngư dân Phú Quốc mở ra góc nhìn chân thực về công việc mưu sinh nơi làng chài, giúp du khách thấu hiểu gốc rễ của văn hóa ẩm thực biển đảo và cảm nhận trọn vẹn nhịp sống bình dị, hào sảng của người dân đảo Ngọc.',
    ],
    highlights: ['Ra khơi kéo lưới cùng ngư dân bản địa', 'Khám phá nguồn gốc hải sản tươi sống đảo Ngọc', 'Gắn kết hành trình Rạch Vẹm & Gành Dầu'],
    image:
      'https://visitphuquoc.com.vn/google_docs_media/post/post-23262/81665/image-thumb__81665__720_jpg/AIpPl2DAHIFNgi3pkKLNcZtgOQaBsE1BynaxAYDGS6Coh-2Sk09dq3qQo2u_p5qvrQqJoOHhlj2Lz6PJWvwS-HiNn8UavBVRd9_3hCoTAJmIprkYH-wWcZSzaRB6Q3MWKe3QvYK8jJF9zCjBzh3gkLUt09XDGcXOe7klGm_WbLoGiUE6XdMkknq6%3Ds2048.b103ae66.jpg',
    accent: '#42AE85',
    relatedPlaceId: 'con-sao-quan',
    sourceUrl: 'https://visitphuquoc.com.vn/vi/an-uong-phu-quoc',
  },
];

export const CURATED_TOURS: CuratedTour[] = [
  {
    id: 'tour-duong-dong',
    title: '1 Ngày Ăn Sập Dương Đông',
    duration: '5 điểm dừng · Trung tâm đảo',
    description:
      'Sáng bún quậy Kiến – Xây & bún kèn Út Lượm, trưa hải sản Ra Khơi, chiều ngắm biển tại Xin Chào, tối dạo Chợ đêm Dương Đông.',
    accent: '#42AE85',
    placeIds: [
      'bun-quay-kien-xay',
      'bun-ken-ut-luom',
      'quan-ra-khoi',
      'nha-hang-xin-chao',
      'cho-dem-duong-dong',
    ],
  },
  {
    id: 'tour-bac-dao',
    title: 'Làng Chài & Rừng Biển Bắc Đảo',
    duration: '4 điểm dừng · Rạch Vẹm → Gành Dầu',
    description:
      'Trưa ăn nhà bè Con Sao Rạch Vẹm, chiều trà xanh dưới tán cây Tree House, săn hoàng hôn On The Rocks và đốt lửa trại ở Hải Đăng.',
    accent: '#24A4D3',
    placeIds: [
      'con-sao-quan',
      'tree-house-phu-quoc',
      'on-the-rocks',
      'nha-hang-hai-dang',
    ],
  },
  {
    id: 'tour-hoang-hon',
    title: 'Hoàng Hôn & Lễ Hội Nam Đảo',
    duration: '4 điểm dừng · Dương Tơ → Sunset Town',
    description:
      'Trưa ăn chay thanh tịnh tại Lá Gốm, chiều pizza cá trích The Home Pizza, tối hòa nhịp Chợ Đêm Vui Phết và pháo hoa Sunset Town.',
    accent: '#E1674C',
    placeIds: [
      'nha-hang-la-gom',
      'the-home-pizza',
      'cho-dem-vui-phet',
      'sunset-town-phu-quoc',
    ],
  },
];
