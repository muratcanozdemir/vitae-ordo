// Run once for animals, once with "plants" as the argument.
// Can every animal be reached? Which clues belong to only one animal?
const SET = process.argv[2] === "plants" ? "plants" : "animals";
const data = require("../data.js"), plants = require("../plants.js");
const GROUPS = SET === "plants" ? plants.PLANT_GROUPS : data.GROUPS;
const ANIMALS = SET === "plants" ? plants.PLANTS : data.ANIMALS;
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
const { LANGS } = require("../i18n.js");
const gaps = [];
for (const [code, all] of Object.entries(LANGS)) {
  const words = SET === "plants" ? { ...all, ...all.plant } : all;
  for (const key of Object.keys(LANGS.en)) if (!words[key]) gaps.push(`${code}: ${key}`);
  if (code === "en") continue;
  for (const [g, , tags] of GROUPS) {
    if (!words.groups[g]) gaps.push(`${code}: question ${g}`);
    for (const k of Object.keys(tags)) if (!words.clues[g]?.[k]) gaps.push(`${code}: clue ${g}.${k}`);
  }
  for (const a of ANIMALS) if (!words.names[a[0]]) gaps.push(`${code}: animal ${a[0]}`);
}
console.log("languages", Object.keys(LANGS).join(" "), "missing words:", gaps.length ? gaps : "none");
const ids = [...data.ANIMALS, ...plants.PLANTS].map(a => a[0]);
console.log("ids used twice (they share images/):", ids.filter((id, i) => ids.indexOf(id) !== i));
console.log(SET, ANIMALS.length, "clues", known.size);
console.log("unknown tags:", bad.length ? bad : "none");
console.log("unreachable:", unreachable.length ? unreachable : "none");
console.log("fewest clues needed, roughly:", (lengths.reduce((a, b) => a + b, 0) / lengths.length).toFixed(2), "max", Math.max(...lengths));
console.log("clues used by one animal:", Object.keys(uses).filter(t => uses[t] === 1));
console.log("unused clues:", [...known].filter(t => !uses[t]));
