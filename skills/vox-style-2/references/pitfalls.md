# Bẫy đã dính, đừng dính lại

## 1. Dấu tiếng Việt đâm nhau giữa hai thẻ riêng

Chữ hoa tiếng Việt có dấu nặng thò xuống và dấu mũ nhô lên. Hai dòng nằm hai thẻ riêng vẫn
đâm vào nhau được.

Đã xảy ra thật: dòng trên `CẬU ĐỨNG THỨ HAI`, dòng dưới `LÊ VĂN HƯU`. Dấu nặng của chữ Ậ rơi
đúng lên dấu mũ của chữ Ê, đọc thành `LỀ VĂN HƯU`. Sai tên người, đã lên bản render.

Số đo an toàn: headline cách headline `size + 34`, số to cách headline `+46`, nhãn dưới số to
`size + 26`.

**`hyperframes check` KHÔNG bắt được lỗi này.** Contact sheet cỡ nhỏ cũng không thấy. Chỉ lộ
khi crop vùng chữ ở độ phân giải gốc. Sau mỗi lần render, crop mọi vùng có tên riêng mà soi.

## 2. Dấu rơi lên nền tối vì lớp bản đồ phóng to

Lớp `.cam` phủ cả khung, phóng quanh tâm (540, 960), nên đáy dải bản đồ tụt xuống theo scale.
Scale 1.1 đẩy đáy từ 1540 xuống 1598 và cắt ngang vùng dấu của dòng chữ ở 1586. Chữ vẫn đọc
được nhưng dấu nằm trên nền xám tối, nhìn như lỗi in. Tính `960 + (đáy - 960) * scale` trước
khi chọn scale.

## 3. Phần kiểm tương phản báo oan ở hộp màu

`<span>` có nền riêng nằm trong `<div>` đã đặt `color` làm phần kiểm đo chữ trên nền đỏ. Cho
mỗi mảnh chữ một `<span>` màu riêng và bỏ `color` khỏi thẻ cha.

## 4. Render cũ mà tưởng mới

HyperFrames nạp composition lúc BẮT ĐẦU render, còn mtime của mp4 là lúc KẾT THÚC. Sửa
`build.mjs` giữa lúc đang render thì mtime nguồn vẫn nhỏ hơn mp4, kiểm kiểu ngây thơ vẫn
qua, mà thay đổi không có trong bản render.

So mốc sửa nguồn với **giờ bắt đầu render** lấy từ log hàng đợi, không so với mtime mp4.

## 5. Ổ đĩa

Render cần khoảng 13,8 GB chỗ tạm. Hết chỗ thì chết ở bước `capture_disk`. Thêm cờ
`--low-memory-mode` để stream từng khung, bỏ hẳn yêu cầu đó. Chỗ hay chiếm: cache
`hyperframes-extract-cache-*`, các thư mục `puppeteer_dev_chrome_profile-*`, cache npm.

## 6. Hàng đợi render

Marker `READY` -> `RENDERED` / `RENDER_FAILED` -> `FINAL`. Khi dọn chỉ xoá `RENDERED`,
GIỮ `READY`, mất `READY` là hàng đợi bỏ qua cả đêm. File `.queue-stop` dừng hàng đợi.

## 7. Đường dẫn Windows có dấu cách

`new URL(import.meta.url).pathname` ra `/D:/My%20Projects/...` và ghi file vào thư
mục `My%20Projects` mới toanh. Dùng `fileURLToPath(import.meta.url)`.

## 8. Linh tinh nhưng mất thì giờ

- Gốc `index.html` phải đăng ký `window.__timelines["main"] = tl;`, thiếu là render trắng.
- Ảnh texture quá 2 MB không nhúng được, giảm còn dưới 150 KB.
- Không dùng `<br>`, hai dòng là hai phần tử.
- Không dùng font Anton cho tiếng Việt, vỡ dấu. Headline dùng Oswald 700.
- Lớp `weave` và lớp ảnh phải có `data-layout-allow-overflow`, chữ chồng nhau có chủ ý phải
  có `data-layout-allow-overlap`, không thì `check` báo tràn.
- `yt-dlp --download-sections` cho đoạn giữa video hay ra file hỏng, tải cả video rồi cắt.
- WebFetch hay từ chối trả nguyên văn file skill trên GitHub, dùng `curl -sL` cho URL raw.

## 9. Vạch vàng cắt mất dấu

Chữ hoa tiếng Việt có dấu chồng hai tầng (Ỗ, Ẫ, Ổ, Ắ) nhô cao hơn thân chữ, dấu nặng lại
thụt xuống dưới đường chân. Vạch vàng kẻ sát mép hộp chữ là cắt cụt dấu, nhìn như lỗi in.

**Số đo thật, lấy từ chính file Oswald.ttf** bằng `ImageFont.getbbox(ch, anchor="ls")`:

| | Vị trí so với baseline |
|---|---|
| Nét cao nhất của chữ hoa có dấu (Ỗ, Ẫ) | **1,200em** trên |
| Nét thấp nhất (Ộ, Ợ, Ạ) | **0,170em** dưới |
| Mép hộp `inline-block` ở `line-height: 1.06` | chỉ 0,985em trên và 0,075em dưới |

Tức là hộp **cắt mất 0,215em phía trên và 0,095em phía dưới**. Vạch vàng phải tràn ra ngoài
hộp hơn thế:

```css
.hl{position:relative;display:inline-block;padding:0 .12em}
.hl .bar{position:absolute;left:0;right:0;top:-.27em;bottom:-.15em}
```

**Thẻ `inline` và `inline-block` khác nhau ở chỗ này.** Nền của thẻ `inline` thường phủ hộp
font (ascent + descent = 1,49em với Oswald), đủ trùm nét chữ, chỉ cần thêm chút padding cho
thoáng. Còn `inline-block` lấy chiều cao theo `line-height`, nên `line-height` càng chặt thì
càng cắt. Bản short viết tay dùng `inline` nên không dính, bản dựng bằng flex dùng
`inline-block` thì dính.

Tính lại khi đổi font hoặc đổi `line-height`:

```python
f = ImageFont.truetype("Oswald.ttf", 100); asc, desc = f.getmetrics()
up = max(-f.getbbox(c, anchor="ls")[1] for c in "ỖẪỔẮẾỞỮ") / 100
half = (LINE_HEIGHT - (asc + desc) / 100) / 2
print("can padding tren it nhat", up - (asc / 100 + half) + 0.05, "em")
```

**Cách kiểm trên bản render**, không tin mắt nhìn ảnh thu nhỏ: lấy mặt nạ pixel vàng, tìm
mép trên khối vàng, rồi đếm pixel tối ngay phía trên trong đúng bề ngang khối đó. Viết script nhỏ bằng Pillow làm việc này, nhưng nhớ nó báo nhầm ở cảnh nền tối, vì cả nền
đều tối. Chỗ nào nghi thì crop phóng 5 lần bằng `Image.NEAREST` mà soi, đừng đọc ảnh JPEG
thu nhỏ, nét dấu một hai pixel không hiện ra ở cỡ đó.
