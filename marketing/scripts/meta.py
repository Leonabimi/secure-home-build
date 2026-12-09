#!/usr/bin/env python3
"""DEKORI on Facebook/Instagram through the Meta Marketing API.

    python3 marketing/scripts/meta.py check                  token, ad account, page, WhatsApp, pixel
    python3 marketing/scripts/meta.py build                  show what would be created (dry run)
    python3 marketing/scripts/meta.py build --live           create forms, images, campaigns, ad sets, ads, all PAUSED
    python3 marketing/scripts/meta.py activate --live        switch everything in state.json to ACTIVE (starts spending)
    python3 marketing/scripts/meta.py pause --live           switch everything back to PAUSED
    python3 marketing/scripts/meta.py report [--days 7]      spend and results per ad, with the day-14 rules
    python3 marketing/scripts/meta.py leads                  pull lead-form leads into marketing/leads/leads.csv
    python3 marketing/scripts/meta.py schedule [--live]      schedule photo posts from marketing/content/calendar.csv

Settings come from marketing/.env (see .env.example). Created IDs are kept in marketing/ads/state.json,
so running build again only creates what is missing. Nothing is ever created ACTIVE.
"""
from __future__ import annotations

import argparse
import csv
import json
import os
import sys
import time
from datetime import datetime, timedelta, timezone
from pathlib import Path

import requests

sys.path.insert(0, str(Path(__file__).parent))
from _env import ROOT, load_env, need  # noqa: E402

CONFIG = ROOT / "ads" / "campaigns.json"
STATE = ROOT / "ads" / "state.json"
CREATIVES = ROOT / "creatives"
LEADS_CSV = ROOT / "leads" / "leads.csv"
CALENDAR = ROOT / "content" / "calendar.csv"
KOSOVO_TZ = timezone(timedelta(hours=1))  # CET; Meta converts to the ad account's own time zone

OBJECTIVE = {"whatsapp": "OUTCOME_ENGAGEMENT", "lead_form": "OUTCOME_LEADS"}
RESULT_ACTIONS = (
    "onsite_conversion.messaging_conversation_started_7d",
    "lead",
    "onsite_conversion.lead_grouped",
)


# ---------- API ----------

class Graph:
    def __init__(self, token: str, version: str):
        self.token = token
        self.base = f"https://graph.facebook.com/{version}"
        self._page_token: str | None = None

    def call(self, method: str, path: str, token: str | None = None, files=None, **params):
        data = {k: json.dumps(v) if isinstance(v, (dict, list)) else v for k, v in params.items()}
        data["access_token"] = token or self.token
        url = f"{self.base}/{path.lstrip('/')}"
        r = requests.request(method, url, params=data if method == "GET" else None,
                             data=None if method == "GET" else data, files=files, timeout=120)
        body = r.json() if r.content else {}
        if r.status_code >= 400 or "error" in body:
            err = body.get("error", {})
            msg = err.get("error_user_msg") or err.get("message") or r.text
            raise SystemExit(f"Meta API error on {method} {path}: {msg} (code {err.get('code')}, subcode {err.get('error_subcode')})")
        return body

    def get(self, path, **p):
        return self.call("GET", path, **p)

    def post(self, path, **p):
        return self.call("POST", path, **p)

    def page_token(self, page_id: str) -> str:
        if not self._page_token:
            self._page_token = self.get(page_id, fields="access_token")["access_token"]
        return self._page_token

    def pages(self, path: str, token: str | None = None, **params):
        out, after = [], None
        while True:
            body = self.get(path, token=token, **params, **({"after": after} if after else {}))
            out += body.get("data", [])
            after = body.get("paging", {}).get("cursors", {}).get("after")
            if not after or "next" not in body.get("paging", {}):
                return out


def settings(ads: bool = True):
    load_env()
    s = need("META_ACCESS_TOKEN", "META_PAGE_ID", *(["META_AD_ACCOUNT_ID"] if ads else []))
    act = os.environ.get("META_AD_ACCOUNT_ID", "")
    s["ACT"] = (act if act.startswith("act_") else f"act_{act}") if act else ""
    s["SITE_URL"] = os.environ.get("SITE_URL", "").rstrip("/")
    return s, Graph(s["META_ACCESS_TOKEN"], os.environ.get("META_API_VERSION", "v25.0"))


def load_state() -> dict:
    return json.loads(STATE.read_text()) if STATE.exists() else {}


def save_state(state: dict) -> None:
    STATE.write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n")


# ---------- check ----------

def cmd_check(_a) -> None:
    s, g = settings(ads=False)
    me = g.get("me", fields="id,name")
    print(f"Token OK: {me.get('name')} ({me['id']})")
    perms = g.get("me/permissions").get("data", [])
    granted = sorted(p["permission"] for p in perms if p.get("status") == "granted")
    if granted:
        print("Permissions:", ", ".join(granted))
        wanted = {"ads_management", "ads_read", "pages_manage_ads", "pages_manage_posts", "pages_read_engagement", "leads_retrieval", "pages_show_list"}
        if wanted - set(granted):
            print("  missing (some commands will fail):", ", ".join(sorted(wanted - set(granted))))
    page = g.get(s["META_PAGE_ID"], fields="name,link,fan_count,followers_count,whatsapp_number,verification_status")
    print(f"Page: {page.get('name')} · {page.get('followers_count', page.get('fan_count'))} followers · {page.get('link')}")
    print(f"  WhatsApp on page: {page.get('whatsapp_number') or 'NOT CONNECTED (needed for WhatsApp ads)'}")
    try:
        g.page_token(s["META_PAGE_ID"])
        print("  Page access: OK (can post and read the page)")
    except SystemExit as e:
        print(f"  Page access: NO ({e}). Re-generate the token and select the DEKORI page in the pop-up.")
    if not s["ACT"]:
        print("Ad account: not set yet (META_AD_ACCOUNT_ID). Fine for now; needed before building ads.")
        return
    acc = g.get(s["ACT"], fields="name,currency,timezone_name,account_status,disable_reason,funding_source_details")
    status = {1: "active", 2: "disabled", 3: "unsettled", 7: "pending review", 9: "in grace period", 101: "closed"}.get(acc.get("account_status"), acc.get("account_status"))
    print(f"Ad account: {acc.get('name')} · {acc.get('currency')} · {acc.get('timezone_name')} · {status}")
    wanted_currency = json.loads(CONFIG.read_text(encoding="utf-8")).get("currency")
    if acc.get("currency") != wanted_currency:
        print(f"  WARNING: campaigns.json budgets are in {wanted_currency} but the account bills in {acc.get('currency')}: fix `currency`/budgets before build")
    if not acc.get("funding_source_details"):
        print("  no payment method on the ad account yet: add one in Billing before activating")
    pixel = os.environ.get("META_PIXEL_ID")
    if pixel:
        px = g.get(pixel, fields="name,last_fired_time")
        print(f"Pixel: {px.get('name')} · last fired {px.get('last_fired_time') or 'never'}")
    if not s["SITE_URL"]:
        print("SITE_URL is empty: the lead form needs the website's privacy page (SITE_URL/privatesia.html)")


# ---------- build ----------

def targeting(audience: dict, area: dict, g: Graph | None) -> dict:
    t: dict = {"age_min": audience["age_min"], "age_max": audience["age_max"],
               "targeting_automation": {"advantage_audience": 0}}
    if audience["area"] == "home":
        t["geo_locations"] = {
            "custom_locations": [{"latitude": area["latitude"], "longitude": area["longitude"],
                                  "radius": area["radius_km"], "distance_unit": "kilometer"}],
            "location_types": ["home", "recent"],
        }
    else:
        t["geo_locations"] = {"countries": audience["countries"], "location_types": ["home"]}
        if audience.get("language"):
            if g is None:
                t["locales"] = [f"<lookup '{audience['language']}'>"]
            else:
                found = g.get("search", type="adlocale", q=audience["language"]).get("data", [])
                if not found:
                    raise SystemExit(f"No Meta locale found for {audience['language']}")
                t["locales"] = [found[0]["key"]]
    return t


def lead_form_payload(spec: dict, site: str) -> dict:
    questions = [{"type": "FULL_NAME"}, {"type": "PHONE"}]
    for q in spec["questions"]:
        questions.append({
            "type": "CUSTOM", "key": q["key"], "label": q["label"],
            "options": [{"value": o, "key": f"{q['key']}_{i}"} for i, o in enumerate(q["options"])],
        })
    return {
        "name": spec["name"],
        "questions": questions,
        "privacy_policy": {"url": f"{site}/privatesia.html", "link_text": "Privatësia"},
        "follow_up_action_url": site,
        "is_optimized_for_quality": True,  # "Higher intent": a review screen before submit
        "context_card": {"title": spec["intro_headline"], "style": "PARAGRAPH_STYLE",
                         "content": ["Plotësoni 4 pyetje të shkurtra. Ju telefonojmë për të caktuar matjen falas."]},
        "thank_you_page": {"title": "Faleminderit!", "body": spec["thank_you"],
                           "button_type": "VIEW_WEBSITE", "button_text": "Shiko punët tona", "website_url": site},
    }


def creative_payload(ad: dict, camp: dict, page_id: str, image_hash: str, site: str, form_id: str | None, utm: str) -> dict:
    link_data = {"image_hash": image_hash, "message": ad["primary_text"], "name": ad["headline"],
                 "description": ad.get("description", "")}
    if camp["type"] == "whatsapp":
        link_data["link"] = "https://api.whatsapp.com/send"
        link_data["call_to_action"] = {"type": "WHATSAPP_MESSAGE", "value": {"app_destination": "WHATSAPP"}}
    else:
        link_data["link"] = f"{site}/?utm_source=facebook&utm_medium=paid&utm_campaign={utm}"
        link_data["call_to_action"] = {"type": "SIGN_UP", "value": {"lead_gen_form_id": form_id or "<form id>"}}
    return {"name": f"DEKORI {ad['key']} | {ad['name']}", "object_story_spec": {"page_id": page_id, "link_data": link_data}}


def cmd_build(a) -> None:
    config = json.loads(CONFIG.read_text(encoding="utf-8"))
    live = a.live
    if live:
        s, g = settings()
        acc_currency = g.get(s["ACT"], fields="currency").get("currency")
        if acc_currency != config.get("currency"):
            raise SystemExit(f"Ad account bills in {acc_currency}, campaigns.json says {config.get('currency')}: fix the budgets first")
    else:
        load_env()
        s = {"ACT": os.environ.get("META_AD_ACCOUNT_ID", "act_<ad account>"),
             "META_PAGE_ID": os.environ.get("META_PAGE_ID", "<page id>"),
             "SITE_URL": os.environ.get("SITE_URL", "https://<website>").rstrip("/")}
        g = None
    state = load_state()
    start = datetime.fromisoformat(config["start_date"]).replace(hour=8, tzinfo=KOSOVO_TZ)
    only = set(a.only.split(",")) if a.only else None

    def step(kind: str, key: str, path: str, payload: dict, files=None, token=None) -> str:
        sid = state.get(kind, {}).get(key)
        if sid:
            print(f"  = {kind} {key} exists ({sid})")
            return sid
        if not live:
            shown = {k: v for k, v in payload.items() if k not in ("message",)}
            print(f"  + {kind} {key}: POST {path}\n    {json.dumps(shown, ensure_ascii=False)[:600]}")
            return f"<{kind}:{key}>"
        body = g.post(path, files=files, token=token, **payload)
        new_id = body.get("id") or body.get("hash")
        state.setdefault(kind, {})[key] = new_id
        save_state(state)
        print(f"  + {kind} {key} created ({new_id})")
        return new_id

    for camp in config["campaigns"]:
        if only and camp["key"] not in only:
            continue
        if camp.get("enabled") is False and not a.include_disabled:
            print(f"\n{camp['name']}: disabled in campaigns.json, skipped (add --include-disabled)")
            continue
        print(f"\n{camp['name']}")
        form_id = None
        if camp["type"] == "lead_form":
            if live and not s["SITE_URL"]:
                raise SystemExit("Set SITE_URL in marketing/.env first: the lead form links to SITE_URL/privatesia.html")
            token = g.page_token(s["META_PAGE_ID"]) if live else None
            form_id = step("form", camp["key"], f"{s['META_PAGE_ID']}/leadgen_forms",
                           lead_form_payload(camp["lead_form"], s["SITE_URL"]), token=token)

        campaign_id = step("campaign", camp["key"], f"{s['ACT']}/campaigns", {
            "name": camp["name"], "objective": OBJECTIVE[camp["type"]], "status": "PAUSED",
            "special_ad_categories": [], "buying_type": "AUCTION", "is_adset_budget_sharing_enabled": False,
        })

        adset: dict = {
            "name": f"{camp['name']} | {camp['audience']['area']}",
            "campaign_id": campaign_id,
            "daily_budget": int(round(camp["daily_budget"] * 100)),  # minor units of the account currency
            "billing_event": "IMPRESSIONS",
            "bid_strategy": "LOWEST_COST_WITHOUT_CAP",
            "targeting": targeting(camp["audience"], config["home_area"], g),
            "start_time": (start + timedelta(days=camp.get("start_offset_days", 0))).isoformat(),
            "promoted_object": {"page_id": s["META_PAGE_ID"]},
            "status": "PAUSED",
        }
        if camp["type"] == "whatsapp":
            adset.update(optimization_goal="CONVERSATIONS", destination_type="WHATSAPP")
        else:
            adset.update(optimization_goal="LEAD_GENERATION", destination_type="ON_AD")
        adset_id = step("adset", camp["key"], f"{s['ACT']}/adsets", adset)

        for ad in camp["ads"]:
            img = CREATIVES / f"{ad['key']}_{ad['image'].get('format', 'feed')}.jpg"
            if not img.exists():
                raise SystemExit(f"{img} is missing: run build_creatives.py first")
            if live and not state.get("image", {}).get(ad["key"]):
                with img.open("rb") as fh:
                    body = g.post(f"{s['ACT']}/adimages", files={img.name: fh})
                state.setdefault("image", {})[ad["key"]] = next(iter(body["images"].values()))["hash"]
                save_state(state)
                print(f"  + image {ad['key']} uploaded")
            image_hash = state.get("image", {}).get(ad["key"], f"<hash of {img.name}>")
            creative_id = step("creative", ad["key"], f"{s['ACT']}/adcreatives",
                               creative_payload(ad, camp, s["META_PAGE_ID"], image_hash, s["SITE_URL"], form_id, camp["key"]))
            step("ad", ad["key"], f"{s['ACT']}/ads", {
                "name": f"{ad['key']} | {ad['name']}", "adset_id": adset_id,
                "creative": {"creative_id": creative_id}, "status": "PAUSED",
            })

    print("\nDry run only: nothing was sent. Add --live to create it (everything starts PAUSED)." if not live
          else "\nDone. Everything is PAUSED. Review it in Ads Manager, then run: meta.py activate --live")


# ---------- activate / pause ----------

def set_status(a, status: str) -> None:
    state = load_state()
    ids = [(k, key, i) for k in ("campaign", "adset", "ad") for key, i in state.get(k, {}).items()]
    if not ids:
        raise SystemExit("Nothing in state.json yet: run build --live first")
    if not a.live:
        for k, key, i in ids:
            print(f"  would set {k} {key} ({i}) -> {status}")
        print("Dry run. Add --live to apply.")
        return
    _, g = settings()
    for k, key, i in ids:
        g.post(i, status=status)
        print(f"  {k} {key} -> {status}")


# ---------- report ----------

def result_count(row: dict) -> float:
    acts = {x["action_type"]: float(x["value"]) for x in row.get("actions", [])}
    return max((acts.get(t, 0) for t in RESULT_ACTIONS), default=0)


def cmd_report(a) -> None:
    s, g = settings()
    since = (datetime.now(KOSOVO_TZ) - timedelta(days=a.days)).date().isoformat()
    until = datetime.now(KOSOVO_TZ).date().isoformat()
    rows = g.pages(f"{s['ACT']}/insights", level="ad", time_range={"since": since, "until": until},
                   fields="campaign_name,ad_name,spend,impressions,reach,clicks,ctr,cpm,actions")
    if not rows:
        print(f"No delivery between {since} and {until}.")
        return
    print(f"{'Ad':34} {'Spend €':>8} {'Reach':>7} {'CTR %':>6} {'Results':>8} {'€/result':>9}")
    total_spend = total_res = 0.0
    for r in sorted(rows, key=lambda r: -float(r.get("spend", 0))):
        spend, res = float(r.get("spend", 0)), result_count(r)
        total_spend += spend
        total_res += res
        cpr = f"{spend / res:.2f}" if res else "–"
        print(f"{r['ad_name'][:34]:34} {spend:8.2f} {int(r.get('reach', 0)):7} {float(r.get('ctr', 0)):6.2f} {res:8.0f} {cpr:>9}")
    print(f"{'Total':34} {total_spend:8.2f} {'':7} {'':6} {total_res:8.0f} {total_spend / total_res if total_res else 0:9.2f}")
    print("\nDay-14 rules (marketing plan): under 15 chats/leads -> new video hook + widen radius to 35 km;"
          "\nan ad with CTR under 0.8% after 4 days -> pause it; best €/result -> gets the €100 reserve.")


# ---------- leads ----------

LEAD_COLUMNS = ["date", "name", "phone", "source", "need", "quantity", "municipality", "when", "status", "value_eur", "next_step", "meta_lead_id"]


def cmd_leads(_a) -> None:
    s, g = settings()
    state = load_state()
    forms = state.get("form", {})
    if not forms:
        raise SystemExit("No lead forms in state.json (run build --live first)")
    token = g.page_token(s["META_PAGE_ID"])
    LEADS_CSV.parent.mkdir(parents=True, exist_ok=True)
    seen = set()
    if LEADS_CSV.exists():
        with LEADS_CSV.open(encoding="utf-8") as fh:
            seen = {row.get("meta_lead_id") for row in csv.DictReader(fh)}
    new = []
    for key, form_id in forms.items():
        for lead in g.pages(f"{form_id}/leads", token=token, fields="created_time,field_data,ad_name"):
            if lead["id"] in seen:
                continue
            f = {x["name"]: ", ".join(x.get("values", [])) for x in lead.get("field_data", [])}
            new.append({
                "date": lead["created_time"][:10], "name": f.get("full_name", ""), "phone": f.get("phone_number", ""),
                "source": f"FB form {lead.get('ad_name', key)}", "need": f.get("produkti", ""), "quantity": f.get("sasia", ""),
                "municipality": f.get("komuna", ""), "when": f.get("kur", ""), "status": "new", "value_eur": "",
                "next_step": "Telefono brenda 10 minutave", "meta_lead_id": lead["id"],
            })
    write_header = not LEADS_CSV.exists()
    with LEADS_CSV.open("a", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=LEAD_COLUMNS)
        if write_header:
            w.writeheader()
        w.writerows(new)
    print(f"{len(new)} new lead(s) added to {LEADS_CSV}")
    for n in new:
        print(f"  {n['date']}  {n['name']}  {n['phone']}  {n['need']} · {n['municipality']} · {n['when']}")


# ---------- schedule organic posts ----------

def cmd_schedule(a) -> None:
    rows = list(csv.DictReader(CALENDAR.open(encoding="utf-8")))
    todo = [r for r in rows if "facebook" in r["platform"].lower() and r["format"] == "photo" and r.get("status", "") != "scheduled"]
    if not todo:
        print("Nothing to schedule.")
        return
    g = token = page = None
    if a.live:
        s, g = settings()
        page = s["META_PAGE_ID"]
        token = g.page_token(page)
    now = datetime.now(KOSOVO_TZ)
    for r in todo:
        when = datetime.fromisoformat(f"{r['date']}T{r['time']}").replace(tzinfo=KOSOVO_TZ)
        asset = ROOT / r["asset"]
        if when < now + timedelta(minutes=15):
            print(f"  skip {r['date']} {r['time']}: too soon or past (post it by hand)")
            continue
        if not asset.exists():
            print(f"  skip {r['date']}: {asset} missing")
            continue
        if not a.live:
            print(f"  would schedule {r['date']} {r['time']}  {asset.name}  “{r['caption'][:60]}…”")
            continue
        with asset.open("rb") as fh:
            body = g.call("POST", f"{page}/photos", token=token, files={"source": fh}, caption=r["caption"],
                          published="false", scheduled_publish_time=int(when.timestamp()))
        r["status"] = "scheduled"
        print(f"  scheduled {r['date']} {r['time']}  ({body.get('id')})")
        time.sleep(1)
    if a.live:
        with CALENDAR.open("w", newline="", encoding="utf-8") as fh:
            w = csv.DictWriter(fh, fieldnames=rows[0].keys())
            w.writeheader()
            w.writerows(rows)
    else:
        print("Dry run. Add --live to schedule them on the Page.")


def main(argv=None) -> int:
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("check")
    b = sub.add_parser("build")
    b.add_argument("--live", action="store_true")
    b.add_argument("--only", help="comma list of campaign keys")
    b.add_argument("--include-disabled", action="store_true", help="also build campaigns with enabled=false")
    for name in ("activate", "pause"):
        sub.add_parser(name).add_argument("--live", action="store_true")
    r = sub.add_parser("report")
    r.add_argument("--days", type=int, default=7)
    sub.add_parser("leads")
    sub.add_parser("schedule").add_argument("--live", action="store_true")
    a = p.parse_args(argv)
    {
        "check": cmd_check, "build": cmd_build, "report": cmd_report, "leads": cmd_leads, "schedule": cmd_schedule,
        "activate": lambda x: set_status(x, "ACTIVE"), "pause": lambda x: set_status(x, "PAUSED"),
    }[a.cmd](a)
    return 0


if __name__ == "__main__":
    sys.exit(main())
