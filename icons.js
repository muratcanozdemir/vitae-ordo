/* Picture clues: a colour palette and drawn symbols, keyed by group.tag.
   A clue with no entry here is shown as a word. */
const SWATCHES = {
  "bloom.white": "#ffffff", "bloom.yellow": "#ffd21f", "bloom.red": "#e0332b", "bloom.pink": "#ff8fc0",
  "bloom.purple": "#8e4ec6", "bloom.blue": "#2f74e0", "bloom.green": "#6fbf3b", "bloom.none": "none",
  "colour.black": "#222222", "colour.brown": "#8a5a33", "colour.red": "#e0332b", "colour.orange": "#f5871f",
  "colour.yellow": "#ffd21f", "colour.green": "#6fbf3b", "colour.blue": "#2f74e0", "colour.white": "#ffffff"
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
    "makes.fluff": line("M24 24Q22 36 18 46", D) + [0, 45, 90, 135, 180, 225, 270, 315].map(a => `<g transform="rotate(${a} 24 20)">${line("M24 20V7M24 7l-3-4M24 7l3-4M24 7V2", "#7d8a96", 1.6)}</g>`).join("") + dot(24, 20, 4, B),
    "form.dome": fill("M6 36C6 6 42 6 42 36Z", R) + dot(24, 38, 5, "#222") + line("M24 14V36", "#222", 2) + dot(16, 27, 3, "#222") + dot(32, 27, 3, "#222"),
    "form.beetle": oval(24, 29, 12, 16, D) + dot(24, 11, 6, "#222") + line("M24 16V44", "#222", 2) + line("M13 22L5 17M12 30H4M14 38L7 44M35 22L43 17M36 30H44M34 38L41 44", "#222"),
    "form.butterfly": oval(14, 17, 12, 11, "#f5871f", 25) + oval(34, 17, 12, 11, "#f5871f", -25) + oval(15, 33, 9, 8, Y) + oval(33, 33, 9, 8, Y) + line("M24 12V40", "#222", 4) + line("M24 12L18 4M24 12L30 4", "#222", 2),
    "form.waist": oval(24, 35, 9, 11, Y) + line("M16 32h16M16 38h16", "#222") + line("M24 24V21", "#222", 2) + dot(24, 17, 6, "#222") + dot(24, 8, 4, "#222") + oval(12, 17, 9, 4, "#9cc9ee", 20) + oval(36, 17, 9, 4, "#9cc9ee", -20),
    "form.fly": oval(11, 30, 7, 14, "#9cc9ee", 35) + oval(37, 30, 7, 14, "#9cc9ee", -35) + oval(24, 30, 7, 13, "#555") + dot(17, 13, 8, R) + dot(31, 13, 8, R),
    "form.hopper": ground + oval(21, 29, 15, 6, G, -8) + dot(36, 24, 6, G) + line("M22 30L10 12L5 42", D) + line("M29 33L32 42M37 29L42 42", D, 2.5) + line("M38 19L45 8", D, 2),
    "form.long": line("M24 10V46", B, 5) + dot(24, 9, 5, B) + line("M24 18L10 10M24 18L38 10M24 27L8 30M24 27L40 30M24 35L12 45M24 35L36 45", B, 2),
    "form.shield": fill("M10 14H38L42 24L24 45L6 24Z", G) + fill("M16 6h16v8H16z", D) + line("M24 14V44M10 16L24 28L38 16", D, 2),
    "form.grub": ground + [9, 17, 25, 33].map((x, i) => dot(x, i % 2 ? 31 : 35, 7, "#8fce5c")).join("") + dot(39, 29, 7, G) + dot(41, 27, 1.8, "#222"),
    "wings.clear": oval(14, 22, 13, 7, "#d6ecfb", 20) + oval(34, 22, 13, 7, "#d6ecfb", -20) + line("M5 19L23 26M43 19L25 26", "#5b8db8", 1.5) + line("M24 16V40", "#222", 4),
    "wings.colour": oval(13, 18, 11, 12, P) + oval(35, 18, 11, 12, P) + oval(16, 35, 8, 8, "#f5871f") + oval(32, 35, 8, 8, "#f5871f") + dot(12, 17, 4, Y) + dot(36, 17, 4, Y) + line("M24 12V42", "#222", 4),
    "wings.cover": fill("M22 10C4 14 4 38 18 45Z", R) + fill("M26 10C44 14 44 38 30 45Z", R) + oval(24, 29, 5, 16, "#c9d6e0") + dot(24, 9, 5, "#222"),
    "wings.none": oval(24, 34, 8, 10, B) + dot(24, 21, 6, B) + dot(24, 11, 5, B) + line("M18 21L9 16M18 28H8M19 36L10 43M30 21L39 16M30 28H40M29 36L38 43", B, 2),
    "extra.feelers": dot(24, 36, 9, B) + line("M20 29C16 14 8 6 3 12M28 29C32 14 40 6 45 12", "#222", 2.5),
    "extra.jaws": dot(24, 33, 11, "#555") + line("M17 25C8 18 10 6 20 6M31 25C40 18 38 6 28 6", B, 4),
    "extra.horn": oval(24, 34, 14, 10, B) + fill("M20 26C18 14 24 5 34 3C27 10 29 18 29 26Z", "#222"),
    "extra.snout": oval(30, 31, 13, 11, B) + dot(19, 24, 7, B) + line("M15 25Q6 28 5 42", "#222", 3.5) + dot(19, 22, 2, "#fff"),
    "extra.tongue": dot(30, 16, 10, "#555") + dot(34, 13, 3, "#fff") + line("M23 23C10 30 8 44 19 43C27 42 25 33 19 35", R),
    "extra.tail": oval(24, 17, 9, 13, B) + line("M20 29L12 45M24 30V46M28 29L36 45", "#222", 2.5)
  };
  return Object.fromEntries(Object.entries(icons).map(([tag, body]) => [tag, svg(body)]));
})();
