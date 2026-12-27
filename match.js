/* Which animals or plants fit the clues a child picked. A picture appears only on a strong fit. */
function matchAnimals(animals, picks) {
  var scored = animals.map(function (a) {
    var tags = a[3].split(" ");
    return { id: a[0], name: a[1], tags, missed: picks.filter(function (p) { return !tags.includes(p); }) };
  });
  var exact = scored.filter(function (s) { return !s.missed.length; });
  if (!picks.length) return { state: "empty", list: scored };
  if (exact.length === 1 && picks.length >= 2) return { state: "found", list: exact };
  // Look-alikes: one of them has no clue left that would set it apart from the others.
  var alike = picks.length >= 2 && exact.some(function (x) { return x.tags.every(function (t) { return exact.every(function (y) { return y.tags.includes(t); }); }); });
  if (alike) return { state: "alike", list: exact };
  if (exact.length) return { state: "several", list: exact };
  var fewest = Math.min.apply(null, scored.map(function (s) { return s.missed.length; }));
  return { state: "none", list: scored.filter(function (s) { return s.missed.length === fewest; }) };
}
if (typeof module !== "undefined") module.exports = { matchAnimals };
