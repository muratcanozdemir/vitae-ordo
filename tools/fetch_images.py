"""Download one freely licensed photo per animal from Wikimedia and record its credit.
Run from the project root: python3 -I tools/fetch_images.py
Writes images/<id>.jpg and credits.js. Existing images are kept."""
import html, json, pathlib, re, subprocess, time, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
UA = {"User-Agent": "creature-generator-prototype/0.1"}

def get(url):
    for wait in (0, 5, 20, 60):
        time.sleep(wait)
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=60) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            if e.code != 429:
                raise
    raise RuntimeError("rate limited: " + url)

def api(host, **params):
    params.update(action="query", format="json", formatversion="2")
    return json.loads(get(f"https://{host}/w/api.php?" + urllib.parse.urlencode(params)))["query"]

def clean(s):
    return " ".join(html.unescape(re.sub(r"<[^>]+>", " ", s or "")).split())

animals = json.loads(subprocess.check_output(
    ["node", "-e", "console.log(JSON.stringify(require('./data.js').ANIMALS))"], cwd=ROOT))
credits_path = ROOT / "credits.js"
credits = json.loads(credits_path.read_text().split("=", 1)[1].rstrip().rstrip(";")) if credits_path.exists() else {}
(ROOT / "images").mkdir(exist_ok=True)

# Where the general article leads with a collage or drawing, use one species' article.
PHOTO_FROM = {"anglerfish": "Lophius piscatorius", "cucumber": "Giant California sea cucumber",
              "flatworm": "Pseudobiceros hancockanus", "hummingbird": "Ruby-throated hummingbird",
              "anemone": "Actinia equina", "bristleworm": "Hermodice carunculata",
              "hydra": "Hydra viridissima", "slug": "Arion rufus", "starfish": "Asterias rubens",
              "clam": "Hard clam", "caterpillar": "Caterpillar",
              "centipede": "Scolopendra cingulata", "flyingfish": "Cheilopogon", "butterfly": "Aglais io",
              "gecko": "Tokay gecko", "giraffe": "Reticulated giraffe", "kangaroo": "Eastern grey kangaroo",
              "mosquito": "Culex pipiens",
              "millipede": "Archispirostreptus gigas", "tarantula": "Brachypelma hamorii",
              "brittlestar": "Ophiura ophiura", "wasp": "Common wasp",
              "yak": "Domestic yak", "gazelle": "Thomson's gazelle", "sealion": "California sea lion", "rat": "Brown rat", "chipmunk": "Eastern chipmunk", "lizard": "Sand lizard", "pigeon": "Rock dove", "goose": "Greylag goose", "falcon": "Peregrine falcon", "ladybug": "Coccinella septempunctata", "hornet": "Asian hornet", "mussel": "Mytilus californianus", "scallop": "Argopecten irradians"}

for ident, _, title, _ in animals:
    title = PHOTO_FROM.get(ident, title)
    out = ROOT / "images" / f"{ident}.jpg"
    if out.exists() and ident in credits:
        continue
    try:
        page = api("en.wikipedia.org", titles=title, redirects=1, prop="pageimages",
                   piprop="name", pilicense="free")["pages"][0]
        name = page["pageimage"]
        info = api("commons.wikimedia.org", titles="File:" + name, prop="imageinfo",
                   iiprop="url|extmetadata|mime", iiurlwidth=960)["pages"][0]["imageinfo"][0]
        meta = {k: clean(str(v.get("value"))) for k, v in info["extmetadata"].items()}
        data = get(info["thumburl"])
        if not data.startswith((b"\xff\xd8", b"\x89PNG", b"GIF8")):
            raise ValueError("not an image")
        out.write_bytes(data)
        credits[ident] = {"author": meta.get("Artist", "Unknown")[:80],
                          "license": meta.get("LicenseShortName", ""),
                          "source": info["descriptionurl"], "file": name}
        print("ok", ident, name, "|", credits[ident]["license"])
    except Exception as e:
        print("MISSING", ident, title, e)
    time.sleep(1)
    credits_path.write_text("const CREDITS = " + json.dumps(credits, indent=1, ensure_ascii=False) + ";\n")
print(len(credits), "of", len(animals))

# Keep the credits page in step with credits.js.
rows = ["# Photo credits", "",
        "All photos are from Wikimedia Commons and keep their own licences. Some were resized or recompressed.", "",
        "| Image | Author | Licence | Source |", "|---|---|---|---|"]
rows += [f"| {k} | {v['author'].replace('|', '/')} | {v['license']} | [file page]({v['source']}) |"
         for k, v in sorted(credits.items())]
(ROOT / "CREDITS.md").write_text("\n".join(rows) + "\n")
