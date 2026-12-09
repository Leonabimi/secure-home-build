#!/usr/bin/env python3
"""Turn photos into a vertical 9:16 video for TikTok and Reels (slow zoom + slide transitions, no sound).

    python3 marketing/scripts/make_video.py marketing/creatives/B1_story.jpg marketing/creatives/B2_story.jpg -o out.mp4
    python3 marketing/scripts/make_video.py photos/in/*.jpg --seconds 2.5 -o marketing/videos/projektet.mp4

Raw photos are colour-fixed and fitted to 1080x1920 first; images already 1080x1920 are used as they are.
Add a trending sound in the TikTok app (send it with `tiktok.py draft`). Needs ffmpeg.
"""
from __future__ import annotations

import argparse
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from PIL import Image

sys.path.insert(0, str(Path(__file__).parent))
from fix_photos import enhance, finish, place  # noqa: E402

W, H, FPS, FADE = 1080, 1920, 30, 0.5


def prepare(src: Path, tmp: Path, i: int) -> Path:
    im = Image.open(src)
    if im.size != (W, H):
        im = finish(place(enhance(im), "story"))
    out = tmp / f"{i:03}.jpg"
    im.convert("RGB").save(out, quality=95)
    return out


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    p.add_argument("images", nargs="+", type=Path)
    p.add_argument("-o", "--out", type=Path, required=True)
    p.add_argument("--seconds", type=float, default=2.6, help="time on each image")
    p.add_argument("--transition", default="slideleft", help="ffmpeg xfade transition (fade, slideleft, wipeup, ...)")
    a = p.parse_args(argv)
    if not shutil.which("ffmpeg"):
        raise SystemExit("ffmpeg is not installed")

    with tempfile.TemporaryDirectory() as t:
        tmp = Path(t)
        frames = [prepare(src, tmp, i) for i, src in enumerate(a.images)]
        d = round(a.seconds * FPS)
        cmd = ["ffmpeg", "-y", "-loglevel", "error"]
        for f in frames:
            cmd += ["-i", str(f)]
        parts = []
        for i in range(len(frames)):
            # Upscale first so the slow zoom does not jitter.
            parts.append(f"[{i}:v]scale={W * 2}:{H * 2},zoompan=z='min(zoom+0.0007,1.07)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
                         f":d={d}:s={W}x{H}:fps={FPS},setsar=1,format=yuv420p[v{i}]")
        last, offset = "v0", 0.0
        for i in range(1, len(frames)):
            offset += a.seconds - FADE
            parts.append(f"[{last}][v{i}]xfade=transition={a.transition}:duration={FADE}:offset={offset:.3f}[x{i}]")
            last = f"x{i}"
        cmd += ["-filter_complex", ";".join(parts), "-map", f"[{last}]", "-r", str(FPS),
                "-c:v", "libx264", "-preset", "medium", "-crf", "20", "-pix_fmt", "yuv420p", "-movflags", "+faststart", str(a.out)]
        a.out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(cmd, check=True)
    length = len(frames) * a.seconds - (len(frames) - 1) * FADE
    print(f"wrote {a.out} ({length:.1f} s, {W}x{H})")
    return 0


if __name__ == "__main__":
    sys.exit(main())
