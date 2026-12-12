/* Words in each language. English clue labels and animal names live in data.js;
   the other languages list them here. `node tools/check.js` finds gaps.
   {n}, {name}, {question} and {clues} are filled in by app.js. */
const LANGS = {
en: {
  self: "English",
  title: "Creature maker",
  description: "Pick clues and discover which animal you made.",
  reset: "Start over", zoomIn: "Zoom in", zoomOut: "Zoom out", language: "Language",
  pick: "Pick some clues", who: "Who will you make?",
  several: "{n} animals could be this", hiding: "Someone is hiding", oneMore: "Add one more clue.", answer: "Try answering: {question}",
  found: "It's a match: {name}!", lookAround: "Zoom in, then drag to look around.",
  brandNew: "You made a brand new creature!", closest: "Closest real one: {name}, without {clues}.", and: " and ", quote: ["\"", "\""], newMark: "New!",
  photo: "Photo", noPhoto: "Photo coming soon", viewer: "Photo. Plus and minus zoom, arrow keys move.", farAway: "Makes a brand new creature"
},
de: {
  self: "Deutsch",
  title: "Tierwerkstatt",
  description: "Wähle Hinweise und entdecke, welches Tier du gebaut hast.",
  reset: "Neu anfangen", zoomIn: "Vergrößern", zoomOut: "Verkleinern", language: "Sprache",
  pick: "Wähle ein paar Hinweise", who: "Welches Tier baust du?",
  several: "{n} Tiere passen dazu", hiding: "Da versteckt sich jemand", oneMore: "Noch ein Hinweis!", answer: "Beantworte: {question}",
  found: "Gefunden: {name}!", lookAround: "Vergrößere das Bild und ziehe es, um dich umzuschauen.",
  brandNew: "Du hast ein ganz neues Wesen erfunden!", closest: "Am ähnlichsten in echt: {name}, ohne {clues}.", and: " und ", quote: ["„", "“"], newMark: "Neu!",
  photo: "Foto", noPhoto: "Foto folgt", viewer: "Foto. Plus und Minus zum Vergrößern, Pfeiltasten zum Verschieben.", farAway: "Ergibt ein ganz neues Wesen",
  groups: { body: "Welche Form hat es?", size: "Wie groß ist es?", skin: "Was bedeckt es?", home: "Wo lebt es?", move: "Wie bewegt es sich?", food: "Was frisst es?", like: "Wie ist es?", power: "Hat es Superkräfte?", extra: "Gibt es etwas Besonderes?" },
  clues: {
    body: { four: "Vier Beine", two: "Zwei Beine", many: "Viele Beine", arms: "Wackelarme", fish: "Fischform", long: "Lang und dünn", round: "Rund", flat: "Flach", tree: "Verzweigt", star: "Sternform" },
    size: { tiny: "Winzig", small: "So groß wie eine Katze", medium: "So groß wie ein Mensch", big: "Größer als ein Mensch" },
    skin: { fur: "Fell", feathers: "Federn", scales: "Schuppen", shell: "Harter Panzer", smooth: "Glatte Haut", spikes: "Stacheln" },
    home: { sea: "Meer", fresh: "Teiche und Flüsse", forest: "Wald", grass: "Grasland", desert: "Wüste", ice: "Eis und Schnee", soil: "Unter der Erde" },
    move: { walk: "Läuft", run: "Rennt schnell", swim: "Schwimmt", fly: "Fliegt", hop: "Hüpft", climb: "Klettert", dig: "Gräbt", slither: "Kriecht", still: "Bleibt am Ort", drift: "Treibt" },
    food: { plants: "Pflanzen", meat: "Tiere", fish: "Fische", bugs: "Insekten", nectar: "Nektar", specks: "Winziges im Wasser", bamboo: "Bambus", scraps: "Reste", blood: "Blut" },
    like: { cute: "Niedlich", strong: "Superstark", sleepy: "Schläft viel" },
    power: { venom: "Gift", hide: "Tarnung", echo: "Hört Echos", zap: "Stromschlag", glow: "Leuchtet", regrow: "Lässt Teile nachwachsen", trap: "Baut Fallen", team: "Lebt im Team", night: "Nachts unterwegs", change: "Verwandelt sich beim Wachsen", tough: "Superzäh" },
    extra: { trunk: "Rüssel", neck: "Langer Hals", mane: "Mähne", horns: "Hörner oder Geweih", pincers: "Scheren", beak: "Schnabel", tongue: "Lange Zunge", pouch: "Babybeutel", ink: "Spritzt Tinte", wings: "Flügel", bigeyes: "Große Augen", tail: "Toller Schwanz" }
  },
  names: {
    wolf: "Wolf", fox: "Fuchs", bear: "Bär", lion: "Löwe", elephant: "Elefant", horse: "Pferd", deer: "Hirsch", kangaroo: "Känguru", bat: "Fledermaus", dolphin: "Delfin", whale: "Wal", mole: "Maulwurf", sloth: "Faultier", platypus: "Schnabeltier",
    eagle: "Adler", owl: "Eule", penguin: "Pinguin", ostrich: "Strauß", duck: "Ente", flamingo: "Flamingo", hummingbird: "Kolibri", woodpecker: "Specht", parrot: "Papagei",
    snake: "Ringelnatter", crocodile: "Krokodil", turtle: "Meeresschildkröte", tortoise: "Landschildkröte", chameleon: "Chamäleon", gecko: "Gecko", iguana: "Leguan",
    frog: "Frosch", toad: "Kröte", salamander: "Salamander", axolotl: "Axolotl", caecilian: "Blindwühle",
    shark: "Hai", ray: "Stachelrochen", tuna: "Thunfisch", seahorse: "Seepferdchen", eel: "Zitteraal", pufferfish: "Kugelfisch", anglerfish: "Anglerfisch", lungfish: "Lungenfisch",
    crab: "Krabbe", lobster: "Hummer", shrimp: "Garnele", spider: "Spinne", scorpion: "Skorpion", tick: "Zecke", ant: "Ameise", bee: "Biene", butterfly: "Schmetterling", beetle: "Käfer", dragonfly: "Libelle",
    octopus: "Krake", squid: "Kalmar", cuttlefish: "Sepia", snail: "Schnecke", slug: "Nacktschnecke", clam: "Venusmuschel", oyster: "Auster",
    earthworm: "Regenwurm", leech: "Blutegel", bristleworm: "Borstenwurm",
    jellyfish: "Qualle", coral: "Koralle", anemone: "Seeanemone", hydra: "Süßwasserpolyp",
    sponge: "Schwamm", starfish: "Seestern", urchin: "Seeigel", cucumber: "Seegurke", flatworm: "Plattwurm", nematode: "Fadenwurm", tardigrade: "Bärtierchen",
    tiger: "Tiger", cheetah: "Gepard", giraffe: "Giraffe", zebra: "Zebra", rhino: "Nashorn", hippo: "Flusspferd", camel: "Dromedar", polarbear: "Eisbär", panda: "Großer Panda", koala: "Koala", monkey: "Affe", gorilla: "Gorilla",
    beaver: "Biber", otter: "Otter", hedgehog: "Igel", porcupine: "Stachelschwein", armadillo: "Gürteltier", pangolin: "Schuppentier", anteater: "Ameisenbär", aardvark: "Erdferkel", skunk: "Stinktier", raccoon: "Waschbär", squirrel: "Eichhörnchen", rabbit: "Kaninchen", mouse: "Maus", pig: "Schwein", cow: "Kuh", sheep: "Schaf", cat: "Katze", dog: "Hund",
    seal: "Seehund", walrus: "Walross", orca: "Schwertwal", manatee: "Seekuh", peacock: "Pfau", swan: "Schwan", chicken: "Huhn", vulture: "Geier", pelican: "Pelikan", toucan: "Tukan", kiwi: "Kiwi",
    goldfish: "Goldfisch", salmon: "Lachs", clownfish: "Clownfisch", flyingfish: "Fliegender Fisch", piranha: "Piranha", flounder: "Flunder", catfish: "Wels", manta: "Mantarochen", moray: "Muräne",
    python: "Python", cobra: "Kobra", komodo: "Komodowaran", moth: "Nachtfalter", fly: "Fliege", mosquito: "Stechmücke", grasshopper: "Grashüpfer", mantis: "Gottesanbeterin", caterpillar: "Raupe", termite: "Termite", firefly: "Glühwürmchen", centipede: "Hundertfüßer", redpanda: "Roter Panda",
    tapir: "Tapir", moose: "Elch", reindeer: "Rentier", bison: "Bison", goat: "Ziege", donkey: "Esel", llama: "Lama", hyena: "Hyäne", leopard: "Leopard", snowleopard: "Schneeleopard", lynx: "Luchs", badger: "Dachs", meerkat: "Erdmännchen", lemur: "Lemur", hamster: "Hamster", wombat: "Wombat", narwhal: "Narwal", beluga: "Weißwal", puffin: "Papageitaucher", emu: "Emu", stork: "Storch", heron: "Reiher", kingfisher: "Eisvogel", crow: "Krähe", turkey: "Truthahn", seagull: "Möwe", newt: "Molch", swordfish: "Schwertfisch", hammerhead: "Hammerhai", lionfish: "Rotfeuerfisch", torpedo: "Zitterrochen", manowar: "Portugiesische Galeere", nautilus: "Perlboot", horseshoecrab: "Pfeilschwanzkrebs", brittlestar: "Schlangenstern", seaslug: "Meeresnacktschnecke", wasp: "Wespe", cockroach: "Kakerlake", stickinsect: "Stabschrecke", cricket: "Grille", tarantula: "Vogelspinne", woodlouse: "Assel", millipede: "Tausendfüßer", chimpanzee: "Schimpanse", jaguar: "Jaguar", puma: "Puma", coyote: "Kojote", buffalo: "Wasserbüffel", yak: "Yak", boar: "Wildschwein", gazelle: "Gazelle", sealion: "Seelöwe", rat: "Ratte", guineapig: "Meerschweinchen", chipmunk: "Streifenhörnchen", ferret: "Frettchen", lizard: "Eidechse", pigeon: "Taube", goose: "Gans", robin: "Rotkehlchen", sparrow: "Spatz", swallow: "Schwalbe", falcon: "Falke", canary: "Kanarienvogel", ladybug: "Marienkäfer", flea: "Floh", orangutan: "Orang-Utan", baboon: "Pavian", capybara: "Wasserschwein", alpaca: "Alpaka", hare: "Feldhase", opossum: "Opossum", groundhog: "Murmeltier", prairiedog: "Präriehund", weasel: "Mauswiesel", mongoose: "Manguste", tasmaniandevil: "Beutelteufel", echidna: "Ameisenigel", quokka: "Quokka", arcticfox: "Polarfuchs", fennec: "Fennek", warthog: "Warzenschwein", okapi: "Okapi", ibex: "Steinbock", wildebeest: "Gnu", muskox: "Moschusochse", bluewhale: "Blauwal", spermwhale: "Pottwal", porpoise: "Schweinswal", flyingsquirrel: "Gleithörnchen", chinchilla: "Chinchilla", gerbil: "Rennmaus", hawk: "Habicht", cockatoo: "Kakadu", budgie: "Wellensittich", magpie: "Elster", cuckoo: "Kuckuck", hornbill: "Nashornvogel", cassowary: "Kasuar", albatross: "Albatros", crane: "Kranich", kookaburra: "Lachender Hans", pheasant: "Fasan", condor: "Kondor", alligator: "Alligator", rattlesnake: "Klapperschlange", anaconda: "Anakonda", treefrog: "Laubfrosch", dartfrog: "Pfeilgiftfrosch", carp: "Karpfen", trout: "Forelle", pike: "Hecht", cod: "Kabeljau", barracuda: "Barrakuda", whaleshark: "Walhai", sardine: "Sardine", angelfish: "Skalar", bumblebee: "Hummel", hornet: "Hornisse", hermitcrab: "Einsiedlerkrebs", crayfish: "Flusskrebs", mussel: "Miesmuschel", scallop: "Jakobsmuschel", krill: "Krill", locust: "Wanderheuschrecke", stagbeetle: "Hirschkäfer"
  }
},
tr: {
  self: "Türkçe",
  title: "Yaratık atölyesi",
  description: "İpuçlarını seç ve hangi hayvanı yaptığını keşfet.",
  reset: "Baştan başla", zoomIn: "Yakınlaştır", zoomOut: "Uzaklaştır", language: "Dil",
  pick: "Birkaç ipucu seç", who: "Hangi hayvanı yapacaksın?",
  several: "{n} hayvan bu olabilir", hiding: "Birisi saklanıyor", oneMore: "Bir ipucu daha ekle.", answer: "Şunu cevapla: {question}",
  found: "Buldun: {name}!", lookAround: "Yakınlaştır, sonra sürükleyip etrafa bak.",
  brandNew: "Yepyeni bir canlı yarattın!", closest: "Gerçekte en yakını: {name} ({clues} olmadan).", and: " ve ", quote: ["“", "”"], newMark: "Yeni!",
  photo: "Fotoğraf", noPhoto: "Fotoğraf yakında", viewer: "Fotoğraf. Artı ve eksi yakınlaştırır, ok tuşları kaydırır.", farAway: "Yepyeni bir canlı yapar",
  groups: { body: "Şekli nasıl?", size: "Ne kadar büyük?", skin: "Üstü neyle kaplı?", home: "Nerede yaşar?", move: "Nasıl hareket eder?", food: "Ne yer?", like: "Nasıl biri?", power: "Süper gücü var mı?", extra: "Özel bir şeyi var mı?" },
  clues: {
    body: { four: "Dört bacaklı", two: "İki bacaklı", many: "Çok bacaklı", arms: "Kıvrak kollu", fish: "Balık şeklinde", long: "Uzun ve ince", round: "Yuvarlak", flat: "Yassı", tree: "Dallı", star: "Yıldız şeklinde" },
    size: { tiny: "Minicik", small: "Kedi kadar", medium: "İnsan kadar", big: "İnsandan büyük" },
    skin: { fur: "Kürk", feathers: "Tüy", scales: "Pul", shell: "Sert kabuk", smooth: "Pürüzsüz deri", spikes: "Diken" },
    home: { sea: "Deniz", fresh: "Göl ve nehir", forest: "Orman", grass: "Çayır", desert: "Çöl", ice: "Buz ve kar", soil: "Yer altı" },
    move: { walk: "Yürür", run: "Hızlı koşar", swim: "Yüzer", fly: "Uçar", hop: "Zıplar", climb: "Tırmanır", dig: "Kazar", slither: "Sürünür", still: "Yerinde durur", drift: "Suda süzülür" },
    food: { plants: "Bitki", meat: "Hayvan", fish: "Balık", bugs: "Böcek", nectar: "Nektar", specks: "Sudaki minik canlılar", bamboo: "Bambu", scraps: "Artıklar", blood: "Kan" },
    like: { cute: "Sevimli", strong: "Çok güçlü", sleepy: "Çok uyur" },
    power: { venom: "Zehirli", hide: "Kamuflaj", echo: "Yankıyı duyar", zap: "Elektrik çarpar", glow: "Parlar", regrow: "Kopan yeri yeniden çıkar", trap: "Tuzak kurar", team: "Sürüyle yaşar", night: "Gece gezer", change: "Büyürken şekil değiştirir", tough: "Çok dayanıklı" },
    extra: { trunk: "Hortum", neck: "Uzun boyun", mane: "Yele", horns: "Boynuz", pincers: "Kıskaç", beak: "Gaga", tongue: "Uzun dil", pouch: "Yavru kesesi", ink: "Mürekkep fışkırtır", wings: "Kanat", bigeyes: "Kocaman göz", tail: "Harika kuyruk" }
  },
  names: {
    wolf: "Kurt", fox: "Tilki", bear: "Ayı", lion: "Aslan", elephant: "Fil", horse: "At", deer: "Geyik", kangaroo: "Kanguru", bat: "Yarasa", dolphin: "Yunus", whale: "Balina", mole: "Köstebek", sloth: "Tembel hayvan", platypus: "Ornitorenk",
    eagle: "Kartal", owl: "Baykuş", penguin: "Penguen", ostrich: "Deve kuşu", duck: "Ördek", flamingo: "Flamingo", hummingbird: "Sinek kuşu", woodpecker: "Ağaçkakan", parrot: "Papağan",
    snake: "Yarı sucul yılan", crocodile: "Timsah", turtle: "Deniz kaplumbağası", tortoise: "Kara kaplumbağası", chameleon: "Bukalemun", gecko: "Geko", iguana: "İguana",
    frog: "Kurbağa", toad: "Kara kurbağası", salamander: "Semender", axolotl: "Aksolotl", caecilian: "Sesilyen",
    shark: "Köpek balığı", ray: "Vatoz", tuna: "Orkinos", seahorse: "Denizatı", eel: "Elektrikli yılan balığı", pufferfish: "Balon balığı", anglerfish: "Fener balığı", lungfish: "Akciğerli balık",
    crab: "Yengeç", lobster: "Istakoz", shrimp: "Karides", spider: "Örümcek", scorpion: "Akrep", tick: "Kene", ant: "Karınca", bee: "Arı", butterfly: "Kelebek", beetle: "Böcek", dragonfly: "Yusufçuk",
    octopus: "Ahtapot", squid: "Kalamar", cuttlefish: "Mürekkep balığı", snail: "Salyangoz", slug: "Sümüklü böcek", clam: "Kum midyesi", oyster: "İstiridye",
    earthworm: "Toprak solucanı", leech: "Sülük", bristleworm: "Kıllı deniz kurdu",
    jellyfish: "Denizanası", coral: "Mercan", anemone: "Deniz şakayığı", hydra: "Hidra",
    sponge: "Sünger", starfish: "Denizyıldızı", urchin: "Deniz kestanesi", cucumber: "Deniz patlıcanı", flatworm: "Yassı solucan", nematode: "Yuvarlak solucan", tardigrade: "Su ayısı",
    tiger: "Kaplan", cheetah: "Çita", giraffe: "Zürafa", zebra: "Zebra", rhino: "Gergedan", hippo: "Su aygırı", camel: "Deve", polarbear: "Kutup ayısı", panda: "Dev panda", koala: "Koala", monkey: "Maymun", gorilla: "Goril",
    beaver: "Kunduz", otter: "Su samuru", hedgehog: "Kirpi", porcupine: "Oklu kirpi", armadillo: "Armadillo", pangolin: "Pangolin", anteater: "Karıncayiyen", aardvark: "Yer domuzu", skunk: "Kokarca", raccoon: "Rakun", squirrel: "Sincap", rabbit: "Tavşan", mouse: "Fare", pig: "Domuz", cow: "İnek", sheep: "Koyun", cat: "Kedi", dog: "Köpek",
    seal: "Fok", walrus: "Mors", orca: "Katil balina", manatee: "Deniz ineği", peacock: "Tavus kuşu", swan: "Kuğu", chicken: "Tavuk", vulture: "Akbaba", pelican: "Pelikan", toucan: "Tukan", kiwi: "Kivi kuşu",
    goldfish: "Japon balığı", salmon: "Somon", clownfish: "Palyaço balığı", flyingfish: "Uçan balık", piranha: "Pirana", flounder: "Pisi balığı", catfish: "Yayın balığı", manta: "Manta vatozu", moray: "Müren",
    python: "Piton", cobra: "Kobra", komodo: "Komodo ejderi", moth: "Güve", fly: "Sinek", mosquito: "Sivrisinek", grasshopper: "Çekirge", mantis: "Peygamber devesi", caterpillar: "Tırtıl", termite: "Termit", firefly: "Ateş böceği", centipede: "Çıyan", redpanda: "Kızıl panda",
    tapir: "Tapir", moose: "Sığın", reindeer: "Ren geyiği", bison: "Bizon", goat: "Keçi", donkey: "Eşek", llama: "Lama", hyena: "Sırtlan", leopard: "Leopar", snowleopard: "Kar leoparı", lynx: "Vaşak", badger: "Porsuk", meerkat: "Mirket", lemur: "Lemur", hamster: "Hamster", wombat: "Vombat", narwhal: "Deniz gergedanı", beluga: "Beluga balinası", puffin: "Deniz papağanı", emu: "Emu", stork: "Leylek", heron: "Balıkçıl", kingfisher: "Yalıçapkını", crow: "Karga", turkey: "Hindi", seagull: "Martı", newt: "Su semenderi", swordfish: "Kılıç balığı", hammerhead: "Çekiç balığı", lionfish: "Aslan balığı", torpedo: "Elektrikli vatoz", manowar: "Portekiz savaşçısı", nautilus: "Notilus", horseshoecrab: "At nalı yengeci", brittlestar: "Yılan yıldızı", seaslug: "Deniz sümüklü böceği", wasp: "Yaban arısı", cockroach: "Hamam böceği", stickinsect: "Değnek böceği", cricket: "Cırcır böceği", tarantula: "Tarantula", woodlouse: "Tespih böceği", millipede: "Kırkayak", chimpanzee: "Şempanze", jaguar: "Jaguar", puma: "Puma", coyote: "Kır kurdu", buffalo: "Manda", yak: "Yak", boar: "Yaban domuzu", gazelle: "Ceylan", sealion: "Deniz aslanı", rat: "Sıçan", guineapig: "Kobay", chipmunk: "Çizgili sincap", ferret: "Dağ gelinciği", lizard: "Kertenkele", pigeon: "Güvercin", goose: "Kaz", robin: "Kızılgerdan", sparrow: "Serçe", swallow: "Kırlangıç", falcon: "Doğan", canary: "Kanarya", ladybug: "Uğur böceği", flea: "Pire", orangutan: "Orangutan", baboon: "Babun", capybara: "Kapibara", alpaca: "Alpaka", hare: "Yaban tavşanı", opossum: "Opossum", groundhog: "Dağ sıçanı", prairiedog: "Çayır köpeği", weasel: "Gelincik", mongoose: "Firavun faresi", tasmaniandevil: "Tazmanya canavarı", echidna: "Dikenli karıncayiyen", quokka: "Quokka", arcticfox: "Kutup tilkisi", fennec: "Çöl tilkisi", warthog: "Siğilli domuz", okapi: "Okapi", ibex: "Dağ keçisi", wildebeest: "Gnu", muskox: "Misk öküzü", bluewhale: "Mavi balina", spermwhale: "İspermeçet balinası", porpoise: "Muturlu yunus", flyingsquirrel: "Uçan sincap", chinchilla: "Çinçilla", gerbil: "Gerbil", hawk: "Atmaca", cockatoo: "Kakadu", budgie: "Muhabbet kuşu", magpie: "Saksağan", cuckoo: "Guguk kuşu", hornbill: "Boynuzgaga", cassowary: "Tepeli devekuşu", albatross: "Albatros", crane: "Turna", kookaburra: "Gülen yalıçapkını", pheasant: "Sülün", condor: "Kondor", alligator: "Aligatör", rattlesnake: "Çıngıraklı yılan", anaconda: "Anakonda", treefrog: "Ağaç kurbağası", dartfrog: "Zehirli ok kurbağası", carp: "Sazan", trout: "Alabalık", pike: "Turna balığı", cod: "Morina", barracuda: "Barakuda", whaleshark: "Balina köpekbalığı", sardine: "Sardalya", angelfish: "Melek balığı", bumblebee: "Bombus arısı", hornet: "Eşek arısı", hermitcrab: "Keşiş yengeci", crayfish: "Kerevit", mussel: "Midye", scallop: "Tarak", krill: "Kril", locust: "Çöl çekirgesi", stagbeetle: "Geyik böceği"
  }
}
};
if (typeof module !== "undefined") module.exports = { LANGS };
