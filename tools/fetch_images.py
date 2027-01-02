"""Download one freely licensed photo per animal, plant, bug and dinosaur from Wikimedia and record its credit.
Run from the project root: python3 -I tools/fetch_images.py
Writes images/<id>.jpg and credits.js. Existing images are kept."""
import html, io, json, pathlib, re, subprocess, time, urllib.parse, urllib.request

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
    ["node", "-e", "console.log(JSON.stringify([...require('./data.js').ANIMALS, ...require('./plants.js').PLANTS, ...require('./insects.js').INSECTS, ...require('./dinosaurs.js').DINOSAURS]))"], cwd=ROOT))
# An insect that is also an animal shares its photo: keep the first entry of each id.
animals = list({a[0]: a for a in reversed(animals)}.values())[::-1]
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

# Plants whose article leads with a drawing, or shows only the harvest: a chosen Commons photo.
PHOTO_FILE = {"oak": "Moscow. A 500-year-old oak tree in Kolomenskoe1.jpg",
              "apple": "Schenna (IT), Apfelplantage -- 2026 -- 4066.jpg",
              "orange": "„Orange Frucht fruit Cyprus PICT8063.JPG",
              "banana": "Fresh Banana Bunch.jpg",
              "coconut": "Koh Mak (island), Thailand, Palms on the beach.jpg",
              "lavender": "Lavender Field Sutton.jpg",
              "dandelion": "Schönwald im Schwarzwald, Naturschutzgebiet Blindensee, Löwenzahn -- 2025 -- 7647.jpg",
              "maize": "Maiskolben-20170916-RM-170343.jpg",
              "sugarcane": "Sugarcane Field Srirangapatna Karnataka Jul22 R16 06192.jpg",
              "fern": "Fern on hiking trail of Enkaizan hills.jpg",
              "buttercup": "Scherpe boterbloem (Ranunculus acris) 01.JPG",
              "mulberry": "Schildau Maulbeerbaum Fruechte rot 3.jpg",
              "peach": "Peach tree branch with fruits (2).jpg",
              "horsechestnut": "Horse chestnut tree in full bloom somewhere in the East Riding of Yorkshire, UK 01.jpg",
              "dill": "Anethum graveolens20090812 475.jpg",
              "chickpea": "CSIRO ScienceImage 3600 Chickpeas in glasshouse.jpg",
              "lentil": "Lentil plants.jpg",
              "apricot": "Prunus armeniaca Nubra Valley.jpg",
              "fig": "Ripe fig fruit on tree (Ficus Carica) in Southern France.JPG",
              "pistachio": "Pistacia vera Kerman.jpg",
              "plum": "Šljiva Čačanska najbolja.JPG",
              "almond": "Almonds growing on a tree near Corning-4329.jpg",
              "garlic": "Knoblauch. Ernte 2023 2H1A9376WI.jpg",
              "peanut": "Starr-130221-1608-Arachis hypogaea-leaves and flower-Waihee-Maui (24838171459).jpg",
              "melon": "Cucumis melo Blewah.JPG",
              "bellpepper": "Red, Yellow, and Green bell peppers.jpg",
              "daffodil": "Narcissus pseudonarcissus Aberystwyth 26 Portrait.jpg",
              "poplar": "Burgos (provincia) 1977 02.jpg",
              "geranium": "Red Garden Geranium (Pelargonium Zonale) in Athens on April 30, 2023.jpg",
              "thistle": "Cirsium vulgare flowerhead1 (12401282274).jpg",
              "hazel": "Nüsse der Gemeinen Hasel.JPG",
              "asparagus": "Asparagus harvest (20279184531).jpg",
              "silkworm": "Bombyx mori Caterpillar 30days 02.jpg",
              "antlion": "Myrmeleon bore larva.jpg",
              "glowworm": "(MHNT) Lampyris noctiluca (female).jpg",
              "flea": "Ctenocephalides-canis.jpg",
              "divingbeetle": "Dytiscus marginalis 01 by-dpckk.jpg",
              "sugarglider": "Sugar Glider (Petaurus breviceps) - 29363699442.jpg",
              "seaspider": "Nymphon sp white sea fac ZI.JPG",
              "leafinsect": "Pulchriphyllium giganteum, adult femal from dorsal.jpg",
              "kiwifruit": "Kiwi (Actinidia chinensis) 1 Luc Viatour.jpg",
              "papaya": "Papaya (Carica papaya) tree with green and ripening yellow fruits, India.jpg",
              "vanilla": "La Réunion Vanilla Plant.jpg",
              "blackpepper": "Black Pepper (Piper nigrum) fruits.jpg",
              "ginger": "Ginger Plant vs.jpg",
              "cassava": "Manihot esculenta - leaves (Euphorbiaceae) 01.jpg",
              "rubbertree": "Latex - Hevea - Cameroun.JPG",
              "jasmine": "(MHNT) Jasminum polyanthum – flowers and buds.jpg",
              "sesame": "Sesamum indicum 13062014.jpg",
              "flax": "Linseed (Flax) plantation, Osterley Park, London.jpg",
              "mustard": "Sinapis alba kz03.jpg",
              "mango": "Mango fruits on a tree 02.jpg",
              "olm": "Proteus anguinus Postojnska Jama Slovenija.jpg",
              "velvetant": "Mutilla europaea 01.jpg",
              "scaleinsect": "014 cochineal.jpg",
              "clove": "Syzygium aromaticum-2-anna park-yercaud-salem-India.jpg",
              "nutmeg": "Myris fragr Fr 080112-3290 ltn.jpg",
              "seapen": "Virgularia sp. (Purple sea pen).jpg",
              "tortoisebeetle": "Chrysomelidae - Cassida viridis.JPG",
              "bagworm": "Family Psychidae444.jpg",
              "booklouse": "Liposcelis mendax.jpg",
              # Dinosaurs: articles often lead with a skeleton, so each has a chosen life restoration.
              "allosaurus": "Allosaurus Juvenile Reconstruction.jpg",
              "giganotosaurus": "Giganotosaurus BW.jpg",
              "spinosaurus": "Spinosaurus life restoration with Onchopristis.jpg",
              "baryonyx": "Baryonyx Andrey Atuchin.jpg",
              "carnotaurus": "Carnotaurus sastrei Andrey Atuchin.jpg",
              "dilophosaurus": "Life reconstruction of Dilophosaurus wetherilli.png",
              "cryolophosaurus": "Cryolophosaurus ellioti, feathered..jpg",
              "coelophysis": "Coelophysis Jeff Martz (flipped).jpg",
              "compsognathus": "Compsognathus BW.jpg",
              "velociraptor": "Velociraptor Restoration.png",
              "microraptor": "Microraptor by durbed.jpg",
              "archaeopteryx": "Archaeopteryx lithographica - Pedro José Salas Fontelles (flipped).jpg",
              "yutyrannus": "Yutyrannus TD.png",
              "gallimimus": "Gallimimus Restoration.png",
              "oviraptor": "Oviraptor Restoration.png",
              "therizinosaurus": "Therizinosaurus Restoration.png",
              "deinocheirus": "Deinocheirus Restoration.png",
              "mononykus": "Mononykus Restoration.png",
              "brachiosaurus": "Brachiosaurus NT new.jpg",
              "argentinosaurus": "Argentinosaurus BW.jpg",
              "amargasaurus": "Amargasaurus NT small.jpg",
              "styracosaurus": "Styracosaurus albertensis.png",
              "protoceratops": "Protoceratops andrewsi Restoration.png",
              "psittacosaurus": "Psittacosaurus (Vinther et al. 2016, cropped).png",
              "pachycephalosaurus": "Pachycephalosaurus Reconstruction.jpg",
              "stegosaurus": "Stegosaurus stenops Life Reconstruction.png",
              "kentrosaurus": "Kentrosaurus aethiopicus.png",
              "ankylosaurus": "Ankylosaurus magniventris reconstruction.png",
              "borealopelta": "Borealopelta markmitchelli.png",
              "ouranosaurus": "Ouranosaurus nigeriensis.png",
              "parasaurolophus": "Life reconstruction of Parasaurolophus walkeri.png",
              "maiasaura": "Maiasaura BW.jpg",
              "leaellynasaura": "Leaellynasaura BW.jpg",
              "muttaburrasaurus": "Muttaburrasaurus langdoni.png",
              "quetzalcoatlus": "Life restoration of a group of giant azhdarchids, Quetzalcoatlus northropi, foraging on a Cretaceous fern prairie.png",
              "rhamphorhynchus": "Rhamphorhynchus DB.jpg",
              "plesiosaurus": "Plesiosaurus 3DB.jpg",
              "mosasaurus": "Mosasaurus missouriensis NT.png",
              "ichthyosaurus": "Ichthyosaurus anningae trio NT small.jpg",
              "liopleurodon": "Liopleurodon after Tarlo.jpg",
              "dimetrodon": "Dimetrodon NT2 small.jpg",
              "tyrannosaurus": "Tyrannosaurus TD.png",
              "triceratops": "Triceratops TD.png",
              "iguanodon": "Iguanodon NT.jpg",
              "plateosaurus": "202010 Plateosaurus engelhardti.png",
              "diplodocus": "Diplodocus longus(2).jpg",
              "heterodontosaurus": "Heterodontosaurus restoration flipped.jpg",
              "archelon": "Archelon BW.jpg",
              "pteranodon": "202009 Pteranodon longiceps.png",
              "brontosaurus": "Brontosaurus by Tom Parker.png",
              "mamenchisaurus": "Mamenchisaurus youngi steveoc 86.jpg",
              "deinonychus": "Deinonychus ewilloughby.png",
              "utahraptor": "Utahraptor Restoration.png",
              "troodon": "Troodon or Stenonychosaurus (update).png",
              "herrerasaurus": "Herrerasaurus ischigualastensis Illustration.jpg",
              "ceratosaurus": "Ceratosaurus nasicornis DB.jpg",
              "megalosaurus": "Megalosaurus TD.png",
              "carcharodontosaurus": "Carcharodontosaurus.png",
              "albertosaurus": "Albertosaurus NT small.jpg",
              "suchomimus": "Life reconstruction of Suchomimus tenerensis.png",
              "edmontosaurus": "Life reconstruction of Edmontosaurus regalis.png",
              "pachyrhinosaurus": "Pachyrhinosaurus canadensis.png",
              "euoplocephalus": "Euoplocephalus BW.jpg",
              "pterodactylus": "Pterodactylus BMMS7 life.png",
              "dimorphodon": "Dimorphodon-macronyx jconway.jpg",
              "elasmosaurus": "Elasmosaurus NT.jpg",
              "kronosaurus": "Kronosaurus queenslandicus SW.png",
              "sarcosuchus": "Sarcosuchus Illustration.jpg"}

# File pages that name the photographer only in their text, not in the metadata.
AUTHOR = {"flea": "Luis Fernández García", "silkworm": "Gerd A.T. Müller"}

# Trim empty or distracting background: (left, top, right, bottom) as fractions of the photo.
CROP = {"fir": (.15, .08, .85, .92), "larch": (.18, .02, .82, .95), "yew": (.05, .12, .80, .85),
        "walnut": (.08, .05, .92, .90), "daisy": (.20, .25, .93, .96),
        "dandelion": (.42, .18, .90, .82), "cornflower": (.18, .10, .84, .86), "foxglove": (.12, .02, .80, 1),
        "orchid": (.30, 0, .98, 1), "lily": (.05, 0, .75, .75), "edelweiss": (.15, .05, .95, 1),
        "carrot": (.03, .03, 1, .93), "onion": (.03, .10, .96, .86), "tomato": (.09, .13, .90, .91),
        "strawberry": (.07, .09, .88, .87), "sugarcane": (0, .12, 1, .95), "pricklypear": (0, 0, 1, .76),
        "moss": (0, .35, 1, 1),
        "aloe": (0.25, 0, 1, 1), "horsechestnut": (0.1, 0.04, 0.96, 0.87), "watermelon": (0.08, 0.28, 0.95, 0.8), "broccoli": (0.0, 0.08, 1, 0.9), "cauliflower": (0.14, 0.1, 0.9, 0.95)}

def crop(data, box):
    from PIL import Image  # only needed for cropped photos
    img = Image.open(io.BytesIO(data)).convert("RGB")
    img = img.crop([round(f * side) for f, side in zip(box, img.size * 2)])
    img.thumbnail((960, 1440))
    out = io.BytesIO()
    img.save(out, "JPEG", quality=85)
    return out.getvalue()

def flatten(data):
    """Put a transparent PNG on white and save it as JPEG."""
    from PIL import Image
    img = Image.open(io.BytesIO(data)).convert("RGBA")
    out = io.BytesIO()
    Image.alpha_composite(Image.new("RGBA", img.size, "white"), img).convert("RGB").save(out, "JPEG", quality=85)
    return out.getvalue()

for ident, _, title, _ in animals:
    title = PHOTO_FROM.get(ident, title)
    out = ROOT / "images" / f"{ident}.jpg"
    if out.exists() and ident in credits:
        continue
    try:
        name = PHOTO_FILE.get(ident) or api(
            "en.wikipedia.org", titles=title, redirects=1, prop="pageimages",
            piprop="name", pilicense="free")["pages"][0]["pageimage"]
        info = api("commons.wikimedia.org", titles="File:" + name, prop="imageinfo",
                   iiprop="url|extmetadata|mime", iiurlwidth=1920 if ident in CROP else 960)["pages"][0]["imageinfo"][0]
        meta = {k: clean(str(v.get("value"))) for k, v in info["extmetadata"].items()}
        data = get(info["thumburl"])
        if not data.startswith((b"\xff\xd8", b"\x89PNG", b"GIF8")):
            raise ValueError("not an image")
        if ident in CROP:
            data = crop(data, CROP[ident])
        elif data.startswith(b"\x89PNG"):
            data = flatten(data)
        out.write_bytes(data)
        credits[ident] = {"author": AUTHOR.get(ident) or meta.get("Artist", "Unknown")[:80],
                          "license": meta.get("LicenseShortName", ""),
                          "source": info["descriptionurl"], "file": name}
        print("ok", ident, name, "|", credits[ident]["license"])
    except Exception as e:
        print("MISSING", ident, title, e)
    time.sleep(1)
    credits_path.write_text("var CREDITS = " + json.dumps(credits, indent=1, ensure_ascii=False) + ";\n")
print(len(credits), "of", len(animals))

# Keep the credits page in step with credits.js.
rows = ["# Photo credits", "",
        "All photos are from Wikimedia Commons and keep their own licences. Some were cropped, resized or recompressed.", "",
        "| Image | Author | Licence | Source |", "|---|---|---|---|"]
rows += [f"| {k} | {v['author'].replace('|', '/')} | {v['license']} | [file page]({v['source']}) |"
         for k, v in sorted(credits.items())]
(ROOT / "CREDITS.md").write_text("\n".join(rows) + "\n")
