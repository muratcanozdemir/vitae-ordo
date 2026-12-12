// Can every animal be reached? Which clues belong to only one animal?
const { GROUPS, ANIMALS } = require("../data.js");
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
  } while (res.state !== "found" || picks.length < 2);
  if (res.state === "found") lengths.push(picks.length);
  else unreachable.push(`${a[0]} (also fits: ${res.list.filter(x => x.id !== a[0]).map(x => x.id)})`);
}
console.log("animals", ANIMALS.length, "clues", known.size);
console.log("unknown tags:", bad.length ? bad : "none");
console.log("unreachable:", unreachable.length ? unreachable : "none");
console.log("fewest clues needed, roughly:", (lengths.reduce((a, b) => a + b, 0) / lengths.length).toFixed(2), "max", Math.max(...lengths));
console.log("clues used by one animal:", Object.keys(uses).filter(t => uses[t] === 1));
console.log("unused clues:", [...known].filter(t => !uses[t]));
