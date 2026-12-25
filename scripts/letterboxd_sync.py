"""Keep the Fun page's video store in sync with my Letterboxd.

Sources, merged into a growing history (_data/letterboxd_history.json):
  1. The public RSS feed: my latest ~10 diary entries, read every day.
  2. Optional: a Letterboxd data export unzipped into _data/letterboxd-export/
     (watched.csv, diary.csv, ratings.csv, likes/films.csv). It backfills my
     whole watch history, every rating and every like.
  3. _data/favourites.yml: my top 4, kept by hand (profile pages block bots).

Posters: an alternative TMDB poster (textless first) when the repo secret
TMDB_TOKEN is set, else the feed's Letterboxd poster, else the film's
Wikipedia poster (no key needed). Directors come from TMDB or Wikidata.
Everything looked up is cached in the history, so each film is fetched once.

Writes _data/letterboxd.json for the page. Standard library only.
"""
import csv
import json
import os
import re
import sys
import time
import unicodedata
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET
import zlib
from datetime import date
from email.utils import parsedate_to_datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "_data"
OUT = DATA / "letterboxd.json"
HIST = DATA / "letterboxd_history.json"
FAVC = DATA / "letterboxd_favcache.json"
FAVS = DATA / "favourites.yml"
EXPORT = DATA / "letterboxd-export"
SHOW = 10           # cases on the shelf: my last 10 watches
NS = {"lb": "https://letterboxd.com", "tmdb": "https://themoviedb.org"}
UA = {"User-Agent": "Mozilla/5.0 (compatible; site-sync)"}
TMDB = os.environ.get("TMDB_TOKEN", "").strip()
SPINES = ["#b8322b", "#1f4e79", "#2e7d32", "#d4870f", "#5b2c6f", "#0f6b66",
          "#283747", "#a0522d", "#7a1f3d", "#3d5a80", "#9c6644", "#386641"]


def get(url, headers=None):
    req = urllib.request.Request(url, headers={**UA, **(headers or {})})
    with urllib.request.urlopen(req, timeout=30) as r:
        return r.read().decode("utf-8")


def wget(url):
    """Polite Wikimedia GET: identify, pace, back off on 429."""
    for wait in (1.5, 6, 20):
        time.sleep(wait)
        try:
            return get(url, {"User-Agent": "personal-site-film-shelf/1.0 (static site sync; python-urllib)"})
        except urllib.error.HTTPError as ex:
            if ex.code != 429:
                raise
    raise RuntimeError("Wikimedia kept rate-limiting")


def username():
    m = re.search(r'^letterboxd_username\s*:\s*"?([A-Za-z0-9_]+)"?', (ROOT / "_config.yml").read_text(encoding="utf-8"), re.M)
    return m.group(1) if m else None


def key(title, year):
    return f"{title.strip().lower()}|{str(year).strip()}"


def stars(r):
    if r in (None, ""):
        return ""
    r = float(r)
    return "★" * int(r) + ("½" if (r - int(r)) >= 0.5 else "")


def label(iso):
    if not iso:
        return ""
    d = date.fromisoformat(iso[:10])
    return f"{d.day} {d.strftime('%b %Y')}"


def spine(title):
    return SPINES[zlib.crc32(title.lower().encode()) % len(SPINES)]


# ---------- sources ----------
def from_feed(xml_text):
    out = []
    for it in ET.fromstring(xml_text).iter("item"):
        title = it.findtext("lb:filmTitle", namespaces=NS)
        if not title:
            continue
        rating = it.findtext("lb:memberRating", namespaces=NS)
        pub = it.findtext("pubDate") or ""
        watched = it.findtext("lb:watchedDate", namespaces=NS) or ""
        poster = re.search(r'<img src="([^"]+)"', it.findtext("description") or "")
        out.append({
            "title": title,
            "year": it.findtext("lb:filmYear", namespaces=NS) or "",
            "tmdb": it.findtext("tmdb:movieId", namespaces=NS) or "",
            "rating": float(rating) if rating else None,
            "liked": (it.findtext("lb:memberLike", namespaces=NS) or "") == "Yes",
            "rewatch": (it.findtext("lb:rewatch", namespaces=NS) or "") == "Yes",
            "watched": watched,
            "added": parsedate_to_datetime(pub).isoformat() if pub else watched,
            "poster": poster.group(1) if poster else "",
            "link": it.findtext("link") or "",
        })
    return out


def read_csv(name):
    p = EXPORT / name
    if not p.exists():
        return []
    with p.open(encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def merge(hist, e):
    """Fold entry e into the history dict, newest information winning."""
    k = key(e["title"], e["year"])
    cur = hist.get(k, {"title": e["title"], "year": str(e["year"])})
    for f, v in e.items():
        if v in (None, "", False) and f in cur:
            continue
        if f == "added" and cur.get("added") and v < cur["added"]:
            continue
        cur[f] = v
    hist[k] = cur


def from_export(hist):
    rows = 0
    for r in read_csv("watched.csv"):
        uri = r.get("Letterboxd URI", "")
        merge(hist, {"title": r["Name"], "year": r["Year"], "added": r["Date"], "link": uri, "lid": uri.rstrip("/").rsplit("/", 1)[-1] if uri else ""})
        rows += 1
    for r in read_csv("diary.csv"):
        merge(hist, {"title": r["Name"], "year": r["Year"], "added": r["Date"], "watched": r.get("Watched Date", ""),
                     "rewatch": r.get("Rewatch", "") == "Yes"})
    for r in read_csv("ratings.csv"):
        k = key(r["Name"], r["Year"])
        if k not in hist:
            uri = r.get("Letterboxd URI", "")
            merge(hist, {"title": r["Name"], "year": r["Year"], "link": uri, "lid": uri.rstrip("/").rsplit("/", 1)[-1] if uri else ""})
    ratings = {key(r["Name"], r["Year"]): float(r["Rating"]) for r in read_csv("ratings.csv") if r.get("Rating")}
    likes = {key(r["Name"], r["Year"]) for r in read_csv("likes/films.csv")}
    for k, e in hist.items():
        if k in ratings:
            e["rating"] = ratings[k]
        if k in likes:
            e["liked"] = True
    return rows, ratings, likes


def parse_favourites():
    if not FAVS.exists():
        return []
    favs, cur = [], None
    for line in FAVS.read_text(encoding="utf-8").splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        m = re.match(r'^\s*(-\s+)?(\w+)\s*:\s*(.*?)\s*$', line)
        if not m:
            continue
        if m.group(1):
            cur = {}
            favs.append(cur)
        if cur is not None:
            cur[m.group(2)] = m.group(3).strip('"').strip("'")
    return [f for f in favs if f.get("title")][:4]


# ---------- posters ----------
def tmdb(path, **params):
    q = urllib.parse.urlencode(params)
    return json.loads(get(f"https://api.themoviedb.org/3{path}?{q}", {"Authorization": f"Bearer {TMDB}", "accept": "application/json"}))


def tmdb_poster(e):
    """Alternative TMDB poster for entry e (textless first, never the main one)."""
    try:
        tid = e.get("tmdb")
        if not tid:
            res = tmdb("/search/movie", query=e["title"], year=e.get("year", "")).get("results", [])
            if not res:
                res = tmdb("/search/movie", query=e["title"]).get("results", [])
            if not res:
                return ""
            tid = str(res[0]["id"])
            e["tmdb"] = tid
        main = tmdb(f"/movie/{tid}").get("poster_path")
        posters = tmdb(f"/movie/{tid}/images", include_image_language="null,en").get("posters", [])
        alts = [p for p in posters if p.get("file_path") != main]
        alts.sort(key=lambda p: (p.get("iso_639_1") is not None, -p.get("vote_average", 0), -p.get("vote_count", 0)))
        pick = alts[0]["file_path"] if alts else main
        return "https://image.tmdb.org/t/p/w500" + pick if pick else ""
    except Exception as ex:
        print(f"TMDB lookup failed for {e['title']}: {ex}")
        return ""


def cover(e):
    if TMDB and not e.get("cover_tmdb"):
        alt = tmdb_poster(e)
        if alt:
            e["cover_tmdb"] = alt
    hd = lb_poster(e)
    if not (e.get("cover_tmdb") or hd) or not e.get("director"):
        tmdb_director(e)
        wiki(e)
        if not hd and e.get("lb_slug"):
            hd = lb_poster(e)
    return e.get("cover_tmdb") or hd or e.get("poster", "") or e.get("wiki_poster", "")


WIKI = "https://en.wikipedia.org/w/api.php?"
WD = "https://www.wikidata.org/w/api.php?"


def wiki(e):
    """Wikipedia poster + Wikidata director for e, cached; no key needed."""
    if e.get("wiki_done"):
        return
    e["wiki_done"] = True
    try:
        q = {"action": "query", "format": "json", "generator": "search", "gsrlimit": 3,
             "gsrsearch": f'{e["title"]} {e.get("year", "")} film', "prop": "pageimages|pageprops",
             "piprop": "thumbnail", "pithumbsize": 500, "pilicense": "any", "ppprop": "wikibase_item"}
        pages = sorted(json.loads(wget(WIKI + urllib.parse.urlencode(q))).get("query", {}).get("pages", {}).values(),
                       key=lambda p: p.get("index", 9))
        for pg in pages:
            qid = pg.get("pageprops", {}).get("wikibase_item")
            if not qid:
                continue
            ent = json.loads(wget(WD + urllib.parse.urlencode({"action": "wbgetentities", "ids": qid, "props": "claims", "format": "json"})))
            claims = ent["entities"][qid].get("claims", {})
            kinds = {c["mainsnak"].get("datavalue", {}).get("value", {}).get("id") for c in claims.get("P31", [])}
            years = {c["mainsnak"].get("datavalue", {}).get("value", {}).get("time", "")[1:5] for c in claims.get("P577", [])}
            if not kinds & {"Q11424", "Q24862", "Q506240", "Q93204", "Q202866", "Q17517379"}:
                continue
            y = str(e.get("year", ""))
            if y and years and not any(abs(int(t) - int(y)) <= 1 for t in years if t.isdigit()):
                continue
            lbs = [c["mainsnak"].get("datavalue", {}).get("value") for c in claims.get("P6127", [])]
            want = re.search(r"/film/([^/]+)/?$", e.get("link", ""))
            if want and lbs and want.group(1) not in lbs:
                continue
            if lbs and lbs[0]:
                e["lb_slug"] = lbs[0]
            if pg.get("thumbnail"):
                e["wiki_poster"] = pg["thumbnail"]["source"].split("?")[0]
            ids = [c["mainsnak"].get("datavalue", {}).get("value", {}).get("id") for c in claims.get("P57", [])][:2]
            ids = [i for i in ids if i]
            if ids and not e.get("director"):
                lab = json.loads(wget(WD + urllib.parse.urlencode({"action": "wbgetentities", "ids": "|".join(ids), "props": "labels", "languages": "en", "format": "json"})))
                e["director"] = " & ".join(lab["entities"][i]["labels"]["en"]["value"] for i in ids if "en" in lab["entities"][i].get("labels", {}))
            return
    except Exception as ex:
        e.pop("wiki_done", None)
        print(f"Wikipedia lookup failed for {e['title']}: {ex}")


B62 = "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
HD = "0-1000-0-1500"


def slugify(t):
    t = unicodedata.normalize("NFKD", t).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"['’]", "", t)).strip("-")


def film_id(lid):
    """A boxd.it film code is the film's numeric id x10 in base 62."""
    try:
        n = 0
        for ch in lid:
            n = n * 62 + B62.index(ch)
        return n // 10 if n and n % 10 == 0 else None
    except ValueError:
        return None


def exists(url):
    try:
        req = urllib.request.Request(url, method="HEAD", headers=UA)
        with urllib.request.urlopen(req, timeout=20) as r:
            return r.status == 200
    except Exception:
        return False


def lb_poster(e):
    """Sharp 1000x1500 Letterboxd poster for e: the feed's own poster at a larger size,
    or one built from the export's boxd.it code (cached)."""
    if e.get("poster_hd"):
        return e["poster_hd"]
    feed = e.get("poster", "")
    if feed and "-0-600-0-900-" in feed:
        e["poster_hd"] = feed.replace("-0-600-0-900-", f"-{HD}-")
        return e["poster_hd"]
    fid = film_id(e.get("lid", ""))
    if not fid:
        return ""
    slugs = [x for x in [e.get("lb_slug"), slugify(e["title"]), f'{slugify(e["title"])}-{e.get("year", "")}'] if x]
    tried = set(e.get("lb_tried", []))
    for sl in dict.fromkeys(slugs):
        if sl in tried:
            continue
        url = f"https://a.ltrbxd.com/resized/film-poster/{'/'.join(str(fid))}/{fid}-{sl}-{HD}-crop.jpg"
        if exists(url):
            e["poster_hd"] = url
            return url
        tried.add(sl)
    e["lb_tried"] = sorted(tried)
    return ""


def tmdb_director(e):
    if not (TMDB and e.get("tmdb")) or e.get("director"):
        return
    try:
        crew = tmdb(f"/movie/{e['tmdb']}/credits").get("crew", [])
        e["director"] = " & ".join([c["name"] for c in crew if c.get("job") == "Director"][:2])
    except Exception as ex:
        print(f"TMDB credits failed for {e['title']}: {ex}")


def card(e, user):
    r = e.get("rating")
    return {
        "title": e["title"], "year": e.get("year", ""),
        "rating": r, "stars": stars(r),
        "liked": bool(e.get("liked")), "rewatch": bool(e.get("rewatch")),
        "watched_label": label(e.get("watched") or e.get("added", "")),
        "added": e.get("added", ""),
        "spine": spine(e["title"]),
        "cover": cover(e),
        "director": e.get("director", ""),
        "link": e.get("link") or f"https://letterboxd.com/{user}/",
    }


def main():
    user = username()
    if not user:
        print("letterboxd_username is not set in _config.yml; nothing to do.")
        return 0
    hist = {}
    if HIST.exists():
        hist = {key(e["title"], e["year"]): e for e in json.loads(HIST.read_text(encoding="utf-8"))}
    rows, ratings, likes = from_export(hist)
    for e in from_feed(get(f"https://letterboxd.com/{user}/rss/")):
        merge(hist, e)

    ordered = sorted(hist.values(), key=lambda e: e.get("added", ""), reverse=True)
    wall = [card(e, user) for e in ordered[:SHOW]]

    favourites, favcache = [], {}
    if FAVC.exists():
        favcache = {key(x["title"], x["year"]): x for x in json.loads(FAVC.read_text(encoding="utf-8"))}
    for fav in parse_favourites():
        k = key(fav["title"], fav.get("year", ""))
        e = hist.get(k) or favcache.get(k) or {"title": fav["title"], "year": fav.get("year", "")}
        favcache[k] = e
        if e.get("rating") is None and fav.get("rating"):
            e["rating"] = float(fav["rating"])
        c = card(e, user)
        c["liked"] = True
        c["note"] = fav.get("note", "")
        c["link"] = fav.get("link") or e.get("link") or c["link"]
        if fav.get("poster"):
            c["cover"] = fav["poster"]
        c["trailer"] = fav.get("trailer", "")
        if not e.get("added"):
            c["watched_label"] = ""
        favourites.append(c)

    HIST.write_text(json.dumps(sorted(hist.values(), key=lambda e: e.get("added", ""), reverse=True), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    FAVC.write_text(json.dumps(list(favcache.values()), ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    data = {"username": user, "tmdb": bool(TMDB), "count": len(hist), "favourites": favourites, "films": wall}
    OUT.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    print(f"{user}: {len(hist)} films in history ({rows} from export), {len(wall)} on the wall, "
          f"{len(favourites)} favourites, TMDB posters {'on' if TMDB else 'off'}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
