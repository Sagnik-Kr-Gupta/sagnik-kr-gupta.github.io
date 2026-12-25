"""Write _data/songs.json from a YouTube playlist without putting the playlist on the site.

The playlist id comes from the YT_PLAYLIST_ID secret. Only video ids and titles are written,
so the vinyl player can play the songs but the page never links to the playlist itself.
YouTube's public playlist feed lists roughly the newest 15 videos; the file keeps up to
200 songs it has seen before, so the record box grows over time.
"""
import json, os, sys, urllib.request
import xml.etree.ElementTree as ET

OUT = os.path.join(os.path.dirname(__file__), "..", "_data", "songs.json")
pid = os.environ.get("YT_PLAYLIST_ID", "").strip()
if not pid:
    print("YT_PLAYLIST_ID not set; leaving songs.json alone.")
    sys.exit(0)

url = "https://www.youtube.com/feeds/videos.xml?playlist_id=" + pid
req = urllib.request.Request(url, headers={"User-Agent": "personal-site-film-shelf/1.0"})
try:
    xml = urllib.request.urlopen(req, timeout=30).read()
except Exception as e:  # private playlists and typos land here
    print("Could not read the playlist feed:", e)
    sys.exit(0)

ns = {"a": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
fresh = []
for e in ET.fromstring(xml).findall("a:entry", ns):
    vid = e.findtext("yt:videoId", "", ns).strip()
    title = e.findtext("a:title", "", ns).strip()
    if vid:
        fresh.append({"id": vid, "title": title})

old = []
if os.path.exists(OUT):
    try:
        old = json.load(open(OUT, encoding="utf-8"))
    except Exception:
        old = []
seen, songs = set(), []
for s in fresh + old:
    if s["id"] not in seen:
        seen.add(s["id"]); songs.append(s)
songs = songs[:200]
json.dump(songs, open(OUT, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print(f"{len(fresh)} songs in the feed, {len(songs)} in songs.json")
