# Lồng tiếng và đặt lịch đăng

Script trong `../scripts/` đọc key từ biến môi trường hoặc file `.env` ở thư mục chạy lệnh
(`VIVIBE_API_KEY`, `VOICE_ID`, `OPENAI_API_KEY`). Không in key ra log hay chat.

## Giọng

```
node scripts/tts-vivibe.mjs <vo.txt> <assets/audio/vo.mp3>
```
Vivibe là giọng chính của kênh, ra cả `vo.mp3` lẫn `vo.srt`.

Hết credit thì chuyển:
```
node scripts/tts-openai.mjs <slug> --voice onyx --speed 1.35
```
Bản dự phòng đọc từng đoạn, đo `ffprobe`, ghép với 0,3 giây lặng giữa các đoạn, sinh `vo.srt`
khớp giọng thật. Speed 1.0 chậm hơn Vivibe khoảng 40%, 1.35 là mức đã chọn sau khi nghe thử.
Giọng này vẫn chậm hơn Vivibe khoảng 15%, nên kịch bản 55 giây ra khoảng 64 giây.

**Đổi giọng là đổi nhận diện kênh. Hỏi user trước khi đăng bằng giọng dự phòng.**

## Cắt scene theo mốc thật

Mỗi scene ăn trọn một hoặc hai đoạn trong `vo.srt`, mốc cắt là chỗ bắt đầu đoạn kế tiếp.
Khai `dur` (thật) và `plan` (dự tính) cho từng scene, cue nhân `K = dur/plan`, phụ đề chạy
qua `remap()`. Xem `../templates/build.mjs`.

## Đặt lịch qua Zernio

Đăng qua Zernio (hoặc tool đăng bài của bạn), key đặt trong `.env`. Không in key ra log hay chat.

```
BASE = https://zernio.com/api/v1
POST /media/presign  { filename, contentType, size } -> { uploadUrl, publicUrl }
PUT  uploadUrl       (body là bytes, header Content-Type)
POST /posts          { content, mediaItems:[{type,url,thumbnail}], platforms:[...],
                       timezone:"Asia/Bangkok", scheduledFor:"<ISO +07:00>" }
```

- `platforms` gồm facebook và youtube, YouTube cần `platformSpecificData.title`.
- Thumbnail cắt từ giây 3 bằng ffmpeg.
- `GET /posts` trả `scheduledFor` theo UTC, đừng tưởng lệch giờ.
- Nhịp đăng gợi ý: 2 video mỗi ngày, 12:00 và 20:00 giờ VN, cùng một post cho cả hai nền
  tảng, xếp theo thứ tự niên đại.
- Title tối đa 95 ký tự.
- Caption gồm title, một đoạn thân 3 tới 5 câu có ít nhất một chi tiết lạ kiểm chứng được,
  rồi hashtag.

Trước khi đăng, kiểm bằng máy:
- `video/FINAL` tồn tại.
- `vo.mp3` và `build.mjs` đều cũ hơn **giờ bắt đầu render**, không phải mtime mp4.
- mp4 có luồng audio và `mean_volume` khác `-inf`.
- Đã crop soi dấu ở độ phân giải gốc.
