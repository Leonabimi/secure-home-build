#!/usr/bin/env python3
"""Fix DEKORI job photos and export them in every ad size.

    python3 marketing/scripts/fix_photos.py marketing/photos/in
    python3 marketing/scripts/fix_photos.py marketing/photos/in --headline "Dritare të reja para dimrit" --badge "Matje falas"
    python3 marketing/scripts/fix_photos.py --pair old.jpg new.jpg --headline "Para dhe pas"

For every photo it writes, per format (square 1:1, feed 4:5, story 9:16, link 1.91:1):
    <name>_<format>_clean.jpg    colour-fixed and cropped, no text (TikTok/Reels: add text in the app)
    <name>_<format>_brand.jpg    with the DEKORI mark, headline and phone (Facebook ads, posts)

Fixes applied: EXIF rotation, white balance, contrast, brightness, clarity, colour, sharpening.
A photo too wide or tall for a format is placed on a blurred copy of itself instead of being cut in half.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont, ImageOps, ImageStat

ROOT = Path(__file__).resolve().parents[1]
FONTS = ROOT / "fonts"

INK = (18, 18, 17)
STONE = (243, 242, 239)
BRONZE = (210, 155, 102)

PHONE = "049 257 164"
DEFAULT_SUB = f"Fushë Kosovë · Matje falas · WhatsApp {PHONE}"

FORMATS = {
    "square": (1080, 1080),
    "feed": (1080, 1350),
    "story": (1080, 1920),
    "link": (1200, 628),
}
# Space the platform UI covers at the bottom (TikTok/Reels captions and buttons).
BOTTOM_SAFE = {"square": 64, "feed": 72, "story": 380, "link": 40}
# Where a photo on a blurred background may sit: below the badge, above the headline block.
TOP_RESERVE = {"square": 132, "feed": 150, "story": 250, "link": 24}
TEXT_RESERVE = {"square": 330, "feed": 380, "story": 800, "link": 24}
# Crop when it cuts at most this share of the photo; otherwise place it on a blurred background.
MAX_CROP_LOSS = 0.30
IMAGE_EXT = {".jpg", ".jpeg", ".png", ".webp", ".heic", ".JPG", ".JPEG", ".PNG"}


def font(size: int, weight: str = "Regular") -> ImageFont.FreeTypeFont:
    if weight == "Serif":
        return ImageFont.truetype(str(FONTS / "InstrumentSerif-Regular.ttf"), size)
    f = ImageFont.truetype(str(FONTS / "InstrumentSans.ttf"), size)
    f.set_variation_by_name(weight)
    return f


# ---------- photo fixes ----------

def white_balance(im: Image.Image, strength: float = 0.6) -> Image.Image:
    """Grey-world balance, blended so warm interiors keep some warmth."""
    r, g, b = ImageStat.Stat(im).mean
    avg = (r + g + b) / 3
    gains = [1 + strength * (avg / max(c, 1) - 1) for c in (r, g, b)]
    bands = [band.point(lambda v, k=k: min(255, int(v * k))) for band, k in zip(im.split(), gains)]
    return Image.merge("RGB", bands)


def lift_exposure(im: Image.Image, target: float = 122) -> Image.Image:
    """Gamma lift for dull, overcast phone shots; leaves bright photos alone."""
    lum = ImageStat.Stat(im.convert("L")).mean[0]
    if lum >= target:
        return im
    gamma = max(0.75, min(1.0, (lum / target) ** 0.6))
    lut = [min(255, int(255 * (i / 255) ** gamma)) for i in range(256)]
    return im.point(lut * 3)


def enhance(im: Image.Image) -> Image.Image:
    im = ImageOps.exif_transpose(im).convert("RGB")
    im = white_balance(im)
    im = ImageOps.autocontrast(im, cutoff=(0.5, 0.8), preserve_tone=True)
    im = lift_exposure(im)
    im = im.filter(ImageFilter.UnsharpMask(radius=24, percent=18, threshold=3))  # clarity
    from PIL import ImageEnhance

    im = ImageEnhance.Color(im).enhance(1.12)
    return im


def finish(im: Image.Image) -> Image.Image:
    return im.filter(ImageFilter.UnsharpMask(radius=1.4, percent=70, threshold=3))


# ---------- layout ----------

def cover(im: Image.Image, size: tuple[int, int], y_bias: float = 0.45) -> Image.Image:
    """Scale to fill size and crop; y_bias < 0.5 keeps a little more of the top (roofs, window heads)."""
    w, h = size
    scale = max(w / im.width, h / im.height)
    rs = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    left = (rs.width - w) // 2
    top = int((rs.height - h) * y_bias)
    return rs.crop((left, top, left + w, top + h))


def rounded(im: Image.Image, radius: int) -> Image.Image:
    mask = Image.new("L", im.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, im.width - 1, im.height - 1), radius, fill=255)
    out = Image.new("RGBA", im.size)
    out.paste(im, (0, 0), mask)
    return out


def blur_fit(im: Image.Image, size: tuple[int, int], fmt: str) -> Image.Image:
    """Whole photo on a blurred, darkened copy of itself, between the badge band and the text band."""
    w, h = size
    bg = cover(im, size).filter(ImageFilter.GaussianBlur(48))
    bg = Image.blend(bg, Image.new("RGB", size, INK), 0.45)
    pad = 48
    y_top, y_bottom = TOP_RESERVE[fmt], h - TEXT_RESERVE[fmt]
    scale = min((w - 2 * pad) / im.width, (y_bottom - y_top) / im.height)
    fg = rounded(im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS), 28)
    bg.paste(fg, ((w - fg.width) // 2, y_top + (y_bottom - y_top - fg.height) // 2), fg)
    return bg


def crop_loss(im: Image.Image, size: tuple[int, int]) -> float:
    a, b = im.width / im.height, size[0] / size[1]
    return 1 - min(a, b) / max(a, b)


def place(im: Image.Image, fmt: str, max_crop: float = MAX_CROP_LOSS) -> Image.Image:
    size = FORMATS[fmt]
    return cover(im, size) if crop_loss(im, size) <= max_crop else blur_fit(im, size, fmt)


# ---------- brand overlay ----------

def draw_mark(d: ImageDraw.ImageDraw, x: int, y: int, s: int) -> None:
    """The DEKORI window mark (same geometry as public/favicon.svg)."""
    k = s / 28
    d.rounded_rectangle((x + 5 * k, y + 5 * k, x + 23 * k, y + 23 * k), radius=4 * k, outline=STONE, width=max(2, round(2.4 * k)))
    d.line((x + 14 * k, y + 5.5 * k, x + 14 * k, y + 22.5 * k), fill=STONE, width=max(2, round(2 * k)))
    d.line((x + 5.5 * k, y + 14 * k, x + 22.5 * k, y + 14 * k), fill=STONE, width=max(2, round(2 * k)))
    d.rounded_rectangle((x + 15.4 * k, y + 6.4 * k, x + 21.6 * k, y + 12.6 * k), radius=1.5 * k, fill=BRONZE)


def wrap(text: str, f: ImageFont.FreeTypeFont, max_w: int) -> list[str]:
    lines, line = [], ""
    for word in text.split():
        trial = f"{line} {word}".strip()
        if f.getlength(trial) <= max_w or not line:
            line = trial
        else:
            lines.append(line)
            line = word
    if line:
        lines.append(line)
    return lines


def bottom_shade(size: tuple[int, int], start: float) -> Image.Image:
    w, h = size
    shade = Image.new("L", (1, h), 0)
    y0 = int(h * start)
    for y in range(y0, h):
        shade.putpixel((0, y), int(225 * ((y - y0) / max(1, h - y0)) ** 0.9))
    shade = shade.resize(size)
    layer = Image.new("RGBA", size, INK + (0,))
    layer.putalpha(shade)
    return layer


def brand(im: Image.Image, fmt: str, headline: str | None, sub: str | None, badge: str | None) -> Image.Image:
    w, h = im.size
    small = fmt == "link"
    margin = 44 if small else 64
    out = im.convert("RGBA")
    out.alpha_composite(bottom_shade(im.size, 0.38 if small else 0.45 if fmt != "story" else 0.40))
    d = ImageDraw.Draw(out)

    f_head = font(50 if small else 76, "Bold")
    f_sub = font(26 if small else 34, "Medium")
    f_word = font(30 if small else 40, "SemiBold")

    y = h - BOTTOM_SAFE[fmt] - margin // 2
    if sub:
        y -= f_sub.size
        d.text((margin, y), sub, font=f_sub, fill=STONE + (225,))
        y -= 22
    if headline:
        lines = wrap(headline, f_head, w - 2 * margin)
        lh = int(f_head.size * 1.08)
        y -= lh * len(lines)
        for i, line in enumerate(lines):
            d.text((margin, y + i * lh), line, font=f_head, fill=STONE)
        y -= 26
    mark = 44 if small else 60
    y -= mark
    draw_mark(d, margin - 6, y, mark)
    d.text((margin + mark + 4, y + mark // 2), "dekori", font=f_word, fill=STONE, anchor="lm")

    if badge:
        f_badge = font(26 if small else 34, "SemiBold")
        tw = f_badge.getlength(badge)
        top = 150 if fmt == "story" else margin  # clear of the TikTok/Reels top bar
        box = (margin, top, margin + tw + 48, top + f_badge.size + 30)
        d.rounded_rectangle(box, radius=(box[3] - box[1]) // 2, fill=BRONZE)
        d.text(((box[0] + box[2]) // 2, (box[1] + box[3]) // 2), badge, font=f_badge, fill=INK, anchor="mm")
    return out.convert("RGB")


# ---------- before / after ----------

def label(d: ImageDraw.ImageDraw, xy: tuple[int, int], text: str, accent: bool) -> None:
    f = font(34, "Bold")
    tw = f.getlength(text)
    x, y = xy
    d.rounded_rectangle((x, y, x + tw + 44, y + 58), radius=29, fill=BRONZE if accent else INK)
    d.text((x + 22 + tw / 2, y + 29), text, font=f, fill=INK if accent else STONE, anchor="mm")


def before_after(before: Image.Image, after: Image.Image, fmt: str) -> Image.Image:
    w, h = FORMATS[fmt]
    gap = 8
    canvas = Image.new("RGB", (w, h), STONE)
    d = ImageDraw.Draw(canvas)
    if fmt in ("square", "link"):  # side by side
        half = (w - gap) // 2
        canvas.paste(cover(before, (half, h)), (0, 0))
        canvas.paste(cover(after, (half, h)), (half + gap, 0))
        label(d, (32, 32), "PARA", False)
        label(d, (half + gap + 32, 32), "PAS", True)
    else:  # stacked
        usable = h - (BOTTOM_SAFE[fmt] + 260 if fmt == "story" else 0)
        top_h = (usable - gap) // 2
        canvas.paste(cover(before, (w, top_h)), (0, 0))
        canvas.paste(cover(after, (w, usable - top_h - gap)), (0, top_h + gap))
        if usable < h:
            canvas.paste(Image.new("RGB", (w, h - usable), INK), (0, usable))
        label(d, (40, 150 if fmt == "story" else 40), "PARA", False)
        label(d, (40, top_h + gap + 40), "PAS", True)
    return canvas


# ---------- CLI ----------

def save(im: Image.Image, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    finish(im).save(path, "JPEG", quality=90, optimize=True, progressive=True)
    print(f"  wrote {path}")


def run_photo(src: Path, out: Path, formats: list[str], headline, sub, badge, clean_only: bool, max_crop: float) -> None:
    print(f"{src.name}")
    im = enhance(Image.open(src))
    for fmt in formats:
        placed = place(im, fmt, max_crop)
        save(placed, out / f"{src.stem}_{fmt}_clean.jpg")
        if not clean_only:
            save(brand(placed, fmt, headline, sub, badge), out / f"{src.stem}_{fmt}_brand.jpg")


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("inputs", nargs="*", type=Path, help="photos or folders of photos")
    p.add_argument("-o", "--out", type=Path, default=ROOT / "photos" / "out")
    p.add_argument("--formats", default="square,feed,story,link", help="comma list of: " + ",".join(FORMATS))
    p.add_argument("--headline", help="big text on branded images, e.g. 'Dritare të reja para dimrit'")
    p.add_argument("--sub", default=DEFAULT_SUB, help="small line under the headline ('' to hide)")
    p.add_argument("--badge", help="bronze pill at the top, e.g. 'Matje falas'")
    p.add_argument("--max-crop", type=float, default=MAX_CROP_LOSS,
                   help="crop when it cuts at most this share of the photo (0-1); 1 = always fill the frame")
    p.add_argument("--clean-only", action="store_true", help="skip branded versions")
    p.add_argument("--pair", nargs=2, type=Path, metavar=("BEFORE", "AFTER"), help="make a before/after image")
    p.add_argument("--name", help="output name for --pair (default: <after>_para-pas)")
    a = p.parse_args(argv)

    formats = [f.strip() for f in a.formats.split(",") if f.strip()]
    bad = [f for f in formats if f not in FORMATS]
    if bad:
        p.error(f"unknown format(s): {', '.join(bad)}")
    sub = a.sub or None

    if a.pair:
        before, after = (enhance(Image.open(x)) for x in a.pair)
        name = a.name or f"{a.pair[1].stem}_para-pas"
        print(name)
        for fmt in formats:
            ba = before_after(before, after, fmt)
            save(ba, a.out / f"{name}_{fmt}_clean.jpg")
            if not a.clean_only:
                save(brand(ba, fmt, a.headline, sub, a.badge), a.out / f"{name}_{fmt}_brand.jpg")
        return 0

    if not a.inputs:
        p.error("give photos or a folder (or --pair BEFORE AFTER)")
    files = []
    for x in a.inputs:
        files += sorted(f for f in x.iterdir() if f.suffix in IMAGE_EXT) if x.is_dir() else [x]
    if not files:
        print("No photos found.", file=sys.stderr)
        return 1
    for f in files:
        try:
            run_photo(f, a.out, formats, a.headline, sub, a.badge, a.clean_only, a.max_crop)
        except Exception as e:  # keep going on one bad file
            print(f"  skipped {f.name}: {e}", file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
