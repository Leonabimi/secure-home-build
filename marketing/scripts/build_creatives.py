#!/usr/bin/env python3
"""Make the ad images listed in marketing/ads/campaigns.json.

    python3 marketing/scripts/build_creatives.py

Writes marketing/creatives/<ad key>_<format>.jpg (feed 4:5 is what meta.py uploads;
square and story are for manual use, posts and Stories) plus the builder/business images.
Photos are read from marketing/photos/in/.
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from fix_photos import DEFAULT_SUB, brand, enhance, finish, place  # noqa: E402

ROOT = Path(__file__).resolve().parents[1]
PHOTOS = ROOT / "photos" / "in"
OUT = ROOT / "creatives"
EXTRA_FORMATS = ("square", "story")


def render(spec: dict, name: str) -> list[Path]:
    src = PHOTOS / spec["photo"]
    if not src.exists():
        print(f"  missing photo {src} (skipped {name})", file=sys.stderr)
        return []
    im = enhance(Image.open(src))
    written = []
    for fmt in dict.fromkeys([spec.get("format", "feed"), *EXTRA_FORMATS]):
        out = OUT / f"{name}_{fmt}.jpg"
        img = brand(place(im, fmt, spec.get("max_crop", 0.30)), fmt, spec.get("headline"), spec.get("sub", DEFAULT_SUB), spec.get("badge"))
        finish(img).save(out, "JPEG", quality=90, optimize=True, progressive=True)
        written.append(out)
    return written


def main() -> int:
    config = json.loads((ROOT / "ads" / "campaigns.json").read_text(encoding="utf-8"))
    OUT.mkdir(parents=True, exist_ok=True)
    count = 0
    for c in config["campaigns"]:
        for ad in c["ads"]:
            files = render(ad["image"], ad["key"])
            count += len(files)
            print(f"{ad['key']:>4}  {ad['name']}: {', '.join(f.name for f in files)}")
    for i, spec in enumerate(config.get("builder_creatives", []), 1):
        files = render(spec, f"D{i}")
        count += len(files)
        print(f"  D{i}  {spec['headline']}: {', '.join(f.name for f in files)}")
    print(f"{count} images in {OUT}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
