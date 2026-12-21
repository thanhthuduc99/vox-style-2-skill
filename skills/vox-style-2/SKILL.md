---
name: vox-style-2
description: Dựng video lịch sử Việt Nam style "vox style 2" - nền giấy nhàu trắng, bản đồ vệ tinh tối có ghim đỏ và tuyến đường vẽ dần, chữ in hoa đen có vạch vàng highlight, hộp đen cho nhãn nguồn, hộp đỏ cho cú mạnh, ảnh tư liệu dán kiểu sticker viền trắng. Kịch bản viết giọng kể chuyện. Dùng khi user nói "làm short lịch sử", "vox style 2", "style bản 1", "làm video kiểu kênh Sử Hiểu", "làm clip lịch sử Việt Nam", hoặc đưa một chủ đề sử Việt muốn ra short/video dài.
---

# vox-style-2: short lịch sử nền giấy + bản đồ

Style lấy cảm hứng và đo từ video dài của kênh "Sử Hiểu - Không Phải Nhớ" (`H4nFEeW2Tjw`, 48 phút, 662k view).

Khác style 1 (vox reel):  style 1 nền tối, film look, grain, vignette, ảnh tách nền.
Style 2 nền sáng, không grain, không vignette, chữ là nhân vật chính, bản đồ là cú nhấn.

**Template chạy được:** `templates/build.mjs` (6 scene + phụ đề + VO + SFX, mẫu 64 giây về nhà Hồ).
Short nhiều chủ đề một lúc thì dùng `templates/build-short.mjs` đọc `<slug>/spec.json`.

Đọc trước khi viết dòng HTML đầu tiên: `references/pitfalls.md`.

## Quy trình

### 1. Kịch bản
`references/kich-ban.md`. Viết lời đọc giọng kể chuyện, kèm bảng nguồn từng dòng và bảng
"đã tra nhưng không dùng". Lưu `KICH-BAN.md` trong thư mục chủ đề.
**Dừng 1:** user duyệt kịch bản. Được phép dựng visual song song, không phải chờ.

### 2. Tư liệu ảnh
Wikimedia Commons API (`iiurlwidth=1600`, PDF thì thêm `iiurlparam=page1-1400px`), ghi
`assets/_manifest.json` gồm slug, url trang mô tả, license, tác giả, mô tả. Ảnh không đúng
thời phải ghi thẳng lên màn hình ("ảnh ngày nay", "muộn hơn 200 năm").
Bản đồ: ảnh vệ tinh tối hoặc relief tối, KHÔNG dùng bản đồ hành chính sáng màu.

### 3. Voice
```
node scripts/tts-vivibe.mjs <vo.txt> <assets/audio/vo.mp3>        # chính, ra cả vo.srt
node scripts/tts-openai.mjs <slug> --voice onyx --speed 1.35      # dự phòng khi hết credit
```
`vo.txt` mỗi đoạn cách nhau một dòng trắng, mỗi đoạn là một mốc cắt scene.
Số và năm viết bằng chữ trong `vo.txt`, trên màn hình để số.

### 4. Dựng theo mốc THẬT của giọng đọc
Không bao giờ để mốc dự tính trong bản render. Mỗi scene khai cả `dur` (đo từ `vo.srt`) và
`plan` (mốc lúc viết kịch bản); cue hiệu ứng trong scene nhân với `K = dur/plan`, phụ đề
chạy qua `remap()` nội suy giữa hai dãy mốc cắt. Xem `templates/build.mjs`.

### 5. Visual
`references/visual.md`. Sáu scene, mỗi scene một lớp giấy riêng. Chữ đứng yên, chỉ bản đồ
và ảnh trôi.

### 6. Kiểm
```
node build.mjs
npx hyperframes check                                      # phải 0 error
npx hyperframes snapshot --at 5.2,10.2,14.7 -o mockups     # nhiều mốc thì ngăn bằng dấu phẩy
GRID=1 node build.mjs                                      # bật lưới để hiệu chỉnh ghim bản đồ
```
Xem nhịp bằng `preview.html` mà `build.mjs` sinh ra: mở thẳng bằng trình duyệt, có thanh tua,
nút phát, đổi tốc độ, nhảy tới từng cảnh. Sửa xong chạy lại `node build.mjs` là xem được ngay,
không phải chờ render.
**Dừng 2:** gửi contact sheet cho user duyệt bố cục.
Sau render, BẮT BUỘC crop vùng có tên riêng ở độ phân giải gốc mà soi dấu. `check` không bắt
được lỗi dấu đâm nhau.

### 7. Render + đăng
```
npx hyperframes render -q high -o out/<slug>.mp4
ffmpeg -i out/<slug>.mp4 -c:v libx264 -crf 20 -preset slow -movflags +faststart out/<slug>-web.mp4
```
Đặt lịch đăng: `references/publish.md`.

## Video dài, khung ngang 1920x1080

Template: `templates/build-ngang.mjs`.
Luật bố cục ngang nằm ở cuối `references/visual.md`, khác bản dọc sáu chỗ, trong đó ba chỗ
hay quên: cột chữ căn phải, vạch vàng quét sau chữ 0,26 giây, chữ trên bản đồ tối phải trắng.

- Mỗi phần kịch bản là một composition riêng, render rời rồi nối. 30 phút render một lượt là
  gần 5 tiếng máy, chia phần mới chạy được.
- Bỏ tầng phụ đề 2-3 chữ. Video dài không cần, người xem có tiếng.
- Cứ 60 đến 90 giây phải có một cú nhấn hình (bản đồ, sticker mới, số to), không để ba câu
  liền chỉ có chữ.

Hai script kèm theo, chạy từ thư mục chủ đề:
- `templates/prep.py` cắt và đổ màu ảnh: bản đồ relief thành bản đồ vệ tinh tối (tách biển
  bằng màu xanh lam của ảnh gốc rồi dìm xuống gần đen), ảnh tư liệu thành trắng đen.
- `templates/geo.py` đổi kinh vĩ độ sang toạ độ pixel rồi vẽ chấm kiểm lên bản đồ. Bounds của
  `Vietnam relief location map.jpg` là left 102.0, right 110.0, top 23.65, bottom 8.1.

## Ý tưởng cảnh mở rộng

Hết bố cục thì chọn từ hai danh sách này trước khi tự nghĩ cảnh mới (code không kèm trong repo,
dựng bằng GSAP theo pixel như `templates/build.mjs`).

- Cảnh: thước thời gian, địa cầu định vị, sa bàn giấy, hai bộ sử đối chiếu, hồ sơ nhân vật,
  lưới người, bảng sợi chỉ đỏ, xưa và nay, phóng nguyên văn, thẻ chương + đồng hồ số.
- Bản đồ: định vị lồng nhau, đường chia cắt, lãnh thổ qua các mốc, lớp theo năm, gọng kìm,
  biển đảo, hải trình vòng quanh, lan theo năm, phòng tuyến và đường vòng, đổ bộ. Hệ hình:
  biển `#080A05`, đất vệ tinh trắng đen, tô phe đỏ/xanh viền trắng, ghim quân, đường chấm, tàu,
  máy bay, xe tăng. Hoàng Sa, Trường Sa luôn vẽ khi khung có Biển Đông.
- Mốc trong cảnh lấy từ đầu từng vế câu bằng ffmpeg `silencedetect` trên chính `vo.mp3`.
- **Không tìm được ảnh thì bỏ khung ảnh**, không đặt thẻ trống "KHÔNG TÌM ĐƯỢC ẢNH". Ảnh có bản
  quyền chỉ dùng khi không có ảnh tự do, ghi license vào manifest.
- Nền bản đồ: NASA Blue Marble + Natural Earth 10m bản quan điểm Việt Nam. Ảnh 500 m/px nên
  đừng zoom hẹp hơn khoảng 150 km.

## Cấm

- Nền gần đen toàn khung, vignette, scanline, grunge chồng lớp. Đó là style 1.
- Font Anton cho chữ tiếng Việt (vỡ dấu). Headline dùng Oswald 700.
- Thẻ `<br>`. Hai dòng là hai phần tử.
- Gạch chéo đè lên ảnh (user đã bác).
- Nhạc nền. Chỉ VO + SFX.
- Dùng lại một ảnh ở hai scene.
