# Do lai anh tu assets/raw cho dung style moi.
# Reel cu da nuong anh theo nen toi (nhuom do, nhuom xanh, xoa het mau), dan len
# nen giay trang thi nhin sai hoan toan. Lay ban goc, chi thu nho, giu mau that.
# Dung: python anh-lai.py <slug>
import json, os, sys
from PIL import Image

LICH = os.path.dirname(os.path.abspath(__file__)) + "/.."
slug = sys.argv[1]
ROOT = os.path.join(LICH, slug)
RAW = os.path.join(ROOT, "assets", "raw")
IMG = os.path.join(ROOT, "video", "assets", "img")
spec = json.load(open(os.path.join(ROOT, "spec.json"), encoding="utf-8"))

names = [sc["img"]["src"] for sc in spec["scenes"] if sc.get("img")]
done, miss = 0, []
for n in names:
    src = os.path.join(RAW, n)
    if not os.path.exists(src):
        miss.append(n); continue
    im = Image.open(src).convert("RGB")
    if im.width > 1000:
        im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS)
    im.save(os.path.join(IMG, n), quality=90)
    done += 1
print(f"{slug}: do lai {done}/{len(names)} anh" + (f" | THIEU ban goc: {', '.join(miss)}" if miss else ""))
