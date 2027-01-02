// What does a child get from picking clues freely, not from our animal descriptions?
const data = require({ plants: "../plants.js", insects: "../insects.js", dinosaurs: "../dinosaurs.js" }[process.argv[2]] ?? "../data.js");
const GROUPS = data.GROUPS ?? data.PLANT_GROUPS ?? data.INSECT_GROUPS ?? data.DINO_GROUPS, ANIMALS = data.ANIMALS ?? data.PLANTS ?? data.INSECTS ?? data.DINOSAURS;
const { matchAnimals } = require("../match.js");
const clues = GROUPS.flatMap(([g, , t]) => Object.keys(t).map(k => `${g}.${k}`));
const label = c => { const [g, k] = c.split("."); return GROUPS.find(x => x[0] === g)[2][k]; };
const group = c => c.split(".")[0];
const pct = (n, d) => `${(100 * n / d).toFixed(1)}%`;

// 1. Every combination of 1, 2 and 3 clues
function* combos(k, start = 0, acc = []) {
  if (acc.length === k) return yield acc;
  for (let i = start; i < clues.length; i++) yield* combos(k, i + 1, [...acc, clues[i]]);
}
console.log("Every combination          found  several  no animal");
for (const k of [1, 2, 3]) {
  const n = { found: 0, several: 0, none: 0 }; let all = 0;
  for (const c of combos(k)) { n[matchAnimals(ANIMALS, c).state]++; all++; }
  console.log(`${k} clue(s), ${all} combos`.padEnd(27), ...["found", "several", "none"].map(s => pct(n[s], all).padStart(7)));
}

// 2. A child answering different questions at random (seeded, so results repeat)
let seed = 1;
const rand = n => (seed = (seed * 48271) % 2147483647) % n;
console.log("\nRandom, one per question   found  several  no animal");
for (let k = 2; k <= 6; k++) {
  const n = { found: 0, several: 0, none: 0 }, trials = 20000;
  for (let i = 0; i < trials; i++) {
    const left = GROUPS.map(g => g[0]), picks = [];
    while (picks.length < k) {
      const g = left.splice(rand(left.length), 1)[0];
      const own = clues.filter(c => group(c) === g);
      picks.push(own[rand(own.length)]);
    }
    n[matchAnimals(ANIMALS, picks).state]++;
  }
  console.log(`${k} answers`.padEnd(27), ...["found", "several", "none"].map(s => pct(n[s], trials).padStart(7)));
}

// 3. Pairs that sound natural but lead nowhere
const dead = [];
for (const c of combos(2))
  if (group(c[0]) !== group(c[1]) && matchAnimals(ANIMALS, c).state === "none")
    dead.push({ c, weight: c.reduce((w, x) => w * matchAnimals(ANIMALS, [x]).list.length, 1) });
console.log(`\n${dead.length} two-clue pairs from different questions match nothing. Most likely to be tried:`);
for (const d of dead.sort((a, b) => b.weight - a.weight).slice(0, 12)) console.log(" ", d.c.map(label).join(" + "));

// 4. What if clues that lead nowhere were dimmed, and the child tapped only the others?
const taps = {}, seen = new Set(), games = 20000;
let stuck = 0;
for (let i = 0; i < games; i++) {
  const picks = [];
  let r = matchAnimals(ANIMALS, picks);
  while (r.state !== "found") {
    const live = clues.filter(c => !picks.includes(c) && r.list.some(a => a.tags.includes(c)));
    if (!live.length) { stuck++; break; }
    picks.push(live[rand(live.length)]);
    r = matchAnimals(ANIMALS, picks);
  }
  if (r.state === "found") { seen.add(r.list[0].id); taps[picks.length] = (taps[picks.length] || 0) + 1; }
}
console.log(`\nIf dead-end clues were dimmed (${games} random games):`);
console.log(`  stuck: ${stuck}, animals reached: ${seen.size} of ${ANIMALS.length}`);
console.log("  taps to a match:", Object.entries(taps).map(([k, v]) => `${k}: ${pct(v, games)}`).join(", "));
