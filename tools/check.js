// Run once for animals, then with "plants", "insects" and "dinosaurs" as the argument.
// Can every animal be reached? Which clues belong to only one animal?
const SET = ["plants", "insects", "dinosaurs"].includes(process.argv[2]) ? process.argv[2] : "animals";
const data = require("../data.js"), plants = require("../plants.js"), insects = require("../insects.js"), dinos = require("../dinosaurs.js");
const [GROUPS, ANIMALS] = { animals: [data.GROUPS, data.ANIMALS], plants: [plants.PLANT_GROUPS, plants.PLANTS], insects: [insects.INSECT_GROUPS, insects.INSECTS], dinosaurs: [dinos.DINO_GROUPS, dinos.DINOSAURS] }[SET];
const { matchAnimals } = require("../match.js");
const known = new Set(GROUPS.flatMap(([g, , t]) => Object.keys(t).map(k => `${g}.${k}`)));
const bad = [], unreachable = [], lengths = [], uses = {};
for (const a of ANIMALS) {
  const tags = a[3].split(" ");
  tags.forEach(t => { if (!known.has(t)) bad.push(`${a[0]}: ${t}`); uses[t] = (uses[t] || 0) + 1; });
  // greedy: add whichever clue rules out the most other animals
  const picks = [];
  let res;
  do {
    const left = t => matchAnimals(ANIMALS, [...picks, t]).list.length;
    const next = tags.filter(t => !picks.includes(t)).sort((x, y) => left(x) - left(y))[0];
    if (!next) break;
    picks.push(next);
    res = matchAnimals(ANIMALS, picks);
  } while (!["found", "alike"].includes(res.state) || picks.length < 2);
  if (res && ["found", "alike"].includes(res.state)) lengths.push(picks.length);
  else unreachable.push(`${a[0]} (also fits: ${res.list.filter(x => x.id !== a[0]).map(x => x.id)})`);
}
const { LANGS, wordsFor } = require("../i18n.js");
const gaps = [];
for (const [code, all] of Object.entries(LANGS)) {
  const words = wordsFor(all, { plants: "plant", insects: "insect", dinosaurs: "dino" }[SET]);
  for (const key of Object.keys(LANGS.en)) if (!words[key]) gaps.push(`${code}: ${key}`);
  if (code === "en") continue;
  for (const [g, , tags] of GROUPS) {
    if (!words.groups[g]) gaps.push(`${code}: question ${g}`);
    for (const k of Object.keys(tags)) if (!words.clues[g]?.[k]) gaps.push(`${code}: clue ${g}.${k}`);
  }
  for (const a of ANIMALS) if (!words.names[a[0]]) gaps.push(`${code}: animal ${a[0]}`);
}
console.log("languages", Object.keys(LANGS).join(" "), "missing words:", gaps.length ? gaps : "none");
// Animals and insects share creatures on purpose; a plant may not share an id with either.
const repeated = list => list.map(a => a[0]).filter((id, i, ids) => ids.indexOf(id) !== i);
console.log("ids used twice (they share images/):", [data.ANIMALS, insects.INSECTS].flatMap(list => repeated([...list, ...plants.PLANTS, ...dinos.DINOSAURS])).concat(repeated(insects.INSECTS)));
console.log(SET, ANIMALS.length, "clues", known.size);
console.log("unknown tags:", bad.length ? bad : "none");
console.log("unreachable:", unreachable.length ? unreachable : "none");
console.log("fewest clues needed, roughly:", (lengths.reduce((a, b) => a + b, 0) / lengths.length).toFixed(2), "max", Math.max(...lengths));
console.log("clues used by one animal:", Object.keys(uses).filter(t => uses[t] === 1));
console.log("unused clues:", [...known].filter(t => !uses[t]));
