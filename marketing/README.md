# DEKORI marketing toolkit

Everything needed to run the Facebook and TikTok plan from this repository: photo fixing, ad images, videos, campaign setup, lead collection and post scheduling. The plan itself lives in the Claude doc "DEKORI — Facebook & TikTok Marketing Plan".

Needs Python 3 with Pillow and requests (both already installed here) and ffmpeg for videos.

## Folders

| Folder | What is in it |
| --- | --- |
| `photos/in/` | Original job photos. Drop new phone photos here. |
| `photos/out/` | Fixed photos in every size (generated, not committed). |
| `creatives/` | Finished ad images, one per ad in `ads/campaigns.json` (`A1_feed.jpg` …). |
| `videos/` | Ready TikTok/Reels videos. |
| `print/` | Flyer for the free winter check: A5 PDF and two-per-A4 PDF, with a WhatsApp QR code. |
| `ads/campaigns.json` | Campaigns, budgets, targeting, Albanian ad copy and which photo each ad uses. |
| `ads/state.json` | IDs Meta gave the created campaigns (written by `meta.py`). |
| `content/calendar.csv` | Two weeks of posts with captions; photo posts can be scheduled automatically. |
| `leads/` | Lead sheet. `leads.csv` holds customer data and is never committed. |
| `scripts/` | The tools below. |

## 1. Fix new photos

```bash
# all photos in a folder: colour fix + 1:1, 4:5, 9:16 and 1.91:1, clean and branded
python3 marketing/scripts/fix_photos.py marketing/photos/in --headline "Dritare të reja para dimrit" --badge "Matje falas"

# before / after
python3 marketing/scripts/fix_photos.py --pair old.jpg new.jpg --headline "Para dhe pas" --name shtepia-lipjan

# fill the frame instead of using the blurred background
python3 marketing/scripts/fix_photos.py photo.jpg --max-crop 1
```

The script fixes rotation, white balance, contrast, dull overcast exposure, clarity, colour and sharpness. Photos too wide for a format are placed whole on a blurred copy of themselves instead of being cut. Use `_clean` files on TikTok (add text in the app) and `_brand` files on Facebook.

Before using a photo: ask the owner, and crop out or avoid faces and house numbers. `shutters-2019.jpg` shows a person in the window.

## 2. Ad images and videos

```bash
python3 marketing/scripts/build_creatives.py          # every image in ads/campaigns.json -> creatives/
python3 marketing/scripts/make_video.py marketing/creatives/B1_story.jpg marketing/creatives/B2_story.jpg -o marketing/videos/new.mp4
```

Flyer: `python3 marketing/scripts/make_flyer.py` (writes `print/flyer-a5.pdf` and `print/flyer-a4-2up.pdf`; print the A4 version and cut it in half). Its QR code opens WhatsApp with "(fletushkë)" in the message, so flyer leads are easy to spot.

To change an ad, edit `ads/campaigns.json` (copy, photo, on-image headline, badge) and run `build_creatives.py` again.

## 3. Facebook and Instagram (Meta)

One-time setup:

1. Make sure the Facebook Page is a Page (not a personal profile) and connect WhatsApp Business 049 257 164 to it (Page settings > Linked accounts).
2. In [Meta Business Suite](https://business.facebook.com) create a Business, an ad account (currency EUR, time zone Europe/Belgrade), add a payment method, and create a pixel.
3. Business Settings > Users > System users: add one, give it the Page and the ad account, generate a token with the permissions listed in `.env.example`.
4. `cp marketing/.env.example marketing/.env` and fill it in. Put the pixel ID in `.env.local` in the project root as `VITE_META_PIXEL_ID=...` and rebuild the site.
5. Publish the website and set `SITE_URL`. The lead form needs `SITE_URL/privatesia.html`.

Then:

```bash
python3 marketing/scripts/meta.py check                 # everything connected?
python3 marketing/scripts/meta.py build                 # dry run: shows every call, sends nothing
python3 marketing/scripts/meta.py build --live          # creates it all PAUSED
#   -> open Ads Manager, look at every ad preview; set the WhatsApp greeting text
#      (ad > Message template) to the line in campaigns.json
python3 marketing/scripts/meta.py activate --live       # starts spending
python3 marketing/scripts/meta.py report --days 7       # spend and results per ad
python3 marketing/scripts/meta.py leads                 # new form leads -> leads/leads.csv
python3 marketing/scripts/meta.py schedule --live       # schedule the calendar's photo posts on the Page
python3 marketing/scripts/meta.py pause --live          # stop everything
```

`build` is safe to run again: it only creates what `state.json` does not have yet. Nothing is ever created active. Campaigns with `"enabled": false` (the window form and diaspora campaigns, for later) are skipped unless you add `--include-disabled`. Budgets are in the `currency` set in `campaigns.json` (USD, $5/day); `build --live` refuses to run if the ad account bills in another currency.

## 4. TikTok

One-time setup:

1. Create the TikTok account @dekori.ks and switch it to a Business account.
2. At [developers.tiktok.com](https://developers.tiktok.com) create an app, add **Login Kit** and **Content Posting API**, and register the redirect URI (the website address works).
3. Fill in `TIKTOK_CLIENT_KEY`, `TIKTOK_CLIENT_SECRET`, `TIKTOK_REDIRECT_URI` in `marketing/.env`.

```bash
python3 marketing/scripts/tiktok.py login               # open the link, approve, copy ?code=
python3 marketing/scripts/tiktok.py token <code>
python3 marketing/scripts/tiktok.py me
python3 marketing/scripts/tiktok.py draft marketing/videos/projektet-dekori.mp4   # lands in the app inbox
```

Drafts are the normal way of working: add a trending sound and the caption from `content/calendar.csv` in the app, then post. Until TikTok audits the app, direct `post` uploads can only be private.

## 5. Website tracking

The website form now opens WhatsApp with the customer's request already written (it used to show "sent" and lose the lead). With `VITE_META_PIXEL_ID` and `VITE_TIKTOK_PIXEL_ID` set in `.env.local`, the site reports `Lead` (form) and `Contact` (WhatsApp, phone, email taps) to Meta and TikTok. Ad links carry `utm_campaign`, and the WhatsApp message includes it as "Burimi", so you can see which ad brought each customer.
