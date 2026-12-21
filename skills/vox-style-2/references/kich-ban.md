# Cách viết kịch bản

Giọng đã chốt: **kể chuyện**. Không giọng bản tin, không giọng thuyết minh bảo tàng.
Người xem là học sinh cấp 2, cấp 3 và sinh viên, học sử trên trường thấy nhàm chán.

Bản mẫu đúng giọng: lời đọc nằm trong `templates/build.mjs` (short về Hồ Nguyên Trừng).

## Nhịp đọc, dùng để quy ra thời lượng

| Đơn vị | Số đo | Đo từ đâu |
|---|---|---|
| Video dài, người thật đọc | **232 từ/phút** | 11.279 từ / 48,6 phút của kênh tham khảo |
| Short, giọng máy, tốc độ 1.0 (cũ) | 4,44 âm tiết/giây | 243 âm tiết / 55 giây, reel khoa-thi-1247 |
| **Short, Vivibe tốc độ 0.85 (mặc định từ 03/11/2026)** | **4,2 âm tiết/giây** | 251 âm tiết / 60,1 giây, reel dien-bien-phu-piroth. User chê 1.0 "nói hơi nhanh" |
| TTS onyx speed 1.35 | chậm hơn Vivibe khoảng 15% | đo thật trên short mẫu: 245 âm tiết ra 64,1 giây |

Đừng dùng 150 từ/phút. 7.000 từ là khoảng 30 phút, không phải 45.

## Giọng kể khác giọng bản tin ở đâu

Bản tin: "Năm 1407, Hồ Nguyên Trừng bị bắt. Ba mươi tám năm sau, ông làm thượng thư bộ Công."
Kể: "Giữa năm 1407, quân Minh bắt cha con Hồ Quý Ly, chở về Nam Kinh. Riêng người con cả thì
ở lại đó ba mươi chín năm, làm quan cho nhà Minh, rồi chết ở Bắc Kinh."

Bốn thứ tạo ra giọng kể:
1. **Chữ "thì", "mà", "rồi"** nối hai mệnh đề, thay cho dấu chấm cắt cụt.
2. **Câu hỏi bản lề**: hỏi đúng câu người xem đang nghĩ rồi trả lời ngay. "Vậy sao nhà Minh
   lại dùng ông?" Short đặt được 1 tới 2 câu, video dài mỗi phần một câu.
3. **CẤM câu "Mà có thể các bạn chưa nghe chuyện này"** và mọi biến thể ("có thể bạn chưa
   biết", "ít ai để ý", "chi tiết ít người biết"). User gạch ngày 03/11/2026: "nó quá AI".
   Muốn nói với người xem thì nói như người kể chuyện thật: "Để mình kể các bạn nghe...".
4. **Dịch ngay từ trừu tượng ra hành động.** Không để "tam khôi", "tổng động viên", "bộ Công"
   đứng trần. "vào bộ Công, tức bộ lo việc chế tạo".

## Mở bài

Luật gốc: mở bằng CẢNH có ngày, có nơi, có người đang làm gì. Không tính từ, không đánh giá,
không "một trong những".

Năm khuôn hook, chọn một, không trộn, tối đa 6 giây:

- **H1** cảnh cụ thể rồi cắt ngang bằng con số lệch. "...xướng tên ba người đỗ đầu cả nước.
  Người đỗ đầu mười ba tuổi."
- **H2** số to cạnh số nhỏ. "Ba trăm mười bảy thuyền, gần hai mươi tám nghìn người. Bốn mươi
  năm sau, hồ sơ biến mất."
- **H3** phủ định niềm tin phổ biến. "Thư viện Alexandria không cháy rụi trong một đêm."
- **H4** nghịch lý nhân quả. "Cái nút dừng lò khẩn cấp lại là cái kích nổ."
- **H5** chi tiết vặt quyết định chuyện lớn. "Bức tường Berlin mở vì một câu trả lời sai."

**Ngoại lệ được phép phá luật "mở bằng cảnh"**, chỉ khi đủ cả hai điều kiện và phải viết rõ
lý do ở mục cuối kịch bản:
- người xem Việt đã biết trước kết cục (nhà Hồ mất nước, Hai Bà Trưng thất bại), và
- có một sự thật thứ hai đập vào cái đã biết đó.

Lúc đó đặt cái đã biết lên trước làm mỏ neo, đập cái chưa biết vào giây 7 đến 9,5. Mở bằng
cảnh trong trường hợp này tốn 8 giây mới tới cú đập, mà giây thứ 8 là chỗ người ta quyết
định lướt. Đây là cách bản Hồ Nguyên Trừng đã được duyệt.

Cấm mở bằng: "Bạn có biết", "Ít ai ngờ rằng", "Trong lịch sử nhân loại", "Điều đáng nói là".

**Hai cách mở user đề xuất ngày 03/11/2026.** Bản Piroth dùng cả hai và được duyệt làm chuẩn
chất lượng. Nhưng user dặn ngay sau đó: *"tôi muốn bạn suy nghĩ, không phải làm theo format"*,
đừng biến "câu quote → Để mình kể các bạn nghe..." thành công thức. Mỗi bài tự hỏi: với chính
câu chuyện này, giây đầu tiên nên cho người xem thấy gì. Hai cách dưới là ví dụ, không phải khuôn:
- **H6 câu nói nổi tiếng.** Mở bằng nguyên văn một câu của nhân vật trong trận, rồi nói ai nói,
  nói lúc nào. Ví dụ Piroth: "Pháo Việt Minh sẽ không bắn nổi ba phát..."
- **H7 lời mời kể chuyện.** "Để mình kể các bạn nghe về..., và vì sao..." Nêu luôn câu hỏi
  mà video sẽ trả lời. Đặt ngay sau H6 hoặc đứng một mình.

## Câu dẫn giữa các phần, bắt buộc với video dài

User đã bắt lỗi bản Hai Bà Trưng đầu tiên: "từ phần 1 sang phần 2, k có câu dẫn qua, và nó
không liền mạch".

Câu dẫn nằm ở CUỐI phần trước, không ở đầu phần sau, và phải nối ý thật chứ không đưa đẩy.

Dẫn đúng, lấy từ bản đã sửa:
> "Vậy thì ai là người đứng ra chống? Mà cái này mới là chỗ hay. Người đứng ra lại bước ra từ
> chính cái mạng lưới Lạc tướng mà nhà Hán đã để nguyên suốt hơn trăm năm."
> "Mà trong câu chuyện này thì cái tên chưa phải chỗ duy nhất được chép thêm vào."
> "Mà khi bỏ chuyện trả thù chồng ra, cái còn lại mới giải thích được thứ sắp xảy ra."

Dẫn sai: "Tiếp theo, chúng ta sẽ tìm hiểu về...", "Sau đây là phần hai".

Người nghe phải luôn biết vì sao đang nghe phần này.

## Một bài một ý, luật đứng trên mọi luật khác

User bắt lỗi ngày 26/10: *"nói thẳng vô ý chính. và cố gắng truyền đạt 1 ý rõ ràng, đừng
có nói nhiều ý"*, và *"cái truyện bạn kể sao nó k có mạch lạc, nói từ chuyện này sao
chuyện nọ"*. Hai bản Lê Long Đĩnh và Lê Văn Thịnh bị trả về vì lỗi này.

Trước khi viết một chữ nào, viết xuống **một câu** mà người xem phải kể lại được cho người
khác sau khi xem. Một câu, không có chữ "và" nối hai ý. Ví dụ đúng:

> Vị quan cao nhất triều Lý bị kết tội hoá hổ định giết vua, rồi sử bỏ ông luôn.

Rồi mỗi nhịp phải đẩy đúng câu đó đi tiếp. Hai phép thử, nhịp nào trượt là cắt:

1. **Phép thử chữ nối.** Đặt "rồi", "nên", "mà" vào đầu nhịp. Nghe trôi là nhịp đó nối
   nhân quả với nhịp trước. Phải thêm "ngoài ra", "còn nữa", "chênh nữa" mới trôi thì nhịp
   đó là một ý khác, bỏ.
2. **Phép thử tráo chỗ.** Đổi nhịp 4 lên trước nhịp 3 mà bài vẫn chạy được thì bài không
   có mạch, chỉ là một danh sách.

**Short chỉ xoay quanh MỘT chi tiết**: một câu nói, hoặc một sự kiện. User gạch bản Điện Biên
Phủ ngày 03/11/2026 vì kể một chuỗi mốc (27/3 sân bay tê liệt, thả dù, 22/4 chiếm sân bay):
"bạn đang cố kể 1 chuyện rất nhiều chi tiết... lựa ra 1 chi tiết... và nói về nó". Một chuỗi
mốc ngày tháng là dấu hiệu bài đang thành biên niên.

Chi tiết hay mà không nằm trên mạch thì đẩy xuống nhãn màn hình, hoặc để dành làm reel
riêng. Đừng nhét vào vì tiếc.

**Áp cho cả video dài.** Mỗi phần của video dài là một ý, chứ không phải một ngăn để trút
mọi thứ tra được về phần đó.

## Không đưa việc đối chiếu nguồn vào lời đọc

Lỗi nặng nhất của hai bản bị trả về. Nguyên văn user chỉ vào câu này:

> ~~"Chuyện đó nằm trong hai bộ sử. Mà tên nhà sư thì chép khác nhau. Toàn thư ghi là sư
> Quách Ngang. Việt sử lược ghi là Tăng thống Quách Mão, tức người đứng đầu tăng chúng cả
> nước."~~ *"cái dòng này chán chết, k cần, bỏ đi"*

Lời đọc kể **một bản**, bản có nguồn chắc nhất, và kể liền mạch. Chỗ các bộ sử chênh nhau
thì đẩy hết xuống nhãn màn hình. Nhãn không tốn giây, mà vẫn chặn được người bắt lỗi.

Cấm thẳng trong lời đọc:
- Câu mà nội dung duy nhất là "hai bộ sử chép khác nhau". Người xem short không quan tâm
  sách nào chép gì, họ quan tâm chuyện gì đã xảy ra.
- Liệt kê dị bản tên người, tên đất, tuổi, tháng. Một cái tên trong lời đọc, dị bản xuống nhãn.
- Chuỗi "Toàn thư ghi... Việt sử lược ghi..." quá một lần cho cả bài.
- Chữ "chênh", "chênh nữa", "chỗ chênh thứ hai".

Vẫn giữ: chữ "sử chép" đứng trước chi tiết siêu nhiên hoặc chi tiết chỉ có một nguồn, và
chữ "có nhà nghiên cứu" đứng trước ý của người nay. Đó là gắn nhãn cho một câu, không phải
bắt người xem ngồi so hai bộ sách.

## Khung short 55 giây

Khung cũ chia theo chủ đề (hook, bối cảnh, tách thật khỏi đồn, bẻ lái) đã bị bỏ: chính nó
sinh ra mấy bài rời rạc. Khung mới chia theo **một mạch chuyện**.

| Nhịp | Giây | Việc | Kiểm |
|---|---|---|---|
| 1 | 0-6 | Cảnh: ngày, nơi, người đang làm gì. | Không tính từ, không đánh giá |
| 2 | 6-11 | Cú lạ trong chính cảnh đó. Đây là chỗ người xem quyết định ở lại. | Phải là một hình ảnh, không phải một nhận định |
| 3 | 11-18 | Lộ ra đây là ai, hoặc chuyện này là gì. | Nối trực tiếp vào nhịp 2 |
| 4 | 18-28 | Người này đứng cao tới đâu, hoặc chuyện này lớn tới đâu. Một câu đi lên, có số. | Chỉ để cú rơi ở sau đau hơn. Không kể tiểu sử |
| 5 | 28-37 | Cơ chế: vì sao chuyện đó xảy ra được. | Vẫn xoay quanh đúng một chi tiết |
| 6 | 37-45 | Hậu quả, bằng con số và bằng việc cụ thể ai được gì ai mất gì. | Không bình luận |
| 7 | 45-60 | Chốt: điều người xem rút ra được từ câu chuyện, kèm một mốc kiểm được. | Không kêu gọi, không câu sáo |

Bảy nhịp, mỗi nhịp một cảnh một ảnh. Nhịp nào dài quá 10 giây thì cắt làm hai cảnh, đừng
để một ảnh đứng hơn 10 giây.

**Độ dài, đổi ngày 03/11/2026:** user cho phép short dài hơn 1 phút, khoảng 1 phút 30, tối đa
2 phút, miễn giọng đọc chậm rãi. Khung 7 nhịp bên trên vẫn dùng, giây mỗi nhịp giãn theo. Không
cắt chữ để ép về dưới 1 phút nữa. Luật cũ bên dưới chỉ còn để tham khảo:

Trần 58 giây nếu giọng Vivibe. Giọng dự phòng onyx chậm hơn, 64 giây vẫn đăng được cả
YouTube Shorts (trần 3 phút) lẫn Facebook Reels (trần 90 giây).

## Câu chốt

User sửa ngày 03/11/2026: câu chốt kiểu sự thật phũ một dòng ("Đường băng chết, họ cầm cự
thêm được gần sáu tuần") bị chê "cụt ngủn, không có hay". Câu chốt phải cho người xem **một
điều rút ra được**, gói lại cả câu chuyện. Mẫu user đưa: "Pháp nghĩ họ đã chọn một cứ điểm bất
khả chiến bại, nhưng nó đã không cản được bước chân bộ đội ta."

Cách viết: nhắc lại niềm tin của phía tưởng mình nắm chắc phần thắng, đặt cạnh thứ họ không
tính tới, rồi khép bằng một mốc thật (ngày, con số).

Vẫn cấm câu sáo: "Lịch sử đã chứng minh", "Bài học rút ra là", "Hãy để lại bình luận".

## Mỗi khung phụ đề đọc riêng vẫn phải đúng

Người lướt chỉ thấy một khung.
- Sai `QUÂN Ả RẬP ĐỐT` khi reel đang bác chuyện đó. Đúng `TRUYỀN THUYẾT QUÂN Ả RẬP ĐỐT SÁCH`.
- Sai `NẠN NHÂN CHẾT VÌ TRO NÓNG`. Đúng `TRO NÓNG CHỈ GIẾT MỘT PHẦN MƯỜI NẠN NHÂN`.

Cắt câu ra khung mà sai nghĩa thì viết lại câu lời đọc, đừng cố cắt khéo.

## Nguồn

Mỗi chi tiết trong lời đọc là một dòng trong bảng nguồn, có cột loại nguồn: chính sử /
nghiên cứu hiện đại / giai thoại / tài liệu dạy học. Kèm bảng thứ hai: đã tra nhưng không
dùng, và vì sao bỏ.

- Số ước tính phải nói là ước tính.
- Nguồn chênh nhau thì **ghi lên nhãn, không đọc ra**. Xem mục "Không đưa việc đối
  chiếu nguồn vào lời đọc".
- Chi tiết chỉ có trong nghiên cứu hiện đại thì lời đọc phải nói "có nhà nghiên cứu", không
  nói "sử chép".
- Chỗ nào chỉ đọc qua wikipedia chứ chưa đọc nguyên văn thì ghi rõ trong bảng nguồn.
- Chi tiết dựa vào nguồn yếu nhất bài thì gắn nhãn thẳng lên màn hình ("THEO TÀI LIỆU DẠY
  HỌC, KHÔNG CÓ NGUỒN CHÍNH THỨC"). Nói ra thì không ai bắt lỗi được.
- Tên file trên Wikimedia hay nói dối, phải mở trang mô tả gốc mới được dùng.

## Nhãn trên màn hình thay cho lời đọc

Chữ trên màn hình không tốn giây. Chi tiết bị cắt khỏi lời đọc vì hết chỗ (tên sông, ngày
chính xác, số quyển sử) thì đẩy xuống nhãn. Lập một bảng "giây - nhãn - vì sao cần" trong
kịch bản.

## Cấm chung (theo CLAUDE.md của user)

- Không dấu em dash. Dùng phẩy, hai chấm, hoặc tách câu.
- Không "Không phải X. Là Y.", không "Không chỉ X mà còn Y."
- Không "Điều đáng nói là", "Thành thật mà nói", "Điều không ai nói với bạn".
- Không "đánh dấu bước ngoặt", "thể hiện cam kết", "nâng tầm".
- Không "các chuyên gia đồng ý", "nghiên cứu cho thấy" mà không có số liệu.
- Không "Vậy thôi. Đơn giản vậy đó."
- Không emoji. Câu ngắn, ý chính trước, câu chủ động, số cụ thể.

## Viết cho máy đọc

- Tên riêng nước ngoài viết theo âm trong `vo.txt`, màn hình giữ dạng gốc.
- Năm viết bằng chữ: "năm một nghìn bốn trăm linh bảy". Màn hình để "1407".
- Tên sách giữ nguyên, không phiên: "Nam Ông mộng lục".
- Kiểm giọng bằng máy trước khi render: gửi `vo.mp3` lên whisper-1 (language `vi`), so với
  kịch bản. Key đọc từ `.env`, không in ra log.
