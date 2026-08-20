#!/usr/bin/env python3
"""Download brand logos from Clearbit, Mesha, and Wikimedia search."""
import json
import os
import re
import time
import urllib.parse
import urllib.request

OUT = "/Users/ritikagarwal/Downloads/a3zh-website/public/images/brands"
UA = "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36"
MESHA = "https://meshaexports.com/logos"

# slug -> attempts: ("clearbit", domain) | ("mesha", file) | ("commons_search", query)
BRANDS = {
    "mdh": [("mesha", "mdh.png"), ("clearbit", "mdhspices.com")],
    "parle": [("mesha", "parle.png"), ("clearbit", "parleproducts.com")],
    "aashirvaad": [("mesha", "aashirvaad.webp"), ("clearbit", "aashirvaad.com")],
    "maggi": [("mesha", "maggi.png"), ("clearbit", "maggi.in")],
    "catch": [("mesha", "catch.png"), ("clearbit", "catchfoods.com")],
    "himalaya": [("mesha", "himalaya.png"), ("clearbit", "himalayawellness.com")],
    "tata-sampann": [("mesha", "tata-sampann.png"), ("clearbit", "tatasampann.com")],
    "godrej": [("mesha", "godrej.png"), ("clearbit", "godrej.com")],
    "tata-consumer": [("clearbit", "tataconsumer.com"), ("clearbit", "tata.com")],
    "nestle": [("commons", "Nestle textlogo blue.svg"), ("clearbit", "nestle.in"), ("clearbit", "nestle.com")],
    "cadbury": [("clearbit", "cadbury.co.in"), ("clearbit", "cadbury.com")],
    "itc": [("clearbit", "itcportal.com")],
    "hul": [("commons", "Unilever logo.png"), ("clearbit", "hul.co.in"), ("clearbit", "unilever.com")],
    "lays": [("clearbit", "lays.com"), ("clearbit", "pepsico.com")],
    "tetley": [("clearbit", "tetley.com"), ("clearbit", "tataconsumer.com")],
    "everest": [("official", "https://www.everestspices.com/wp-content/uploads/2022/01/everest-logo.svg"), ("commons", "Logo of Everest spices.png"), ("clearbit", "everestspices.com")],
    "fortune": [("clearbit", "fortunefoods.com"), ("clearbit", "adaniwilmar.com")],
    "organic-india": [("clearbit", "organicindia.com")],
    "johnson-and-johnson": [("commons", "Johnson and Johnson Logo.svg"), ("clearbit", "jnj.com")],
    "cargill": [("commons", "Cargill logo.svg"), ("clearbit", "cargill.com")],
    "daawat": [("official", "https://dlzdf4953lgwd.cloudfront.net/assets/img/logo.png"), ("clearbit", "daawatbasmati.com")],
    "kohinoor": [("clearbit", "kohinoorfoods.in"), ("clearbit", "ltfoods.com")],
    "india-gate": [("official", "https://www.indiagatefoods.com/wp-content/themes/india-gate/static/images/indiagate_logo_header.png"), ("clearbit", "indiagatefoods.com"), ("clearbit", "krbl.co.in")],
    "pillsbury": [("official", "https://www.pillsbury.in/wp-content/themes/avalanche/dist/images/logo-pillsbury.svg"), ("clearbit", "pillsbury.com")],
    "wagh-bakri": [("official", "https://www.waghbakritea.com/cms/api/media/file/wagh-bakri-r.png"), ("official", "https://www.waghbakritea.com/images/new-logo.svg"), ("clearbit", "waghbakri.com")],
    "chings": [("official", "http://www.chingssecret.com/public/uploads/settings/1576146949_sl_logo.png"), ("clearbit", "chingssecret.com")],
    "bingo": [("clearbit", "bingosnacks.com"), ("clearbit", "itcportal.com")],
    "yippee": [("clearbit", "itcportal.com")],
    "rajdhani": [("official", "https://cdn.shopify.com/s/files/1/0717/6477/0861/files/rajdhanni_logo.png"), ("clearbit", "rajdhanifoods.com")],
    "tops": [("official", "https://www.tops.in/cdn/shop/files/logo_cd92da23-e275-4c62-98f3-ac8d185224a1.svg"), ("clearbit", "topsindia.com")],
    "keya": [("clearbit", "keyafoods.com")],
    "crax": [("clearbit", "craxsnacks.com")],
    "jolochips": [("official", "https://www.jolochips.com/cdn/shop/files/JOLOCHIP_LOGO_a6131b2c-9d70-4737-988c-29d326ab9468.svg?v=1785418460&width=800"), ("clearbit", "jolochips.com")],
    "cothas": [("clearbit", "cothascoffee.com")],
}


def fetch(url: str) -> bytes | None:
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=20) as r:
            data = r.read()
            if len(data) > 400:
                return data
    except Exception:
        pass
    return None


def commons_file(title: str) -> str | None:
    enc = urllib.parse.quote(title.replace(" ", "_"))
    api = f"https://commons.wikimedia.org/w/api.php?action=query&titles=File:{enc}&prop=imageinfo&iiprop=url&format=json"
    try:
        req = urllib.request.Request(api, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=15) as r:
            data = json.load(r)
        page = next(iter(data["query"]["pages"].values()))
        if "missing" in page:
            return None
        return page.get("imageinfo", [{}])[0].get("url")
    except Exception:
        return None


def commons_search(query: str) -> str | None:
    q = urllib.parse.quote(query)
    api = f"https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch={q}&srnamespace=6&format=json&srlimit=5"
    try:
        req = urllib.request.Request(api, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=15) as r:
            data = json.load(r)
        for hit in data.get("query", {}).get("search", []):
            title = hit.get("title", "").replace("File:", "")
            if not re.search(r"logo|brand|wordmark", title, re.I):
                continue
            enc = urllib.parse.quote(title.replace(" ", "_"))
            api2 = f"https://commons.wikimedia.org/w/api.php?action=query&titles=File:{enc}&prop=imageinfo&iiprop=url&format=json"
            req2 = urllib.request.Request(api2, headers={"User-Agent": UA})
            with urllib.request.urlopen(req2, timeout=15) as r2:
                d2 = json.load(r2)
            page = next(iter(d2["query"]["pages"].values()))
            if "missing" in page:
                continue
            url = page.get("imageinfo", [{}])[0].get("url")
            if url:
                return url
    except Exception:
        pass
    return None


def ext_from(data: bytes, url: str) -> str:
    if data[:4] == b"\x89PNG":
        return "png"
    if data[:3] == b"GIF":
        return "gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    if b"<svg" in data[:200].lower():
        return "svg"
    path = urllib.parse.urlparse(url).path.lower()
    for e in (".webp", ".png", ".jpg", ".jpeg", ".svg"):
        if path.endswith(e):
            return e.lstrip(".")
    return "png"


os.makedirs(OUT, exist_ok=True)
paths: dict[str, str] = {}

for slug, attempts in BRANDS.items():
    print(f"\n{slug}:")
    ok = False
    for kind, val in attempts:
        time.sleep(0.3)
        if kind == "mesha":
            url = f"{MESHA}/{val}"
        elif kind == "clearbit":
            url = f"https://logo.clearbit.com/{val}"
        elif kind == "commons":
            url = commons_file(val)
            if not url:
                print(f"  commons file miss: {val}")
                continue
        elif kind == "official":
            url = val
        else:
            url = commons_search(val)
            if not url:
                print(f"  commons search miss: {val}")
                continue
        data = fetch(url)
        if not data:
            print(f"  fail {kind}: {val}")
            continue
        ext = ext_from(data, url)
        dest = os.path.join(OUT, f"{slug}.{ext}")
        with open(dest, "wb") as f:
            f.write(data)
        paths[slug] = f"/images/brands/{slug}.{ext}"
        print(f"  OK {slug}.{ext} via {kind}")
        ok = True
        break
    if not ok:
        print(f"  STILL MISSING")

print("\n=== FINAL ===")
for s, p in sorted(paths.items()):
    print(f"{s}: {p}")
print(f"\n{len(paths)}/{len(BRANDS)} logos")
