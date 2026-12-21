# Kiem toa do: ve cham do + ten len map-bac.jpg roi nhin bang mat.
from PIL import Image, ImageDraw, ImageFont
import os
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
IMG = os.path.join(ROOT, "video", "assets", "img")
FONT = os.path.join(ROOT, "video", "assets", "fonts", "RobotoMono.ttf")

# Bounds cua "Vietnam relief location map.jpg" theo Template:Location map Vietnam
LEFT, RIGHT, TOP, BOT = 102.0, 110.0, 23.65, 8.1
SW, SH = 1200, 2349
CROP = (380, 170, 1200, 631)
K = 1920 / (CROP[2] - CROP[0])

def px(lon, lat):
    sx = (lon - LEFT) / (RIGHT - LEFT) * SW
    sy = (TOP - lat) / (TOP - BOT) * SH
    return round((sx - CROP[0]) * K), round((sy - CROP[1]) * K)

PLACES = {
    "ME LINH": (105.72, 21.18), "LANG BAC": (105.85, 21.05), "HOP PHO": (109.12, 21.48),
    "CAM KHE": (105.30, 21.30), "HAT MON": (105.50, 21.10), "LUY LAU": (106.05, 21.05),
    "CUU CHAN": (105.78, 19.80), "HA NOI": (105.85, 21.03),
}
im = Image.open(os.path.join(IMG, "map-bac.jpg")).convert("RGB")
d = ImageDraw.Draw(im)
f = ImageFont.truetype(FONT, 26)
for i in range(0, 1920, 200):
    d.line([(i, 0), (i, im.height)], fill=(255, 0, 0), width=1)
    d.text((i + 4, 4), str(i), font=f, fill=(255, 0, 0))
for j in range(0, im.height, 200):
    d.line([(0, j), (1920, j)], fill=(255, 0, 0), width=1)
    d.text((4, j + 4), str(j), font=f, fill=(255, 0, 0))
for name, (lon, lat) in PLACES.items():
    x, y = px(lon, lat)
    d.ellipse([x - 9, y - 9, x + 9, y + 9], fill=(255, 40, 30), outline=(255, 255, 255), width=3)
    d.text((x + 14, y - 14), f"{name} ({x},{y})", font=f, fill=(255, 255, 0),
           stroke_width=3, stroke_fill=(0, 0, 0))
im.save(os.path.join(ROOT, "video", "mockups", "geo-check.jpg"), quality=88)
print("geo-check.jpg", im.size)
for n, (lo, la) in PLACES.items():
    print(f"  {n:10s} {px(lo, la)}")
