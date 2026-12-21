# Cat va do mau anh cho style vox-2: ban do toi, anh tu lieu trang den.
from PIL import Image, ImageEnhance, ImageOps
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
RAW = os.path.join(ROOT, "assets", "raw")
IMG = os.path.join(ROOT, "video", "assets", "img")
os.makedirs(IMG, exist_ok=True)

def dark_map(src, box, out, w=1920):
    """Bien ban do relief sang mau ve tinh toi: bien gan den, dat xam olive.
    Bien tach bang mau xanh lam cua anh goc, khong tach duoc bang do sang."""
    import numpy as np
    im = Image.open(os.path.join(RAW, src)).convert("RGB").crop(box)
    im = im.resize((w, round(w * (box[3] - box[1]) / (box[2] - box[0]))), Image.LANCZOS)
    a = np.asarray(im).astype(np.int16)
    sea = (a[:, :, 2] - a[:, :, 0] > 14) & (a[:, :, 2] > 110)
    land = ImageEnhance.Contrast(ImageEnhance.Brightness(
        ImageEnhance.Color(im).enhance(0.20)).enhance(0.56)).enhance(1.32)
    la = np.asarray(land).astype(np.float32)
    # bien: giu chut van song cua anh goc nhung dim han xuong xanh den
    lum = a.mean(axis=2, keepdims=True) / 255.0
    sea_rgb = np.array([13.0, 20.0, 26.0]) + lum * np.array([26.0, 32.0, 38.0])
    out_a = np.where(sea[:, :, None], sea_rgb, la)
    Image.fromarray(out_a.clip(0, 255).astype("uint8")).save(os.path.join(IMG, out), quality=90)
    print(out, im.size, "bien", round(100 * sea.mean()), "%")

def bw(src, out, w=900, contrast=1.15):
    im = Image.open(os.path.join(RAW, src))
    im = im.convert("RGBA") if im.mode in ("RGBA", "LA", "P") else im.convert("RGB")
    if im.width > w:
        im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    if im.mode == "RGBA":
        g = ImageOps.grayscale(im.convert("RGB")).convert("RGB")
        g = ImageEnhance.Contrast(g).enhance(contrast)
        g.putalpha(im.getchannel("A"))
        g.save(os.path.join(IMG, out))
    else:
        g = ImageOps.grayscale(im).convert("RGB")
        g = ImageEnhance.Contrast(g).enhance(contrast)
        g.save(os.path.join(IMG, out), quality=90)
    print(out, g.size)

# Bac Bo + bo bien Hop Pho. Khung cat do tren anh goc 1200x2349.
dark_map("map-vn.jpg", (380, 170, 1200, 631), "map-bac.jpg")
bw("tranh-dong-ho.jpg", "tranh-hbt.jpg", 900)
bw("hau-han-thu.jpg", "hau-han-thu.jpg", 820)
bw("trong-dong.jpg", "trong-dong.jpg", 820)
bw("den-me-linh.jpg", "den-me-linh.jpg", 900)
bw("tuong-ma-vien.png", "ma-vien.png", 620, 1.2)
bw("voi.png", "voi.png", 760, 1.1)


def paper_bg(src, out, w=2560):
    """Nền giấy nhàu. Đẩy tương phản nếp gấp lên cho thấy rõ, kéo về tông giấy ấm."""
    import numpy as np
    im = Image.open(os.path.join(RAW, src)).convert("RGB")
    im = im.resize((w, round(im.height * w / im.width)), Image.LANCZOS)
    im = ImageEnhance.Color(im).enhance(0.0)
    im = ImageEnhance.Contrast(im).enhance(1.55)
    a = np.asarray(im).astype(np.float32)
    # kéo dải sáng về 206..246 rồi pha tông giấy
    a = 206 + (a - a.min()) / max(1.0, (a.max() - a.min())) * 40
    tint = np.array([1.0, 0.996, 0.976])
    Image.fromarray((a * tint).clip(0, 255).astype("uint8")).save(
        os.path.join(IMG, out), quality=84, subsampling=2)
    print(out, im.size, round(os.path.getsize(os.path.join(IMG, out)) / 1024), "KB")


def paper_cut(src, out, w=760, border=11, model="isnet-general-use", contrast=1.3, crop=None):
    """Tách nền, đổ trắng đen, rồi viền trắng quanh hình như ảnh cắt bằng kéo.
    crop là khung cắt trước khi tách, theo tỉ lệ (l, t, r, b), để bỏ phần nền thừa
    mà rembg hay giữ lại thành mảng vuông."""
    from rembg import remove, new_session
    from PIL import ImageFilter
    if os.path.exists(os.path.join(IMG, out)) and not os.environ.get("FORCE"):
        print(out, "da co, bo qua"); return
    im = Image.open(os.path.join(RAW, src)).convert("RGB")
    if crop:
        im = im.crop((round(crop[0] * im.width), round(crop[1] * im.height),
                      round(crop[2] * im.width), round(crop[3] * im.height)))
    im.thumbnail((1700, 1700))
    cut = remove(im, session=new_session(model), alpha_matting=True,
                 alpha_matting_foreground_threshold=240,
                 alpha_matting_background_threshold=15, alpha_matting_erode_size=8)
    bb = cut.getbbox()
    if bb:
        cut = cut.crop(bb)
    cut = cut.resize((w, round(cut.height * w / cut.width)), Image.LANCZOS)
    rgb = ImageEnhance.Contrast(ImageOps.grayscale(cut.convert("RGB")).convert("RGB")).enhance(contrast)
    alpha = cut.getchannel("A")
    pad = border + 6
    canvas = Image.new("RGBA", (cut.width + pad * 2, cut.height + pad * 2), (0, 0, 0, 0))
    big = Image.new("L", canvas.size, 0)
    big.paste(alpha, (pad, pad))
    for _ in range(max(1, round(border / 4))):
        big = big.filter(ImageFilter.MaxFilter(9))
    big = big.point(lambda v: 255 if v > 90 else 0).filter(ImageFilter.GaussianBlur(0.6))
    canvas.paste(Image.new("RGBA", canvas.size, (255, 255, 255, 255)), (0, 0), big)
    sub = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    sub.paste(rgb, (pad, pad))
    sub.putalpha(Image.new("L", canvas.size, 0))
    tmp = Image.new("L", canvas.size, 0)
    tmp.paste(alpha, (pad, pad))
    sub.putalpha(tmp)
    canvas.alpha_composite(sub)
    canvas.save(os.path.join(IMG, out))
    print(out, canvas.size, round(os.path.getsize(os.path.join(IMG, out)) / 1024), "KB")


def paper_border(src_png, out, w=760, border=11, contrast=1.25):
    """Nhan mot anh da tach nen san, do trang den roi vien trang quanh hinh."""
    from PIL import ImageFilter
    if os.path.exists(os.path.join(IMG, out)) and not os.environ.get("FORCE"):
        print(out, "da co, bo qua"); return
    cut = Image.open(os.path.join(RAW, src_png)).convert("RGBA")
    bb = cut.getbbox()
    if bb:
        cut = cut.crop(bb)
    cut = cut.resize((w, round(cut.height * w / cut.width)), Image.LANCZOS)
    rgb = ImageEnhance.Contrast(ImageOps.grayscale(cut.convert("RGB")).convert("RGB")).enhance(contrast)
    alpha = cut.getchannel("A").point(lambda v: 255 if v > 120 else 0)
    pad = border + 6
    canvas = Image.new("RGBA", (cut.width + pad * 2, cut.height + pad * 2), (0, 0, 0, 0))
    big = Image.new("L", canvas.size, 0)
    big.paste(alpha, (pad, pad))
    for _ in range(max(1, round(border / 4))):
        big = big.filter(ImageFilter.MaxFilter(9))
    big = big.filter(ImageFilter.GaussianBlur(0.6))
    canvas.paste(Image.new("RGBA", canvas.size, (255, 255, 255, 255)), (0, 0), big)
    sub = Image.new("RGBA", canvas.size, (0, 0, 0, 0))
    sub.paste(rgb, (pad, pad))
    tmp = Image.new("L", canvas.size, 0)
    tmp.paste(alpha, (pad, pad))
    sub.putalpha(tmp)
    canvas.alpha_composite(sub)
    canvas.save(os.path.join(IMG, out))
    print(out, canvas.size, round(os.path.getsize(os.path.join(IMG, out)) / 1024), "KB")


paper_bg("giay.jpg", "giay.jpg")
paper_cut("tuong-hbt-hcm.jpg", "cut-hbt.png", 820)
paper_cut("tuong-trung-trac-vuong.jpg", "cut-trung-trac.png", 620, crop=(0.20, 0.00, 0.78, 0.72))
paper_cut("linh-han-yangjiawan.jpg", "cut-linh-han.png", 620, crop=(0.46, 0.02, 0.95, 0.96))
# Ma Vien: rembg chay tren anh goc lam mat nua nguoi phia tren vi nen la tan cay.
# Dung lai ban cut da co tu truoc, chi them vien trang.
paper_border("tuong-ma-vien.png", "cut-ma-vien.png", 780)
