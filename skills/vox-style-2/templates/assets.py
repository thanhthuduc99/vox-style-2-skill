# Tải ảnh Wikimedia cho một short rồi đổ màu theo style vox-style-2.
# Đọc <slug>/assets.json: danh sách {name, title, kind, crop?, w?}
#   kind = "bw"   -> ảnh tư liệu trắng đen, dán kiểu sticker
#   kind = "cut"  -> tách nền, viền trắng như cắt bằng kéo
#   kind = "map"  -> bản đồ relief, đổ sang vệ tinh tối
# Dùng: python assets.py <slug> [--force]
import json, os, re, sys, time, urllib.parse, urllib.request
from PIL import Image, ImageEnhance, ImageOps, ImageFilter

HERE = os.path.dirname(os.path.abspath(__file__))
LICH = os.path.dirname(HERE)
slug = sys.argv[1]
FORCE = "--force" in sys.argv
ROOT = os.path.join(LICH, slug)
RAW = os.path.join(ROOT, "assets", "raw")
IMG = os.path.join(ROOT, "video", "assets", "img")
os.makedirs(RAW, exist_ok=True)
os.makedirs(IMG, exist_ok=True)
UA = {"User-Agent": "reel-research/1.0 (vietnamese history reel; local use)"}
strip = lambda h: re.sub(r"<[^>]+>", " ", h or "").strip()


def fetch(name, title):
    dest = os.path.join(RAW, name + ".jpg")
    api = ("https://commons.wikimedia.org/w/api.php?action=query&format=json&prop=imageinfo"
           "&iiprop=url|extmetadata&iiurlwidth=1600&titles=" + urllib.parse.quote(title))
    meta = None
    for _ in range(4):
        try:
            d = json.load(urllib.request.urlopen(urllib.request.Request(api, headers=UA), timeout=40))
            pg = list(d["query"]["pages"].values())[0]
            meta = pg["imageinfo"][0]
            break
        except Exception as e:
            print("  thu lai meta", name, e); time.sleep(5)
    if meta is None:
        print("  BO QUA", name, "(khong lay duoc meta)"); return None
    if not os.path.exists(dest) or FORCE:
        src = meta.get("thumburl") or meta["url"]
        for _ in range(4):
            try:
                open(dest, "wb").write(urllib.request.urlopen(
                    urllib.request.Request(src, headers=UA), timeout=150).read())
                break
            except Exception as e:
                print("  tai lai", name, e); time.sleep(8)
    em = meta.get("extmetadata", {})
    g = lambda k: strip((em.get(k) or {}).get("value", ""))
    return {"name": name, "title": title, "url": meta.get("descriptionurl", ""),
            "license": g("LicenseShortName"), "artist": g("Artist")}


def photo(name, w=900):
    """Ảnh tư liệu giữ nguyên màu, chỉ thu nhỏ. Bản short đã duyệt dùng ảnh màu
    dán trên nền giấy kem, không đổ trắng đen như bản ngang."""
    im = Image.open(os.path.join(RAW, name + ".jpg")).convert("RGB")
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im.save(os.path.join(IMG, name + ".jpg"), quality=90)
    return im.size


def bw(name, w=900, contrast=1.15):
    im = Image.open(os.path.join(RAW, name + ".jpg")).convert("RGB")
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    g = ImageEnhance.Contrast(ImageOps.grayscale(im).convert("RGB")).enhance(contrast)
    g.save(os.path.join(IMG, name + ".jpg"), quality=90)
    return g.size


def dark_map(name, box=None, w=1080):
    import numpy as np
    im = Image.open(os.path.join(RAW, name + ".jpg")).convert("RGB")
    if box:
        im = im.crop((round(box[0] * im.width), round(box[1] * im.height),
                      round(box[2] * im.width), round(box[3] * im.height)))
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    a = np.asarray(im).astype(np.int16)
    sea = (a[:, :, 2] - a[:, :, 0] > 14) & (a[:, :, 2] > 110)
    land = ImageEnhance.Contrast(ImageEnhance.Brightness(
        ImageEnhance.Color(im).enhance(0.20)).enhance(0.56)).enhance(1.32)
    la = np.asarray(land).astype(np.float32)
    lum = a.mean(axis=2, keepdims=True) / 255.0
    sea_rgb = np.array([13.0, 20.0, 26.0]) + lum * np.array([26.0, 32.0, 38.0])
    out = np.where(sea[:, :, None], sea_rgb, la)
    Image.fromarray(out.clip(0, 255).astype("uint8")).save(os.path.join(IMG, name + ".jpg"), quality=90)
    return im.size


def cut(name, w=640, border=11, model="isnet-general-use", crop=None, contrast=1.28):
    from rembg import remove, new_session
    dest = os.path.join(IMG, name + ".png")
    if os.path.exists(dest) and not FORCE:
        print("  ", name + ".png", "da co"); return None
    im = Image.open(os.path.join(RAW, name + ".jpg")).convert("RGB")
    if crop:
        im = im.crop((round(crop[0] * im.width), round(crop[1] * im.height),
                      round(crop[2] * im.width), round(crop[3] * im.height)))
    im.thumbnail((1700, 1700))
    c = remove(im, session=new_session(model), alpha_matting=True,
               alpha_matting_foreground_threshold=240,
               alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
    bb = c.getbbox()
    if bb:
        c = c.crop(bb)
    c = c.resize((w, round(c.height * w / c.width)), Image.LANCZOS)
    rgb = ImageEnhance.Contrast(ImageOps.grayscale(c.convert("RGB")).convert("RGB")).enhance(contrast)
    alpha = c.getchannel("A")
    pad = border + 6
    canvas = Image.new("RGBA", (c.width + pad * 2, c.height + pad * 2), (0, 0, 0, 0))
    big = Image.new("L", canvas.size, 0)
    big.paste(alpha, (pad, pad))
    for _ in range(max(1, round(border / 4))):
        big = big.filter(ImageFilter.MaxFilter(9))
    big = big.point(lambda v: 255 if v > 90 else 0).filter(ImageFilter.GaussianBlur(0.6))
    canvas.paste(Image.new("RGBA", canvas.size, (255, 255, 255, 255)), (0, 0), big)
    sub = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    sub.paste(rgb, (pad, pad))
    tmp = Image.new("L", canvas.size, 0)
    tmp.paste(alpha, (pad, pad))
    sub.putalpha(tmp)
    canvas.alpha_composite(sub)
    canvas.save(dest)
    return canvas.size


items = json.load(open(os.path.join(ROOT, "assets.json"), encoding="utf-8"))
man = []
for it in items:
    m = fetch(it["name"], it["title"])
    if m is None:
        continue
    man.append(m)
    k = it.get("kind", "bw")
    if k == "photo":
        sz = photo(it["name"], it.get("w", 900))
    elif k == "bw":
        sz = bw(it["name"], it.get("w", 900), it.get("contrast", 1.15))
    elif k == "cut":
        sz = cut(it["name"], it.get("w", 640), crop=it.get("crop"))
    elif k == "map":
        sz = dark_map(it["name"], it.get("box"))
    else:
        sz = None
    print(f"  {it['name']:16s} {k:4s} {sz} | {m['license']}")
    time.sleep(1)

json.dump(man, open(os.path.join(ROOT, "assets", "_manifest.json"), "w", encoding="utf-8"),
          ensure_ascii=False, indent=2)
print(f"{slug}: {len(man)} anh, manifest da ghi")
