#!/usr/bin/env python3
"""Printable A5 flyer for the free winter check, with a QR code that opens WhatsApp.

    python3 marketing/scripts/make_flyer.py
    python3 marketing/scripts/make_flyer.py --photo house-2022b.jpg

Writes marketing/print/flyer-a5.pdf (one A5 page) and flyer-a4-2up.pdf (two A5 flyers on one A4 sheet,
cut in half: the cheap way to print 200). The WhatsApp message the QR code opens says "(fletushkë)",
so leads from flyers can be told apart.
"""
from __future__ import annotations

import argparse
import sys
from pathlib import Path
from urllib.parse import quote

import qrcode
from PIL import Image, ImageDraw

sys.path.insert(0, str(Path(__file__).parent))
from fix_photos import BRONZE, INK, STONE, cover, enhance, font, rounded, wrap  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "print"
DPI = 300
A5 = (1748, 2480)  # 148 x 210 mm at 300 dpi
MUTED = (93, 91, 87)
WHATSAPP = "38349257164"
QR_TEXT = "Përshëndetje! Dua një termin për kontrollin falas të dritareve. (fletushkë)"


def draw_mark(d: ImageDraw.ImageDraw, x: int, y: int, s: int) -> None:
    k = s / 28
    d.rounded_rectangle((x, y, x + s, y + s), radius=7 * k, fill=INK)
    d.rounded_rectangle((x + 5 * k, y + 5 * k, x + 23 * k, y + 23 * k), radius=4 * k, outline=STONE, width=round(2.4 * k))
    d.line((x + 14 * k, y + 5.5 * k, x + 14 * k, y + 22.5 * k), fill=STONE, width=round(2 * k))
    d.line((x + 5.5 * k, y + 14 * k, x + 22.5 * k, y + 14 * k), fill=STONE, width=round(2 * k))
    d.rounded_rectangle((x + 15.4 * k, y + 6.4 * k, x + 21.6 * k, y + 12.6 * k), radius=1.5 * k, fill=BRONZE)


def flyer(photo: Path) -> Image.Image:
    w, h = A5
    m = 120
    im = Image.new("RGB", A5, STONE)
    d = ImageDraw.Draw(im)

    draw_mark(d, m, m, 110)
    d.text((m + 140, m + 55), "dekori", font=font(84, "SemiBold"), fill=INK, anchor="lm")
    d.text((w - m, m + 55), "Që nga 2005", font=font(44, "Medium"), fill=MUTED, anchor="rm")

    y = 330
    badge = "Vetëm 10 termine këtë javë"
    fb = font(46, "SemiBold")
    bw = fb.getlength(badge) + 70
    d.rounded_rectangle((m, y, m + bw, y + 86), radius=43, fill=BRONZE)
    d.text((m + bw / 2, y + 43), badge, font=fb, fill=INK, anchor="mm")

    y += 130
    fh = font(150, "Bold")
    for line in wrap("Kontroll FALAS i dritareve para dimrit", fh, w - 2 * m):
        d.text((m, y), line, font=fh, fill=INK)
        y += 160

    y += 50
    ph = 540
    pic = cover(enhance(Image.open(photo)), (w - 2 * m, ph))
    pr = rounded(pic, 36)
    im.paste(pr, (m, y), pr)
    y += ph + 60

    fl = font(52, "Medium")
    for item in ("Rregullojmë mekanizmat, gominat dhe roletat",
                 "Për dritare PVC të çdo marke",
                 "Paguani vetëm nëse rregullojmë diçka"):
        d.ellipse((m, y + 18, m + 26, y + 44), fill=BRONZE)
        d.text((m + 50, y), item, font=fl, fill=INK)
        y += 80

    y += 20
    fs = font(40, "Regular")
    for line in wrap("Mbi 800 kWh në muaj, rryma kushton 15.43 cent për kWh në vend të 9.05. "
                     "Dritaret që mbyllen mirë e mbajnë ngrohjen brenda.", fs, w - 2 * m):
        d.text((m, y), line, font=fs, fill=MUTED)
        y += 54

    # Contact band
    band_top = h - 520
    d.rectangle((0, band_top, w, h), fill=INK)
    qr = qrcode.QRCode(border=2, box_size=10, error_correction=qrcode.constants.ERROR_CORRECT_M)
    qr.add_data(f"https://wa.me/{WHATSAPP}?text={quote(QR_TEXT)}")
    qimg = qr.make_image(fill_color="black", back_color="white").convert("RGB").resize((380, 380), Image.NEAREST)
    im.paste(qimg, (w - m - 380, band_top + 70))
    d.text((m, band_top + 90), "Skanoni për WhatsApp", font=font(48, "Medium"), fill=STONE)
    d.text((m, band_top + 160), "049 257 164", font=font(124, "Bold"), fill=STONE)
    d.text((m, band_top + 320), "Fushë Kosovë · Prishtinë · Obiliq", font=font(40, "Regular"), fill=STONE)
    d.text((m, band_top + 375), "Lipjan · Drenas · Graçanicë", font=font(40, "Regular"), fill=STONE)
    return im


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("--photo", default="house-2022b.jpg", help="photo in marketing/photos/in/")
    a = p.parse_args(argv)
    OUT.mkdir(parents=True, exist_ok=True)
    f = flyer(ROOT / "photos" / "in" / a.photo)
    f.save(OUT / "flyer-a5.pdf", resolution=DPI)
    f.save(OUT / "flyer-a5.png")
    sheet = Image.new("RGB", (2480, 3508), "white")  # A4 portrait; two A5 flyers turned sideways
    rot = f.rotate(90, expand=True)  # A5 landscape: 2480 x 1748
    sheet.paste(rot, (0, 0))
    sheet.paste(rot, (0, 1754))
    sheet.save(OUT / "flyer-a4-2up.pdf", resolution=DPI)
    print(f"wrote {OUT / 'flyer-a5.pdf'}, {OUT / 'flyer-a4-2up.pdf'} and a PNG preview")
    return 0


if __name__ == "__main__":
    sys.exit(main())
