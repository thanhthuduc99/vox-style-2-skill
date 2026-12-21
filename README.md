# vox-style-2

Claude Code skill: short lịch sử Việt Nam kiểu nền giấy, bản đồ vệ tinh ghim đỏ, chữ in hoa vạch vàng, ảnh tư liệu dán sticker. HyperFrames + Vivibe.

![5 khung trong 1 short lịch sử: vòng người, thẻ nhân vật, bản đồ vệ tinh tô đỏ, sơ đồ trại quân, bản đồ có ghim quân](docs/media/showcase.jpg)

<p>
  <img width="240" src="docs/media/map-route.gif" alt="Bản đồ vệ tinh tối, tuyến sông vẽ dần, vùng đỏ hiện ra quanh ghim Đạo Đà Giang">
</p>

## Nó làm gì

- Viết kịch bản giọng kể chuyện, kèm bảng nguồn từng dòng (`references/kich-ban.md`).
- Lấy ảnh tư liệu từ Wikimedia Commons, ghi license vào manifest.
- Lồng tiếng bằng Vivibe (ra cả `vo.mp3` và `vo.srt`), dự phòng OpenAI TTS.
- Dựng 6 cảnh theo mốc thật của giọng đọc: nền giấy nhàu, bản đồ vệ tinh tối có ghim đỏ, chữ Oswald in hoa có vạch vàng, ảnh dán kiểu sticker.
- Render bằng HyperFrames, khung dọc 1080x1920 hoặc ngang 1920x1080 cho video dài.

Style lấy cảm hứng từ kênh YouTube "Sử Hiểu - Không Phải Nhớ".

## Cài

```bash
git clone https://github.com/thanhthuduc99/vox-style-2-skill
cp -r vox-style-2-skill/skills/vox-style-2 ~/.claude/skills/
```

Windows PowerShell:

```powershell
git clone https://github.com/thanhthuduc99/vox-style-2-skill
Copy-Item -Recurse vox-style-2-skill\skills\vox-style-2 $HOME\.claude\skills\
```

## Cần có

- Node.js 20+, ffmpeg
- HyperFrames (`npx hyperframes`)
- Python 3 + Pillow cho `templates/prep.py`, `templates/geo.py`
- Key Vivibe: đặt `VIVIBE_API_KEY` và `VOICE_ID` trong biến môi trường hoặc file `.env` ở thư mục chạy lệnh. Dự phòng: `OPENAI_API_KEY`

## Dùng

Mở Claude Code và gõ:

```
vox style 2: làm short 60 giây về Trần Nhật Duật uống bằng mũi trong trại Giắc Mặt
```

Claude viết kịch bản cho bạn duyệt, tìm ảnh, lồng tiếng, dựng cảnh, gửi contact sheet duyệt bố cục, rồi render.

Template dựng: `skills/vox-style-2/templates/build.mjs` (dọc), `build-short.mjs` (nhiều chủ đề), `build-ngang.mjs` (ngang).

## License

MIT
