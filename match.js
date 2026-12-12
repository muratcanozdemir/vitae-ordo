/* Which animals or plants fit the clues a child picked. A picture appears only on a strong fit. */
function matchAnimals(animals, picks) {
  const scored = animals.map(a => {
    const tags = a[3].split(" ");
    return { id: a[0], name: a[1], tags, missed: picks.filter(p => !tags.includes(p)) };
  });
  const exact = scored.filter(s => !s.missed.length);
  if (!picks.length) return { state: "empty", list: scored };
  if (exact.length === 1 && picks.length >= 2) return { state: "found", list: exact };
  // Look-alikes: one of them has no clue left that would set it apart from the others.
  const alike = picks.length >= 2 && exact.some(x => x.tags.every(t => exact.every(y => y.tags.includes(t))));
  if (alike) return { state: "alike", list: exact };
  if (exact.length) return { state: "several", list: exact };
  const fewest = Math.min(...scored.map(s => s.missed.length));
  return { state: "none", list: scored.filter(s => s.missed.length === fewest) };
}
if (typeof module !== "undefined") module.exports = { matchAnimals };
