/* Picture clues: a colour palette and drawn symbols, keyed by group.tag.
   A clue with no entry here is shown as a word. */
const SWATCHES = {
  "bloom.white": "#ffffff", "bloom.yellow": "#ffd21f", "bloom.red": "#e0332b", "bloom.pink": "#ff8fc0",
  "bloom.purple": "#8e4ec6", "bloom.blue": "#2f74e0", "bloom.green": "#6fbf3b", "bloom.none": "none"
};

const ICONS = (() => {
  const G = "#4f9d4a", D = "#2f6b33", B = "#96643a", L = "#c99a62", R = "#d63b34", P = "#5a4bb5", Y = "#f2b632";
  const svg = body => `<svg viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`;
  const dot = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const oval = (x, y, rx, ry, fill, turn = 0) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${turn} ${x} ${y})"/>`;
  const fill = (d, colour) => `<path d="${d}" fill="${colour}"/>`;
  const line = (d, colour, width = 3) => `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const ground = line("M6 44H42", B);
  const icons = {
    "shape.tree": ground + fill("M21 44V26h6v18z", B) + dot(24, 17, 13, G) + dot(14, 23, 8, G) + dot(34, 23, 8, G),
    "shape.bush": ground + dot(15, 33, 10, G) + dot(33, 33, 10, G) + dot(24, 27, 12, G) + fill("M10 33h28v10H10z", G),
    "shape.stem": ground + line("M24 44V14", D) + oval(17, 31, 8, 4, G, 30) + oval(31, 25, 8, 4, G, -30) + dot(24, 11, 7, Y),
    "shape.climb": line("M12 4V44", B, 4) + line("M12 44C30 38 6 28 18 22S30 12 40 8", D) + oval(26, 35, 6, 4, G, -20) + oval(29, 20, 6, 4, G, 25) + oval(36, 13, 5, 3, G, -30),
    "shape.grass": ground + line("M16 44Q15 24 7 14M22 44Q21 20 18 6M27 44Q28 22 33 8M32 44Q34 28 42 20", G),
    "shape.rosette": [0, 60, 120, 180, 240, 300].map(a => `<ellipse cx="24" cy="12" rx="6" ry="12" fill="${a % 120 ? D : G}" transform="rotate(${a} 24 24)"/>`).join("") + dot(24, 24, 4, Y),
    "shape.column": ground + line("M24 42V12", G, 12) + line("M24 30H13V20M24 26H35V15", G, 7) + line("M22 14v1M26 21v1M22 29v1M26 36v1", "#fff", 2),
    "shape.floats": fill("M2 32h44v12H2z", "#9cc9ee") + oval(14, 34, 11, 5, G) + oval(34, 37, 10, 4, D) + oval(27, 27, 4, 8, "#ff8fc0") + oval(21, 28, 4, 7, "#ff8fc0", -35) + oval(33, 28, 4, 7, "#ff8fc0", 35),
    "leaf.broad": fill("M24 4C42 14 42 32 24 40C6 32 6 14 24 4Z", G) + line("M24 12V45", D),
    "leaf.needle": line("M24 46V6", B) + line("M24 14L12 5M24 14L36 5M24 23L10 13M24 23L38 13M24 32L10 22M24 32L38 22M24 41L12 32M24 41L36 32", D, 2.5),
    "leaf.narrow": fill("M38 4C28 16 20 30 16 44C28 34 36 20 38 4Z", G) + line("M36 8L15 46", D, 2),
    "leaf.lobed": fill("M24 4C32 6 27 13 34 13S45 21 36 23C43 27 39 36 30 32C32 39 27 42 24 40C21 42 16 39 18 32C9 36 5 27 12 23C3 21 7 13 14 13S16 6 24 4Z", G) + line("M24 11V46", D),
    "leaf.split": line("M24 46V8", D) + [12, 22, 32].map(y => oval(15, y + 2, 9, 4, G, 30) + oval(33, y + 2, 9, 4, G, -30)).join("") + oval(24, 8, 4, 7, G),
    "leaf.giant": fill("M25 1C51 9 51 40 25 44C-1 40-1 9 25 1Z", G) + line("M25 6V48M25 18L10 12M25 18L40 12M25 28L7 24M25 28L43 24M25 37L12 35M25 37L38 35", D, 2),
    "leaf.spines": oval(24, 27, 13, 18, G) + line("M11 20L4 17M11 33L4 36M37 20L44 17M37 33L44 36M24 9V2M15 13L10 7M33 13L38 7", B, 2.5) + line("M20 20v1M29 26v1M20 33v1", "#fff", 2.5),
    "makes.cone": fill("M24 3C36 10 40 25 36 35S28 46 24 46S16 45 12 35S12 10 24 3Z", B) + line("M18 12q6 6 12 0M14 21q5 6 10 0q5 6 10 0M13 30q6 6 11 0q5 6 11 0M18 38q6 6 12 0", L, 2.5),
    "makes.berry": line("M14 29Q18 14 30 7M33 27Q34 16 30 7M24 37Q23 20 30 7", D, 2) + oval(37, 9, 8, 4, G, 20) + dot(13, 32, 8, R) + dot(34, 31, 8, R) + dot(23, 39, 8, R) + dot(10, 29, 2, "#fff") + dot(31, 28, 2, "#fff") + dot(20, 36, 2, "#fff"),
    "makes.pod": fill("M4 15C14 40 34 42 45 17C34 27 17 27 4 15Z", G) + [13, 21, 29, 37].map((x, i) => dot(x, i % 3 ? 29 : 25, 4.5, "#a9d65c")).join("") + line("M4 15L2 9", D),
    "makes.nut": fill("M11 20C11 36 19 41 24 46C29 41 37 36 37 20Z", L) + fill("M7 21C7 9 17 8 24 8S41 9 41 21Z", B) + line("M24 8Q24 3 29 2", B),
    "makes.bulb": line("M24 17Q22 8 16 3M24 17Q27 9 33 4", G) + fill("M24 14C27 22 40 24 40 33S31 42 24 42S8 42 8 33S21 22 24 14Z", "#d9a066") + line("M24 18C16 28 16 34 20 41M24 18C32 28 32 34 28 41", B, 2) + line("M18 42l-2 5M24 42v5M30 42l2 5", B, 2),
    "makes.juicy": dot(17, 29, 14, R) + dot(31, 29, 14, R) + line("M24 18Q23 9 28 4", B) + oval(33, 9, 7, 4, G, -20) + oval(13, 24, 3, 5, "#fff", 35),
    "makes.fluff": line("M24 24Q22 36 18 46", D) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a} 24 20)">${line("M24 20V7M24 7l-3-4M24 7l3-4M24 7V2", "#7d8a96", 1.6)}</g>`).join("") + dot(24, 20, 4, B)
  };
  return Object.fromEntries(Object.entries(icons).map(([tag, body]) => [tag, svg(body)]));
})();
