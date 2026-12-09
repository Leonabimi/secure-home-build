#!/usr/bin/env python3
"""DEKORI on TikTok through the Content Posting API.

    python3 marketing/scripts/tiktok.py login                 print the sign-in link (open it, approve, copy ?code=...)
    python3 marketing/scripts/tiktok.py token CODE            swap the code for tokens (saved to marketing/.tiktok-token.json)
    python3 marketing/scripts/tiktok.py me                    account check + what posting options TikTok allows
    python3 marketing/scripts/tiktok.py draft VIDEO.mp4       send to the TikTok app inbox as a draft (add a sound, then post)
    python3 marketing/scripts/tiktok.py post VIDEO.mp4 --caption "..."   publish directly
    python3 marketing/scripts/tiktok.py status PUBLISH_ID     check an upload

Draft is the default way of working: a trending sound is added in the app, which the API cannot do.
Until TikTok audits the app, direct posts can only be private (SELF_ONLY); drafts have no such limit.
Settings: TIKTOK_CLIENT_KEY, TIKTOK_CLIENT_SECRET, TIKTOK_REDIRECT_URI in marketing/.env.
"""
from __future__ import annotations

import argparse
import json
import math
import secrets
import sys
import time
from pathlib import Path
from urllib.parse import urlencode

import requests

sys.path.insert(0, str(Path(__file__).parent))
from _env import ROOT, load_env, need  # noqa: E402

API = "https://open.tiktokapis.com/v2"
TOKEN_FILE = ROOT / ".tiktok-token.json"
SCOPES = "user.info.basic,video.upload,video.publish"
CHUNK = 10 * 1024 * 1024  # TikTok: chunks 5–64 MB, the last one may be up to 128 MB
SINGLE_MAX = 64 * 1024 * 1024


def cfg() -> dict:
    load_env()
    return need("TIKTOK_CLIENT_KEY", "TIKTOK_CLIENT_SECRET", "TIKTOK_REDIRECT_URI")


def save_token(body: dict) -> None:
    body["obtained_at"] = int(time.time())
    TOKEN_FILE.write_text(json.dumps(body, indent=2))
    TOKEN_FILE.chmod(0o600)


def oauth(payload: dict) -> dict:
    r = requests.post(f"{API}/oauth/token/", data=payload,
                      headers={"Content-Type": "application/x-www-form-urlencoded"}, timeout=60)
    body = r.json()
    if "access_token" not in body:
        raise SystemExit(f"TikTok sign-in failed: {body.get('error_description') or body}")
    return body


def access_token() -> str:
    if not TOKEN_FILE.exists():
        raise SystemExit("Not signed in: run `tiktok.py login`, then `tiktok.py token CODE`")
    tok = json.loads(TOKEN_FILE.read_text())
    if time.time() > tok["obtained_at"] + tok.get("expires_in", 0) - 300:
        c = cfg()
        tok = oauth({"client_key": c["TIKTOK_CLIENT_KEY"], "client_secret": c["TIKTOK_CLIENT_SECRET"],
                     "grant_type": "refresh_token", "refresh_token": tok["refresh_token"]})
        save_token(tok)
    return tok["access_token"]


def api(path: str, payload: dict | None = None) -> dict:
    r = requests.post(f"{API}/{path}", json=payload or {}, timeout=60,
                      headers={"Authorization": f"Bearer {access_token()}", "Content-Type": "application/json; charset=UTF-8"})
    body = r.json()
    err = body.get("error", {})
    if err.get("code") not in (None, "ok"):
        raise SystemExit(f"TikTok API error on {path}: {err.get('code')} – {err.get('message')}")
    return body.get("data", {})


def upload(upload_url: str, video: Path, chunk_size: int, total: int) -> None:
    size = video.stat().st_size
    with video.open("rb") as fh:
        for i in range(total):
            start = i * chunk_size
            end = size - 1 if i == total - 1 else start + chunk_size - 1
            fh.seek(start)
            data = fh.read(end - start + 1)
            r = requests.put(upload_url, data=data, timeout=600, headers={
                "Content-Type": "video/mp4", "Content-Length": str(len(data)),
                "Content-Range": f"bytes {start}-{end}/{size}"})
            if r.status_code not in (200, 201, 206):
                raise SystemExit(f"Upload failed on chunk {i + 1}/{total}: HTTP {r.status_code} {r.text[:200]}")
            print(f"  uploaded chunk {i + 1}/{total}")


def source_info(video: Path) -> tuple[dict, int, int]:
    size = video.stat().st_size
    if size <= SINGLE_MAX:
        chunk, total = size, 1
    else:
        chunk, total = CHUNK, math.floor(size / CHUNK)
    return {"source": "FILE_UPLOAD", "video_size": size, "chunk_size": chunk, "total_chunk_count": total}, chunk, total


# ---------- commands ----------

def cmd_login(_a) -> None:
    c = cfg()
    q = {"client_key": c["TIKTOK_CLIENT_KEY"], "scope": SCOPES, "response_type": "code",
         "redirect_uri": c["TIKTOK_REDIRECT_URI"], "state": secrets.token_urlsafe(12)}
    print("Open this link while logged in to the DEKORI TikTok account, approve, then copy the `code` from the address bar:\n")
    print("https://www.tiktok.com/v2/auth/authorize/?" + urlencode(q))


def cmd_token(a) -> None:
    c = cfg()
    save_token(oauth({"client_key": c["TIKTOK_CLIENT_KEY"], "client_secret": c["TIKTOK_CLIENT_SECRET"],
                      "code": a.code, "grant_type": "authorization_code", "redirect_uri": c["TIKTOK_REDIRECT_URI"]}))
    print(f"Signed in. Tokens saved to {TOKEN_FILE} (keep it private).")


def cmd_me(_a) -> None:
    info = api("post/publish/creator_info/query/")
    print(f"Account: @{info.get('creator_username')} ({info.get('creator_nickname')})")
    print(f"Allowed privacy for direct posts: {', '.join(info.get('privacy_level_options', []))}")
    print(f"Max video length: {info.get('max_video_post_duration_sec')} s")


def cmd_draft(a) -> None:
    video = Path(a.video)
    info, chunk, total = source_info(video)
    data = api("post/publish/inbox/video/init/", {"source_info": info})
    upload(data["upload_url"], video, chunk, total)
    print(f"Sent to the TikTok inbox as a draft. Open TikTok > notifications to finish it. publish_id={data['publish_id']}")


def cmd_post(a) -> None:
    video = Path(a.video)
    options = api("post/publish/creator_info/query/").get("privacy_level_options", [])
    privacy = "PUBLIC_TO_EVERYONE" if "PUBLIC_TO_EVERYONE" in options else "SELF_ONLY"
    if privacy == "SELF_ONLY":
        print("Note: this app is not audited yet, so TikTok only allows a private post. Use `draft` to publish publicly.")
    info, chunk, total = source_info(video)
    data = api("post/publish/video/init/", {
        "post_info": {"title": a.caption, "privacy_level": privacy, "disable_comment": False,
                      "disable_duet": False, "disable_stitch": False, "video_cover_timestamp_ms": 1000},
        "source_info": info,
    })
    upload(data["upload_url"], video, chunk, total)
    print(f"Uploaded. publish_id={data['publish_id']} (check with: tiktok.py status {data['publish_id']})")


def cmd_status(a) -> None:
    print(json.dumps(api("post/publish/status/fetch/", {"publish_id": a.publish_id}), indent=2))


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("login")
    sub.add_parser("token").add_argument("code")
    sub.add_parser("me")
    sub.add_parser("draft").add_argument("video")
    pp = sub.add_parser("post")
    pp.add_argument("video")
    pp.add_argument("--caption", required=True)
    sub.add_parser("status").add_argument("publish_id")
    a = p.parse_args(argv)
    {"login": cmd_login, "token": cmd_token, "me": cmd_me, "draft": cmd_draft, "post": cmd_post, "status": cmd_status}[a.cmd](a)
    return 0


if __name__ == "__main__":
    sys.exit(main())
