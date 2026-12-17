# Báo cáo rà soát chuyển ngữ & tài sản đồ họa (Translation & Asset Review)

## 1. Minh bạch nguồn tham chiếu Báo Nhân Dân

Trong quá trình xây dựng hệ thống thuật ngữ cho 7 ngôn ngữ (`vi`, `en`, `zh-CN`, `ru`, `fr`, `es`, `ko`):
- Các quy chuẩn chung về văn phong báo chí đối ngoại, cách đặt tít, cấu trúc câu, cách phiên âm/bỏ dấu địa danh lớn (`Phú Quốc` -> `Phu Quoc` / `富国岛` / `Фукуок` / `푸꾸옥`), danh hiệu tự nhiên (`Đảo Ngọc`, `Vườn Quốc gia Phú Quốc`) và thuật ngữ văn hóa – du lịch được đối chiếu theo hệ thống xuất bản phẩm điện tử của Báo Nhân Dân (`nhandan.vn`, `en.nhandan.vn`, `cn.nhandan.vn`, `ru.nhandan.vn`, `fr.nhandan.vn`, `es.nhandan.vn`, `kr.nhandan.vn`). Riêng trên `kr.nhandan.vn` (`article-post7936.html`, `article-post7920.html`, `article-post6338.html`, `article-post6302.html`), cụm `푸꾸옥 특별구` (`Đặc khu Phú Quốc`), `진주섬` (`Đảo Ngọc`) và `선월드 혼텀` (`Sun World Hòn Thơm`) được tham chiếu trực tiếp từ bài viết đã xuất bản.
- **Giới hạn tư liệu cần thông báo rõ:** Hệ thống 64 địa chỉ quán ăn, nhà hàng, quán cà-phê, chợ đêm thương mại cụ thể (ví dụ `Bún quậy Kiến – Xây`, `Bún kèn Út Lượm`, `Con Sao Quán`, `Chợ Đêm VUI-Fest`, các quán tại `Vinpearl / Grand World / Sunset Town / Làng chài Hàm Ninh / Bãi Sao`) **không có bài viết riêng tương ứng trên các ấn bản ngoại ngữ của Báo Nhân Dân**. Do đó, toàn bộ mô tả chi tiết 64 địa điểm đã được dịch trực tiếp từ văn bản tiếng Việt gốc, tuân thủ quy chuẩn thuật ngữ và văn phong Báo Nhân Dân, đồng thời đánh dấu danh sách dưới đây để **Ban biên tập các ngữ ngoại ngữ thẩm định lần cuối trước khi phát hành chính thức**.

---

## 2. Danh mục nội dung cần Biên tập viên bản ngữ xác minh

1. **Thuật ngữ hành chính cập nhật:**
   - `Đặc khu Phú Quốc`: hiện dịch là `Phu Quoc Special Zone` (`en`), `富国特区` (`zh-CN`), `Специальная зона Фукуок` (`ru`), `Zone spéciale de Phu Quoc` (`fr`), `Zona Especial de Phu Quoc` (`es`), và `푸꾸옥 특별구` (`ko` — đã đối chiếu trực tiếp trên `kr.nhandan.vn`). Đề nghị biên tập viên các ngữ còn lại rà soát khớp với cách gọi pháp lý chính thức mới nhất của Báo Nhân Dân.
2. **Thuật ngữ đặc sản bản địa ít gặp trong văn bản ngoại ngữ chuẩn:**
   - `Bún quậy`, `Bún kèn`, `Bánh canh ghẹ`, `Hủ tiếu mực`, `Nấm tràm`, `Còi biên mai`, `Cá bớp`, `Cá mặt quỷ`, `Ốc nhảy`, `Tàu hũ Dì Tư`.
   - Đặc biệt với bản `ru` (`Бун куай`, `Бун кен`, `Ху тьеу`, `Бань кань`, `Нам чам`, `Бьенмай`), bản `zh-CN` (`手拌粉（Bun Quay）`, `椰汁香茅梭鱼粉（Bun Ken）`, `白千层菌（Nam Tram）`), và bản `ko` (`분꽈이(Bun Quay)`, `분켄(Bun Ken)`, `후띠우(Hu Tieu)`, `반깐(Banh Canh)`, `짬 버섯(Nam Tram)`, `키조개 관자(Coi Bien Mai)`, `따우후(Tau Hu)`): cần rà soát mức độ quen thuộc của độc giả bản ngữ.
3. **Địa danh cấp xã/ấp và tên đường nhỏ:**
   - `Mũi Gành Dầu` (`Ганьзау` / `甘油角` / `간저우 곶`), `Làng chài Rạch Vẹm` (`Ратьвем` / `勒韦姆渔村` / `락벰 어촌 마을`), `Ấp Rạch Hàm` (`Ратьхам` / `락함 마을`), `Cửa Cạn` (`Кыакан` / `끄어깐`), `Cửa Dương` (`Кыазыонг` / `끄어즈엉`), `Đồi Sao Mai` (`Холм Шао Май` / `사오마이 언덕`), đường `Lê Thúc Nha`, `Mạc Cửu`.
4. **Tên thương mại và khu phức hợp giải trí:**
   - `VUI-Fest Bazaar` (`Chợ Đêm Vui Phết`), `Cầu Hôn` (`Kiss Bridge` / `亲吻桥` / `Мост Поцелуев` / `Pont des Baisers` / `Puente de los Besos` / `키스 브리지`), `Ga Ánh Dương`, `Sun Bavaria GastroPub`, `Dinner Show Symphony of the Sea` / `Kiss of the Sea`.

---

## 3. Rà soát hình ảnh chứa chữ tiếng Việt nhúng sẵn (Embedded Text Audit)

Theo yêu cầu bảo toàn nguyên vẹn hình ảnh tư liệu và ảnh thực địa trong ứng dụng, hệ thống **không chỉnh sửa hay xóa chữ** trên ảnh gốc. Tuy nhiên, qua kiểm tra dữ liệu `CULINARY_PLACES`, các nhóm ảnh dưới đây có thể chứa **biển hiệu, áp-phích hoặc chữ tiếng Việt chụp trực tiếp tại hiện trường**:

| Mã địa điểm (`id`) | Nguồn / Tệp ảnh tiêu biểu | Ghi nhận chữ tiếng Việt trong khung hình | Khuyến nghị xuất bản |
|---|---|---|---|
| `bun-quay-kien-xay` | `cdn3.ivivu.com/.../mon-an-ngon-phu-quoc-ivivu.jpg`, `ivivu1.jpg` | Biển hiệu quán `"Bún quậy KIẾN – XÂY"` bằng tiếng Việt | Giữ nguyên làm ảnh tư liệu thực địa; có `alt` và `credit` đa ngữ bao quanh |
| `bun-ken-ut-luom` | `cdn3.ivivu.com/.../mon-an-ngon-phu-quoc-ivivu5...jpg` | Bảng hiệu quán `"Út Lượm"` hoặc bảng giá địa phương (nếu góc rộng) | Giữ nguyên ảnh gốc |
| `quan-ra-khoi` | `cdn3.ivivu.com/.../51356434...jpg`, `caption-1.jpg` | Mặt tiền và biển hiệu nhà hàng tiếng Việt `"Ra Khơi"` | Giữ nguyên ảnh gốc |
| `nha-hang-xin-chao` | `cdn3.ivivu.com/.../518323346...jpg` | Biển tên tiếng Việt/song ngữ `"Xin Chào"` | Giữ nguyên ảnh gốc |
| `con-sao-quan` | `cdn3.ivivu.com/.../519630857...jpg` | Băng-rôn / bảng hiệu nhà bè `"Con Sao Quán"` tại Rạch Vẹm | Giữ nguyên ảnh gốc |
| `cho-dem-duong-dong` | `visitphuquoc.com.vn/.../cho%20dem...` | Cổng chào & biển hiệu quầy hàng tiếng Việt tại Chợ đêm Phú Quốc | Giữ nguyên ảnh gốc; nhãn mô tả bên dưới đã đa ngữ hóa |
| `sunset-town-phu-quoc` / `cho-dem-vui-phet` | `visitphuquoc.com.vn/.../Thi%20tran...`, `sunworld` | Cờ phướn, bảng hiệu tiếng Việt/song ngữ tại Thị trấn Hoàng Hôn & VUI-Fest | Giữ nguyên ảnh gốc |

**Đề xuất kỹ thuật nếu cần bản địa hóa ảnh đồ họa trong tương lai:** Nếu về sau chuyên trang phát hành banner chiến dịch hoặc infographic riêng cho từng thứ tiếng (không phải ảnh chụp hiện trường), cần thiết kế bộ asset SVG/ảnh tách lớp theo đường dẫn `/assets/localized/{lang}/...` để thay thế độc lập mà không làm ảnh hưởng ảnh tư liệu thực địa.

---

## 4. Kiểm tra tự động đã thực hiện cho quy chuẩn ngôn ngữ

- **Kiểm tra cấu trúc JSON:** Toàn bộ 7 tệp `vi.json`, `en.json`, `zh-CN.json`, `ru.json`, `fr.json`, `es.json`, `ko.json` khớp chính xác `746` khóa lá (leaf keys), bao gồm đầy đủ `64` địa điểm, `6` danh mục, `4` phân vùng và `15` nhãn địa danh SVG.
- **Kiểm tra bỏ dấu tên riêng:** Đã rà soát tự động 100% giá trị văn bản trong `en.json`, `zh-CN.json`, `ru.json`, `fr.json`, `es.json`, `ko.json` để bảo đảm không còn sót bất kỳ chữ cái có dấu tiếng Việt (`ă, đ, ơ, ư`, thanh điệu tiếng Việt trên tên riêng/tên món).
