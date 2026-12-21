# Visual

Khung 1080x1920. Nền giấy nhàu trắng. Chữ là nhân vật chính, bản đồ là cú nhấn.
Bản chốt là `templates/build.mjs`, mọi số dưới đây lấy từ đó.

## Bảng màu

```
paper   #EDEDEA   nền giấy
ink     #131312   chữ chính, hộp đen
yellow  #F5D20C   vạch highlight sau chữ quan trọng
red     #CE2B1F   hộp đỏ, ghim bản đồ, tuyến đường
white   #FFFFFF   viền sticker, chữ trong hộp đen và hộp đỏ
```

**Số đo từ video gốc của kênh tham khảo** (lấy pixel 4 khung ở giây 11, 13, 16, 19):
vàng `#FFC812`, mực `#161813`, đỏ `#E14B23`. Vàng thật ngả cam hơn vàng đang dùng.
User đã chốt bản màu ở trên nên giữ nguyên. Muốn sát gốc hơn thì đổi ba hex này, đừng đổi
thứ khác.

Không có màu thứ năm. Mỗi scene chỉ một hộp đỏ, đỏ mất sức nếu dùng hai lần.

## Ba tầng chữ, ba vai trò

| Tầng | Dùng cho | Thông số |
|---|---|---|
| `.h` headline | lời khẳng định | Oswald 700, in hoa, 56-92px, giãn .01em, line-height 1.08 |
| `.sub` hộp đen | nhãn tra được: nguồn, ngày, địa danh, chức vụ | Oswald 500, 28px, giãn .14em, chữ trắng nền `#131312`, padding 6/16/8 |
| `.hit` hộp đỏ | cú mạnh nhất của scene, một lần | Oswald 600, 30px, giãn .1em, chữ trắng nền đỏ |
| `.cap2` nhãn ảnh | ảnh là gì, có đúng thời không | Playfair Italic 23px, `rgba(19,19,18,.74)` |

Vạch vàng `.hl` kẻ sau chữ quan trọng trong headline, viết bằng `[[...]]` trong hàm `head()`.
Padding `1px 12px 5px`, `box-decoration-break: clone`.

Chữ nhỏ hơn 28px là chữ trang trí, không phải chữ để đọc. `hyperframes check` sẽ cảnh báo,
chấp nhận được với nhãn ảnh in nghiêng và nhãn thành phố trên bản đồ.

## Bố cục dọc

```
66-68px      lề trái của mọi thứ
112-240px    cụm mở: headline + hộp đen
340-1540px   dải bản đồ (khi scene có bản đồ)
520-1140px   sticker ảnh tư liệu
1240-1450px  cụm chốt: headline + hộp đỏ + hộp đen
1586-1730px  dòng chốt cuối scene
1766px       băng phụ đề (chỉ short)
```

Khoảng cách an toàn cho dấu tiếng Việt, xem `pitfalls.md`:
headline cách headline `size + 34`, số to cách headline `+46`, nhãn dưới số to `size + 26`.

## Bản đồ

Ảnh vệ tinh hoặc relief TỐI, tô lãnh thổ hoặc tuyến đường bằng đỏ. Không dùng bản đồ hành
chính sáng màu, user đã bác: "bản đồ cơ bản quá".

```js
const CITY = { thangLong: [184, 1309], namKinh: [1024, 652], bacKinh: [972, 182] }; // toạ độ trên ảnh gốc
const BAND = { top: 340, h: 1200 }, MS = 0.814, MX = -30;
const sx = (p) => Math.round(p[0] * MS + MX);
const sy = (p) => Math.round(p[1] * MS + BAND.top);
```

**Bản đồ và ghim phải nằm chung một lớp `.cam`.** Phóng lớp `.cam`, không phóng riêng ảnh,
không thì ghim trôi khỏi địa hình.

**Toạ độ phải đo, không được đoán.** `GRID=1 node build.mjs` bật lưới đỏ 100px, chụp
snapshot, đọc toạ độ thành phố trên lưới, rồi tắt lưới.

**Trần phóng của lớp `.cam`.** Lớp `.cam` phủ cả khung nên phóng quanh tâm (540, 960).
Đáy dải bản đồ chạy từ `BAND.top + BAND.h` tới `960 + (BAND.top + BAND.h - 960) * scale`.
Với dải chuẩn: `960 + 580 * scale`. Scale 1.1 đẩy đáy xuống 1598 và cắt ngang dấu của dòng
chữ ở 1586, dấu rơi lên nền tối, nhìn bẩn. Tính trần trước khi chọn scale, mặc định 1.06.
Mép trên cũng vậy: `960 - 620 * scale`.

Tuyến đường vẽ dần bằng `stroke-dasharray` + `drawOn`, stroke đỏ 6px, `stroke-linecap: round`.
Ghim là chấm tròn 22px đỏ có hai lớp quầng.

## Ảnh tư liệu

Sticker viền trắng 13px, bóng đổ `0 18px 34px rgba(19,19,18,.3)`, nghiêng nhẹ 1-2 độ, vào
bằng `stickIn` (`back.out(1.5)`). Mỗi ảnh có nhãn in nghiêng ngay dưới nói thật ảnh là gì.

Không tách nền ảnh nét mảnh (tranh khắc, chữ Hán). Tách xong chỉ còn một đống nhoè. Để
nguyên ảnh làm nền, để lớp màu xử lý.

## Chuyển động

Sáu hàm, không thêm:

```js
weave(el, seed)        // cả khung trôi 12px x, 8px y, sine.inOut, mỗi scene một seed
push(el, t, from, to)  // phóng chậm, ease none, cho bản đồ và ảnh
fadeIn(el, t)          // opacity + 14px, .4s, power2.out
stepIn(el, t, d)       // opacity + scale .62->1, ease steps(4), giả cảm giác đồ hoạ 12fps
stickIn(el, t, rot)    // sticker rơi vào, back.out(1.5)
drawOn(el, t, d, len)  // vẽ tuyến đường, power1.inOut
```

`stepIn` là chữ ký của style này. Đừng đổi sang ease mượt.

**Cue viết theo mốc `plan`, nhân `K = dur/plan` lúc build.** Giọng đọc thật bao giờ cũng lệch
mốc dự tính, và sửa tay 40 cue là chỗ sinh lỗi.

## Delta so với video gốc, chưa áp

Bản đo máy trên video gốc tìm ra bốn luật mà bản chốt chưa có. Ghi lại
để lần sau cân nhắc, không tự ý áp:

1. **Chữ vào trước, vạch vàng vào sau.** Chữ bật lên 0,13s, dừng 0,13s, rồi vạch vàng quét từ
   trái sang phải trong 0,33s, `power2.inOut`. Đây là cú nhấn chính của video gốc.
2. **Chữ đứng yên tuyệt đối.** Video gốc đo một khối chữ suốt 4,5 giây không đổi một pixel.
   Chỉ bản đồ trôi. Bản chốt đang cho cả khung `weave`.
3. **Phần tử cộng dồn trong một nhịp**, hết nhịp thì cả nhóm cùng mờ trong 4 khung, rồi 0,47
   giây giấy trắng trước nhịp sau.
4. **Mặt chữ mono cho nhãn tra được.** Video gốc dùng một mặt máy chữ riêng cho nguồn và ngày,
   bản chốt dùng Oswald cho cả hai tầng. Muốn áp thì phải nhúng file font Courier vào
   `assets/fonts/`.

## SFX

Một tiếng cho một cú nhấn, không rải đều. Hộp đỏ ăn `impact-bass-2` (0.85-0.95), số to ăn
`impact-bass-1` (0.75-0.8), ghim bản đồ ăn `pop` (0.4), chữ mới ăn `click` (0.45), sticker và
tuyến đường ăn `whoosh` (0.3). Khai theo `[scene, mốc plan, file, volume]` rồi để build tính
mốc thật, đừng ghi cứng số giây.

Không nhạc nền.

## Bản ngang 1920x1080 cho video dài

Đo từ chính video dài của kênh tham khảo (khung 16:9), template:
`templates/build-ngang.mjs`.

Khác bản dọc ở sáu chỗ:

1. **Cột chữ căn phải.** Headline đặt tại `left`, các nhãn mono bên dưới căn mép phải theo
   headline. Làm bằng `display:flex;flex-direction:column;align-items:flex-end`, không phải
   đặt toạ độ từng dòng. Đây là chữ ký bố cục của video gốc.
2. **Vạch vàng quét từ trái sang**, không hiện cùng chữ. Chữ vào trước, 0,26 giây sau vạch
   mới chạy, 0,33 giây, `power2.inOut`. Làm bằng `<i class="bar">` phủ sau `<em>`, animate
   `scaleX` từ 0, `transform-origin:left`.
3. **Bốn loại nhãn mono**, không phải ba: hộp đen (nguồn), hộp trắng (lời chú), hộp đỏ (cú
   mạnh, một lần mỗi nhịp), hộp vàng có mũi tên `→` (hệ quả).
4. **Bản đồ tràn kín khung**, không làm dải. Chữ headline trên bản đồ tối phải đổi sang
   TRẮNG, chữ đen chỉ đọc được khi rơi đúng vùng đất sáng, map đẩy một cái là mất.
5. **Vùng lãnh thổ tô đỏ trong suốt** `rgba(206,43,31,.34)` viền trắng 3px, kèm nhãn mono
   trắng đặt thẳng trên bản đồ, không có hộp. Toạ độ polygon đo bằng `tools/geo.py`.
6. **Không có tầng phụ đề.** Video dài có tiếng, phụ đề 2-3 chữ chỉ dành cho short.

Cỡ chữ ở 1920x1080: headline thường 56-64px, câu chốt 128-190px, mono 28px, nhãn thành phố
trên bản đồ 28px giãn .22em, nhãn ảnh in nghiêng 28px. Lề trái 120px.

**Thời gian render.** Một phút video 16:9 chất lượng cao mất khoảng 10 phút máy. Video 30
phút là gần 5 tiếng chạy liền, nên cắt mỗi phần kịch bản thành một project riêng, render
rời rồi nối bằng ffmpeg.

**Cảnh báo `line_unread` khi dựng khung mẫu.** Khung mẫu chạy 4-5 giây một nhịp nên phần
kiểm kêu chữ chưa đủ thời gian đọc. Trong bản thật mỗi nhịp dài theo giọng đọc nên hết.
Đừng sửa bố cục vì cảnh báo này.

## Nền giấy và hình cắt

**Nền giấy phải thấy được nếp gấp.** Texture mờ nhạt làm khung trông như nền xám trơn. Dùng
ảnh giấy nhàu thật (Pixabay "crumpled paper texture white"), đổ về trắng đen, kéo tương phản
1.55, ép dải sáng về 206 tới 246 rồi pha tông giấy `(1.0, 0.996, 0.976)`. Đặt `center/cover`,
không `repeat`, ảnh rộng 2560 cho khung 1920 là đủ nét. Hàm `paper_bg` trong `templates/prep.py`.

**Hình người cắt kiểu kéo cắt báo.** Đây là thứ làm khung có nét nhất, và video gốc dùng nó
liên tục. Quy trình trong `paper_cut`:

1. Cắt khung ảnh gốc trước khi tách nền. rembg hay giữ lại một mảng vuông ở chỗ nền phẳng,
   cắt trước thì hết. Tham số `crop` theo tỉ lệ.
2. `rembg` model `isnet-general-use` cho tượng và đồ vật, `u2net_human_seg` cho người thật.
3. Đổ trắng đen, tương phản 1.25 tới 1.3. Video gốc không dùng ảnh màu cho hình cắt.
4. Viền trắng: nở kênh alpha bằng `MaxFilter(9)` lặp `border/4` lần, ngưỡng 90, làm mềm 0.6px,
   tô trắng rồi dán hình lên trên. Viền 11px ở ảnh rộng 760.
5. Bóng đổ để CSS lo: `filter:drop-shadow(0 18px 26px rgba(19,19,18,.33))`.

Ảnh đã tách nền sẵn từ trước thì dùng `paper_border`, đừng chạy lại rembg. Chạy lại trên ảnh
gốc có nền tán cây làm mất nửa người phía trên.

Hình cắt cao hơn mình tưởng. Tính `h = w * tỉ lệ` rồi đặt nhãn in nghiêng dưới đáy thật,
không thì nhãn chui sau hình.

## Trang xem nhịp trước khi render

`build.mjs` sinh thêm `preview.html`: mọi cảnh nằm chung một trang, chạy bằng một đồng hồ,
có thanh tua, nút phát, nút đổi tốc độ 1x/0.5x/0.25x, và chip nhảy tới từng cảnh. Phím cách
phát và dừng, mũi tên trái phải nhích 0,1 giây.

Mở bằng `file://` nên **phải nhúng font base64**. Chrome chặn `@font-face` đọc từ đĩa qua
file://, không nhúng thì chữ rơi về font hệ thống và sai hết bố cục. Ảnh thì tham chiếu
tương đối vẫn chạy.

Dùng trang này để soi nhịp trước, render sau. Một lượt render 16:9 mất khoảng 10 phút một
phút phim, còn trang này sửa xong chạy `node build.mjs` là xem lại ngay.

## Dựng lại reel cũ sang style này

Làm lại rẻ hơn làm mới nhiều, vì giọng đọc và ảnh đã có. Chỉ phải viết `spec.json`.
Bộ rút gọn `templates/digest.mjs <slug>` in ra từng cảnh: câu đọc lấy từ `vo.srt`,
chữ trên màn hình lấy từ `STORYBOARD.md`, ảnh lấy từ `compositions/sceneN.html` cũ.

Hai chỗ bắt buộc xử trước:

**Ảnh cũ đã bị nướng theo nền tối.** Reel style tối đổ màu thẳng vào file trong
`video/assets/img/`: tách tone đỏ xanh, nhuộm nâu, có cái xoá sạch màu. Dán lên nền giấy
trắng là nhìn sai hoàn toàn. Ảnh gốc còn trong `assets/raw/`, chạy `_vox2/anh-lai.py <slug>`
lấy lại. Đo nhanh bằng độ bão hoà trung bình, trên 0,42 là đã bị nhuộm.

**Reel cũ nhịp nhanh gấp đôi.** Cảnh 4 tới 5 giây thay vì 9 tới 11. Rải cue theo tỉ lệ của
reel mới là chữ chỉ kịp hiện rồi mất. Bộ build tự co theo `dur`:

| Độ dài cảnh | Dòng cuối vào trước | Cụm dưới bắt đầu | Ảnh vào |
|---|---|---|---|
| dưới 6 giây | 62% | 34% | 20% |
| 6 tới 8 giây | 74% | 50% | 30% |
| trên 8 giây | 84% | 50% | 30% |

Vẫn còn báo `line_unread` thì rút ngắn nhãn mono, hoặc gộp bớt dòng trong cụm dưới. Cụm 4
dòng trong cảnh 7 giây là quá nhiều, 2 dòng mới đủ chỗ thở.
