"""Cuts the shop's own photos into clean web images.

Usage:  python tools/make-images.py            (needs Pillow; run from the project folder)
Reads   source-photos/   (not in git)
Writes  public/photos/, public/brand/, public/og.jpg, src/app/icon.png, src/app/apple-icon.png
        and src/data/photos.json (sizes, used by the image component)

Each photo below has a crop box (left, top, right, bottom) in pixels of the original. The boxes leave
out the logo, phone number and design-code text printed on the originals. Nothing is retouched.
"""

import json
import shutil
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "source-photos"
OUT = ROOT / "public" / "photos"
BRAND = ROOT / "public" / "brand"
MAGENTA = (217, 13, 128)  # sampled from logo.jpg
WIDTHS = (320, 640)  # plus the full crop width

CROPS = {
    # Pieces. "-2" is the second photo on the piece's page.
    "blush-necklace": ("000", (250, 440, 1010, 1200)),
    "bridal-green-centre": ("001", (0, 130, 1080, 1210)),
    "choker-red": ("003", (350, 350, 1080, 1080)),
    "bridal-green-drops": ("004", (235, 668, 835, 1268)),
    "bridal-green-drops-2": ("004", (190, 10, 790, 610)),
    "bridal-gold-tone": ("093", (0, 215, 640, 855)),
    "bridal-gold-tone-2": ("093", (0, 235, 640, 1035)),
    "kundan-green-strands": ("046", (105, 300, 927, 1122)),
    "kundan-flowers": ("050", (120, 430, 1020, 1258)),
    "kundan-flowers-2": ("050", (295, 575, 1015, 1295)),
    "kundan-green-pendant": ("051", (190, 650, 965, 1425)),
    "kundan-green-pendant-2": ("051", (352, 380, 752, 780)),
    "kundan-pale-green": ("089", (0, 370, 640, 1010)),
    "kundan-pale-green-2": ("089", (0, 130, 640, 1050)),
    "ad-gold-drops": ("037", (392, 758, 842, 1208)),
    "ad-flower-drop": ("038", (388, 850, 838, 1300)),
    "ad-fringe": ("040", (402, 830, 862, 1290)),
    "ad-tassel": ("041", (346, 636, 1080, 1370)),
    "ad-tassel-2": ("041", (346, 100, 1080, 1380)),
    "ad-leaf": ("047", (200, 362, 850, 1012)),
    "ad-leaf-2": ("047", (170, 215, 732, 777)),
    "ad-green-pendant": ("048", (90, 288, 812, 1010)),
    "hasli-blue-flower": ("063", (123, 362, 953, 1163)),
    "hasli-blue-drops": ("064", (125, 345, 1000, 1180)),
    "hasli-green-peacock": ("065", (143, 345, 963, 1165)),
    "hasli-red-almond": ("066", (128, 350, 953, 1175)),
    "hasli-red-flower": ("067", (120, 355, 980, 1215)),
    "hasli-white-blue": ("068", (105, 400, 868, 1163)),
    "hasli-green": ("070", (85, 362, 1035, 1182)),
    "hasli-maroon": ("071", (150, 362, 966, 1178)),
    "long-green-bead": ("049", (138, 336, 978, 1176)),
    "temple-pendant": ("052", (110, 455, 1020, 1365)),
    "long-two-row": ("053", (272, 555, 1080, 1363)),
    "long-two-row-2": ("053", (272, 440, 1080, 1365)),
    "bangles-clear": ("005", (30, 330, 600, 900)),
    "bangles-flower": ("042", (160, 378, 894, 1112)),
    "bangles-wide": ("043", (130, 400, 905, 1175)),
    "bangles-rectangle": ("044", (170, 440, 885, 1155)),
    "bangles-square": ("045", (195, 425, 925, 1150)),
    "bracelets-three": ("023", (180, 325, 853, 998)),
    "bracelet-maroon": ("055", (180, 470, 920, 1210)),
    "earrings-hoop": ("018", (250, 360, 1010, 1120)),
    "earrings-green": ("054", (230, 440, 880, 1090)),
    "tikka-purple": ("030", (274, 878, 734, 1338)),
    "tikka-gold-tone": ("032", (274, 875, 734, 1335)),
    "tikka-blue": ("034", (300, 892, 740, 1308)),
    "nath-green": ("058", (230, 380, 840, 990)),
    "nath-bead": ("060", (225, 377, 850, 985)),
    "nath-colours": ("061", (312, 200, 858, 712)),
    # Page photos.
    "hero-main": ("000", (130, 0, 940, 1349)),
    "hero-second": ("001", (300, 80, 950, 830)),
    "hero-small": ("044", (180, 500, 870, 1155)),
    "highlight-bridal": ("003", (345, 330, 1080, 1249)),
    "highlight-hasli": ("067", (200, 355, 888, 1215)),
    "highlight-bangles": ("043", (170, 400, 790, 1175)),
    "wholesale-main": ("049", (258, 335, 888, 1175)),
    "shop-front": ("082", (0, 390, 430, 1010)),
}


def photos():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    sizes = {}
    for name, (source, box) in CROPS.items():
        with Image.open(SRC / f"{source}.jpg") as im:
            crop = im.convert("RGB").crop(box)
        w, h = crop.size
        widths = [x for x in WIDTHS if x < w * 0.92] + [w]
        for x in widths:
            size = (x, round(h * x / w))
            crop.resize(size, Image.LANCZOS).save(OUT / f"{name}-{x}.webp", quality=80, method=6)
        crop.save(OUT / f"{name}.jpg", quality=82, optimize=True, progressive=True)
        sizes[name] = {"width": w, "height": h, "widths": widths}
    (ROOT / "src" / "data" / "photos.json").write_text(json.dumps(sizes, indent=1) + "\n", encoding="utf8")
    print(len(sizes), "photos")


def logo():
    """The logo is white on flat magenta, so the green channel is its transparency."""
    BRAND.mkdir(parents=True, exist_ok=True)
    with Image.open(SRC / "logo.jpg") as im:
        art = im.convert("RGB")
    alpha = art.getchannel("G").point(lambda g: max(0, min(255, round((g - 30) * 255 / 205))))

    def cut(box, colour, name, width):
        a = alpha.crop(box)
        a = a.crop(a.point(lambda v: 255 if v > 60 else 0).getbbox())
        out = Image.new("RGBA", a.size, colour + (0,))
        out.putalpha(a)
        if width < out.width:
            out = out.resize((width, round(out.height * width / out.width)), Image.LANCZOS)
        out.save(BRAND / name, optimize=True)
        print(name, out.size)
        return out

    name_box, full_box = (0, 510, 1024, 830), (0, 140, 1024, 830)
    cut(name_box, MAGENTA, "name-magenta.png", 480)
    cut(name_box, (255, 255, 255), "name-white.png", 720)
    full = cut(full_box, (255, 255, 255), "logo-white.png", 960)
    cut((346, 140, 684, 480), (255, 255, 255), "emblem-white.png", 320)

    art.save(BRAND / "logo.jpg", quality=88, optimize=True)
    # Tab and home-screen icons: the MK mark in its chain ring.
    art.crop((346, 144, 684, 482)).resize((192, 192), Image.LANCZOS).save(ROOT / "src/app/icon.png", optimize=True)
    art.crop((326, 124, 704, 502)).resize((180, 180), Image.LANCZOS).save(ROOT / "src/app/apple-icon.png", optimize=True)
    return full


def share_image(full):
    """1200 x 630 picture shown when a link to the site is shared."""
    og = Image.new("RGB", (1200, 630), MAGENTA)
    with Image.open(SRC / "000.jpg") as im:
        photo = im.convert("RGB").crop((130, 0, 1010, 1143)).resize((485, 630), Image.LANCZOS)
    og.paste(photo, (715, 0))
    w = 540
    mark = full.resize((w, round(full.height * w / full.width)), Image.LANCZOS)
    og.paste(mark, ((715 - w) // 2, (630 - mark.height) // 2), mark)
    og.save(ROOT / "public" / "og.jpg", quality=86, optimize=True, progressive=True)


if __name__ == "__main__":
    photos()
    share_image(logo())
