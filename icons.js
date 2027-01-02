/* Picture clues: a colour palette and drawn symbols, keyed by group.tag.
   A clue with no entry here is shown as a word. */
/* Animals have their own drawings; plants and insects share one set; dinosaur keys start with "dinosaurs:". */
var SWATCHES = {
  "bloom.white": "#ffffff", "bloom.yellow": "#ffd21f", "bloom.red": "#e0332b", "bloom.pink": "#ff8fc0",
  "bloom.purple": "#8e4ec6", "bloom.blue": "#2f74e0", "bloom.green": "#6fbf3b", "bloom.none": "none",
  "colour.black": "#222222", "colour.brown": "#8a5a33", "colour.red": "#e0332b", "colour.orange": "#f5871f",
  "colour.yellow": "#ffd21f", "colour.green": "#6fbf3b", "colour.blue": "#2f74e0", "colour.white": "#ffffff"
};

var BOTH_ICONS = (function () {
  var G = "#4f9d4a", D = "#2f6b33", B = "#96643a", L = "#c99a62", R = "#d63b34", P = "#5a4bb5", Y = "#f2b632";
  var svg = function (body) { return `<svg viewBox="0 0 48 48" aria-hidden="true">${body}</svg>`; };
  var dot = function (x, y, r, fill) { return `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`; };
  var oval = function (x, y, rx, ry, fill, turn) { if (turn === undefined) turn = 0; return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" transform="rotate(${turn} ${x} ${y})"/>`; };
  var fill = function (d, colour) { return `<path d="${d}" fill="${colour}"/>`; };
  var line = function (d, colour, width) { if (width === undefined) width = 3; return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  var ground = line("M6 44H42", B);
  var icons = {
    "shape.tree": ground + fill("M21 44V26h6v18z", B) + dot(24, 17, 13, G) + dot(14, 23, 8, G) + dot(34, 23, 8, G),
    "shape.bush": ground + dot(15, 33, 10, G) + dot(33, 33, 10, G) + dot(24, 27, 12, G) + fill("M10 33h28v10H10z", G),
    "shape.stem": ground + line("M24 44V14", D) + oval(17, 31, 8, 4, G, 30) + oval(31, 25, 8, 4, G, -30) + dot(24, 11, 7, Y),
    "shape.climb": line("M12 4V44", B, 4) + line("M12 44C30 38 6 28 18 22S30 12 40 8", D) + oval(26, 35, 6, 4, G, -20) + oval(29, 20, 6, 4, G, 25) + oval(36, 13, 5, 3, G, -30),
    "shape.grass": ground + line("M16 44Q15 24 7 14M22 44Q21 20 18 6M27 44Q28 22 33 8M32 44Q34 28 42 20", G),
    "shape.rosette": [0, 60, 120, 180, 240, 300].map(function (a) { return `<ellipse cx="24" cy="12" rx="6" ry="12" fill="${a % 120 ? D : G}" transform="rotate(${a} 24 24)"/>`; }).join("") + dot(24, 24, 4, Y),
    "shape.column": ground + line("M24 42V12", G, 12) + line("M24 30H13V20M24 26H35V15", G, 7) + line("M22 14v1M26 21v1M22 29v1M26 36v1", "#fff", 2),
    "shape.floats": fill("M2 32h44v12H2z", "#9cc9ee") + oval(14, 34, 11, 5, G) + oval(34, 37, 10, 4, D) + oval(27, 27, 4, 8, "#ff8fc0") + oval(21, 28, 4, 7, "#ff8fc0", -35) + oval(33, 28, 4, 7, "#ff8fc0", 35),
    "leaf.broad": fill("M24 4C42 14 42 32 24 40C6 32 6 14 24 4Z", G) + line("M24 12V45", D),
    "leaf.needle": line("M24 46V6", B) + line("M24 14L12 5M24 14L36 5M24 23L10 13M24 23L38 13M24 32L10 22M24 32L38 22M24 41L12 32M24 41L36 32", D, 2.5),
    "leaf.narrow": fill("M38 4C28 16 20 30 16 44C28 34 36 20 38 4Z", G) + line("M36 8L15 46", D, 2),
    "leaf.lobed": fill("M24 4C32 6 27 13 34 13S45 21 36 23C43 27 39 36 30 32C32 39 27 42 24 40C21 42 16 39 18 32C9 36 5 27 12 23C3 21 7 13 14 13S16 6 24 4Z", G) + line("M24 11V46", D),
    "leaf.split": line("M24 46V8", D) + [12, 22, 32].map(function (y) { return oval(15, y + 2, 9, 4, G, 30) + oval(33, y + 2, 9, 4, G, -30); }).join("") + oval(24, 8, 4, 7, G),
    "leaf.giant": fill("M25 1C51 9 51 40 25 44C-1 40-1 9 25 1Z", G) + line("M25 6V48M25 18L10 12M25 18L40 12M25 28L7 24M25 28L43 24M25 37L12 35M25 37L38 35", D, 2),
    "makes.cone": fill("M24 3C36 10 40 25 36 35S28 46 24 46S16 45 12 35S12 10 24 3Z", B) + line("M18 12q6 6 12 0M14 21q5 6 10 0q5 6 10 0M13 30q6 6 11 0q5 6 11 0M18 38q6 6 12 0", L, 2.5),
    "makes.berry": line("M14 29Q18 14 30 7M33 27Q34 16 30 7M24 37Q23 20 30 7", D, 2) + oval(37, 9, 8, 4, G, 20) + dot(13, 32, 8, R) + dot(34, 31, 8, R) + dot(23, 39, 8, R) + dot(10, 29, 2, "#fff") + dot(31, 28, 2, "#fff") + dot(20, 36, 2, "#fff"),
    "makes.pod": fill("M4 15C14 40 34 42 45 17C34 27 17 27 4 15Z", G) + [13, 21, 29, 37].map(function (x, i) { return dot(x, i % 3 ? 29 : 25, 4.5, "#a9d65c"); }).join("") + line("M4 15L2 9", D),
    "makes.bulb": line("M24 17Q22 8 16 3M24 17Q27 9 33 4", G) + fill("M24 14C27 22 40 24 40 33S31 42 24 42S8 42 8 33S21 22 24 14Z", "#d9a066") + line("M24 18C16 28 16 34 20 41M24 18C32 28 32 34 28 41", B, 2) + line("M18 42l-2 5M24 42v5M30 42l2 5", B, 2),
    "makes.fluff": line("M24 24Q22 36 18 46", D) + [0, 45, 90, 135, 180, 225, 270, 315].map(function (a) { return `<g transform="rotate(${a} 24 20)">${line("M24 20V7M24 7l-3-4M24 7l3-4M24 7V2", "#7d8a96", 1.6)}</g>`; }).join("") + dot(24, 20, 4, B),
    "form.dome": fill("M6 36C6 6 42 6 42 36Z", R) + dot(24, 38, 5, "#222") + line("M24 14V36", "#222", 2) + dot(16, 27, 3, "#222") + dot(32, 27, 3, "#222"),
    "form.beetle": oval(24, 29, 12, 16, D) + dot(24, 11, 6, "#222") + line("M24 16V44", "#222", 2) + line("M13 22L5 17M12 30H4M14 38L7 44M35 22L43 17M36 30H44M34 38L41 44", "#222"),
    "form.butterfly": oval(14, 17, 12, 11, "#f5871f", 25) + oval(34, 17, 12, 11, "#f5871f", -25) + oval(15, 33, 9, 8, Y) + oval(33, 33, 9, 8, Y) + line("M24 12V40", "#222", 4) + line("M24 12L18 4M24 12L30 4", "#222", 2),
    "form.waist": oval(24, 35, 9, 11, Y) + line("M16 32h16M16 38h16", "#222") + line("M24 24V21", "#222", 2) + dot(24, 17, 6, "#222") + dot(24, 8, 4, "#222") + oval(12, 17, 9, 4, "#9cc9ee", 20) + oval(36, 17, 9, 4, "#9cc9ee", -20),
    "form.fly": oval(11, 30, 7, 14, "#9cc9ee", 35) + oval(37, 30, 7, 14, "#9cc9ee", -35) + oval(24, 30, 7, 13, "#555") + dot(17, 13, 8, R) + dot(31, 13, 8, R),
    "form.hopper": ground + oval(21, 29, 15, 6, G, -8) + dot(36, 24, 6, G) + line("M22 30L10 12L5 42", D) + line("M29 33L32 42M37 29L42 42", D, 2.5) + line("M38 19L45 8", D, 2),
    "form.long": line("M24 10V46", B, 5) + dot(24, 9, 5, B) + line("M24 18L10 10M24 18L38 10M24 27L8 30M24 27L40 30M24 35L12 45M24 35L36 45", B, 2),
    "form.shield": fill("M10 14H38L42 24L24 45L6 24Z", G) + fill("M16 6h16v8H16z", D) + line("M24 14V44M10 16L24 28L38 16", D, 2),
    "form.spider": line("M18 24L9 16L4 24M18 28L7 26L3 36M19 32L10 35L8 44M21 34L17 41L17 46M30 24L39 16L44 24M30 28L41 26L45 36M29 32L38 35L40 44M27 34L31 41L31 46", "#222", 2.5) + oval(24, 31, 9, 10, "#555") + dot(24, 17, 7, "#555") + dot(21, 15, 2, "#fff") + dot(27, 15, 2, "#fff"),
    "form.legs": line("M10 31L7 40M17 33L15 42M24 33V43M31 33L33 42M38 31L41 40M10 23L7 16M17 21L15 12M24 21V11M31 21L33 12", B, 2.5) + [10, 17, 24, 31].map(function (x) { return dot(x, 27, 7, L); }).join("") + dot(39, 27, 7, B) + line("M41 21L44 14M44 24L47 19", B, 2) + dot(41, 25, 1.8, "#222"),
    "form.shell": fill("M4 44q4-10 16-8h18q2-14 8-14v18q0 4-6 4z", "#8fce5c") + dot(22, 26, 15, B) + line("M22 26q5 0 4 5t-9 2t-3-12t13-6t9 12", L, 3) + line("M40 25L37 14M44 24L46 13", "#6fbf3b", 2) + dot(37, 13, 2.5, "#222") + dot(46, 12, 2, "#222"),
    "form.grub": ground + [9, 17, 25, 33].map(function (x, i) { return dot(x, i % 2 ? 31 : 35, 7, "#8fce5c"); }).join("") + dot(39, 29, 7, G) + dot(41, 27, 1.8, "#222"),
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

  /* Animals share some tags with insects (size, home, food), so they keep their own set. */
  var K = "#222", W = "#fff", S = "#9cc9ee", E = "#8a95a3", O = "#f5871f", N = "#ff8fc0";
  var eye = function (x, y, r) { if (r === undefined) r = 2; return dot(x, y, r, K); };
  var paw = function (x, y, c) { return oval(x, y + 5, 7, 6, c) + dot(x - 8, y - 2, 3, c) + dot(x - 3, y - 7, 3, c) + dot(x + 4, y - 7, 3, c) + dot(x + 9, y - 2, 3, c); };
  var fish = function (x, y, c, k) { if (k === undefined) k = 1; return `<g transform="translate(${x} ${y}) scale(${k})">${fill("M-12 0Q-2-12 12 0Q-2 12-12 0ZM-10 0L-20-9V9Z", c)}${dot(6, -2, 2, K)}</g>`; };
  var bug = function (x, y) { return oval(x, y, 8, 11, R) + dot(x, y - 12, 5, K) + line(`M${x} ${y - 9}v19`, K, 2) + dot(x - 4, y - 2, 2, K) + dot(x + 4, y + 3, 2, K); };
  var water = fill("M2 30Q8 25 14 30T26 30T38 30T46 29V46H2Z", S);
  var cat = function (x, y, k) { return `<g transform="translate(${x} ${y}) scale(${k})">${fill("M-9-4V-18L-2-11H2L9-18V-4Z", O)}${dot(0, -5, 9, O)}${oval(0, 10, 10, 11, O)}${line("M9 18Q19 16 16 5", O, 4)}${eye(-3, -6, 1.5)}${eye(3, -6, 1.5)}</g>`; };
  var person = function (x, y, k) { return `<g transform="translate(${x} ${y}) scale(${k})">${dot(0, -14, 6, L)}${line("M0-7V8M0 8L-6 20M0 8L6 20M-9 3L0-4L9 3", P, 4)}</g>`; };
  var rays = function (c) { return line("M24 3v7M24 38v7M3 24h7M38 24h7M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5", c); };
  var animals = {
    "body.four": oval(22, 24, 15, 10, L) + dot(37, 16, 8, L) + eye(39, 15) + line("M12 30v13M19 32v11M27 32v11M33 29v14", B, 4) + line("M8 22Q2 18 4 12", B),
    "body.two": oval(23, 23, 11, 14, Y) + dot(31, 11, 8, Y) + eye(33, 9) + fill("M38 10l8 3-8 4Z", O) + line("M19 36v8h-4M28 36v8h4", O),
    "body.many": line("M16 22L6 14L2 22M15 28L5 28L2 38M19 32L10 38L10 45M32 22L42 14L46 22M33 28L43 28L46 38M29 32L38 38L38 45", K, 2.5) + oval(24, 27, 11, 10, B) + eye(20, 23) + eye(28, 23),
    "body.arms": line("M14 26Q3 28 7 40M20 30Q12 36 18 45M28 30Q36 36 30 45M34 26Q45 28 41 40", N, 5) + oval(24, 17, 14, 15, N) + eye(19, 18) + eye(29, 18),
    "body.fish": fish(29, 24, O, 1.35),
    "body.long": line("M6 40Q14 28 22 36T36 32Q42 24 35 16", G, 7) + dot(34, 14, 7, G) + eye(36, 12) + line("M38 9l5-5", R, 2),
    "body.round": dot(24, 24, 18, "#e8b04a") + eye(18, 20, 2.5) + eye(30, 20, 2.5) + line("M18 30q6 5 12 0", K, 2.5),
    "body.flat": fill("M24 6Q32 18 46 22Q34 32 24 34Q14 32 2 22Q16 18 24 6Z", E) + line("M24 33Q24 42 34 46", E) + eye(20, 16) + eye(28, 16),
    "body.tree": line("M24 45V24M24 34L11 22V9M11 22L4 17M24 28L37 18V6M37 18L44 13M24 24V8M24 16L18 9", "#e8615a", 4),
    "body.star": fill("M24 3L30 17L45 19L34 29L37 44L24 36L11 44L14 29L3 19L18 17Z", O) + eye(20, 23) + eye(28, 23),
    "size.tiny": fill("M22 44C6 30 10 12 34 6C46 26 38 40 22 44Z", "#bfe3a8") + bug(25, 28).replace(/^/, '<g transform="translate(12.5 14) scale(.5)">') + "</g>",
    "size.small": cat(24, 24, 1.05) + ground,
    "size.medium": person(24, 24, 1.05) + ground,
    "size.big": oval(30, 22, 15, 13, E) + dot(17, 18, 9, E) + line("M12 20Q6 26 10 36", E, 4) + line("M24 30v13M38 29v14", E, 6) + eye(15, 16, 1.5) + person(7, 34, 0.48) + ground,
    "skin.fur": fill("M6 30L4 20L12 22L11 10L20 17L24 4L29 17L38 10L36 22L45 20L41 31L45 38L35 37L32 45L24 39L16 45L13 37L3 39Z", "#c98a4a") + line("M16 24l3 8M24 20v10M32 24l-3 8", B, 2.5),
    "skin.feathers": fill("M40 4C18 8 8 24 12 36L22 38C36 32 44 18 40 4Z", "#4aa3d6") + line("M36 8L8 45M20 30l-7-4M26 23l-7-5M24 33l10-2M30 24l9-3", "#1f5f86", 2.5),
    "skin.scales": [[14, 8], [34, 8], [4, 19], [24, 19], [44, 19], [14, 30], [34, 30], [24, 41]].map(function (_0) { var x = _0[0], y = _0[1]; return `<path d="M${x - 10} ${y - 5}a10 12 0 0 0 20 0Z" fill="${G}" stroke="${D}" stroke-width="2"/>`; }).join(""),
    "skin.shell": fill("M4 36C4 2 44 2 44 36Z", "#7a9a3a") + line("M17 16h14l6 10-6 10H17l-6-10ZM17 16l-5-4M31 16l5-4M11 26H5M37 26h6", D, 2) + fill("M4 36h40v5H4Z", L),
    "skin.smooth": fill("M24 4C34 18 40 24 40 31A16 14 0 0 1 8 31C8 24 14 18 24 4Z", "#63b7a8") + oval(17, 28, 3, 7, W, 25),
    "skin.spikes": line("M24 24L24 2M24 24L40 7M24 24L46 22M24 24L43 39M24 24L8 7M24 24L2 22M24 24L5 39M24 24L14 4M24 24L34 4", B) + oval(24, 30, 15, 12, L) + eye(19, 28) + eye(29, 28) + dot(24, 34, 2.5, K),
    "home.sea": water + line("M6 39q5-4 10 0t10 0", W, 2) + dot(35, 12, 8, Y),
    "home.fresh": oval(24, 34, 22, 11, S) + oval(17, 34, 8, 4, G) + line("M37 32V10M42 34V18", D, 2) + oval(37, 13, 3, 7, B) + oval(42, 21, 2.5, 5, B),
    "home.forest": ground + fill("M13 5L25 37H1Z", D) + fill("M34 11L46 38H22Z", G) + line("M13 37v7M34 38v6", B, 4),
    "home.grass": dot(36, 11, 7, Y) + fill("M2 34Q24 22 46 34V45H2Z", "#8fce5c") + line("M10 36l-3-9M11 36l2-11M28 34l-2-9M29 34l4-10M39 39l1-9", D, 2),
    "home.desert": dot(37, 10, 7, O) + fill("M2 35Q14 26 26 35T46 33V45H2Z", "#e8c478") + line("M16 36V13M16 28H9V20M16 24h7v-8", G, 5),
    "home.ice": fill("M2 36L14 12L22 25L30 8L46 36Z", "#cfe8f8") + fill("M14 12l5 8h-9ZM30 8l6 11H24Z", W) + fill("M2 36h44v9H2Z", S) + line("M38 3v8M34 7h8", "#5b8db8", 2),
    "home.soil": fill("M2 16h44v30H2Z", B) + line("M2 16h44M10 15l-2-7M11 15l3-9M36 15l-2-8", G) + oval(27, 31, 13, 8, "#3b271a") + dot(24, 31, 5, E) + dot(31, 31, 2, N) + eye(27, 29, 1),
    "move.walk": paw(14, 30, B) + paw(33, 13, B),
    "move.run": line("M3 14h13M2 24h10M5 34h11", E) + dot(34, 9, 5, B) + line("M31 17L26 29L34 35L32 45M26 29L20 39H12M31 18L22 17L18 23M31 18L36 26L44 24", B, 4),
    "move.swim": fish(27, 17, O) + line("M4 34q5-5 10 0t10 0t10 0t10 0M8 43q5-5 10 0t10 0t10 0", "#2f74e0"),
    "move.fly": fill("M24 26C18 10 8 8 2 12Q6 16 5 20Q9 20 10 25Q14 24 17 30ZM24 26C30 10 40 8 46 12Q42 16 43 20Q39 20 38 25Q34 24 31 30Z", "#5b8db8") + oval(24, 29, 6, 9, K) + dot(24, 20, 4.5, K),
    "move.hop": ground + line("M5 42Q13 8 22 38Q31 4 42 34", E, 2.5) + oval(36, 29, 9, 7, G) + dot(40, 22, 4, G) + eye(41, 21, 1.5),
    "move.climb": line("M32 2V46", B, 7) + oval(20, 25, 7, 11, O) + dot(22, 12, 6, O) + line("M23 20L32 15M22 30L32 34M17 34L27 42", O) + line("M15 32Q4 38 9 45", O) + eye(24, 11, 1.5),
    "move.dig": fill("M2 44Q12 22 24 44Z", B) + line("M29 25L43 9", L, 5) + fill("M20 28l10-9 7 8q-6 10-17 10Z", E) + dot(9, 22, 3, B) + dot(17, 15, 2, B) + ground,
    "move.slither": line("M4 14q7-10 14 0t14 0t12 0M4 34q7-10 14 0t14 0", G, 6) + dot(36, 33, 6, G) + eye(38, 31, 1.5) + line("M41 35l5 2", R, 2),
    "move.still": fill("M8 38Q14 28 24 30Q36 26 42 38Z", E) + line("M24 30V14M24 22l-8-8M24 20l9-9", "#e8615a", 4) + ground,
    "move.drift": fill("M9 24C9-1 39-1 39 24Z", "#c79be8") + line("M13 25q-4 6 0 11t0 10M21 25q4 6 0 11t0 10M29 25q-4 6 0 11t0 10M36 25q4 6 0 11t0 10", P, 2) + eye(19, 16) + eye(29, 16),
    "food.plants": line("M24 45V24", D) + fill("M24 28C4 30 4 12 5 8C20 8 26 16 24 28ZM24 24C22 8 34 3 45 4C46 16 40 26 24 24Z", G) + line("M22 26L11 14M26 22L39 9", D, 2),
    "food.meat": line("M22 27L10 39", "#efe6d2", 7) + dot(7, 37, 4, "#efe6d2") + dot(12, 42, 4, "#efe6d2") + oval(29, 19, 16, 13, "#b5532f", -40) + oval(32, 15, 5, 3, "#e08a5f", -40),
    "food.fish": fish(29, 24, "#5b8db8", 1.35),
    "food.bugs": bug(24, 28) + line("M15 22L7 18M15 30H6M17 37l-7 6M33 22l8-4M33 30h9M31 37l7 6", K, 2.5),
    "food.nectar": [0, 72, 144, 216, 288].map(function (a) { return `<ellipse cx="24" cy="13" rx="8" ry="11" fill="${N}" transform="rotate(${a} 24 25)"/>`; }).join("") + dot(24, 25, 8, Y) + fill("M24 19q5 6 0 9q-5-3 0-9Z", O),
    "food.specks": fill("M3 6h42v36H3Z", "#cfe8f8") + [[11, 14, 3], [24, 11, 2], [36, 16, 3.5], [17, 26, 2], [30, 27, 3], [40, 33, 2], [10, 35, 2.5], [23, 37, 3]].map(function (_0) { var x = _0[0], y = _0[1], r = _0[2]; return dot(x, y, r, "#4f7d68"); }).join(""),
    "food.bamboo": line("M17 45V4M31 45V8", "#8cbf3f", 7) + line("M13 17h8M13 31h8M27 22h8M27 35h8", D, 2.5) + oval(41, 13, 7, 3, G, -30) + oval(7, 10, 7, 3, G, 30),
    "food.scraps": line("M8 24H38", E) + line("M15 14v20M22 13v22M29 15v18", E, 2.5) + fill("M38 24l8-10v20Z", E) + fill("M9 24Q3 24 3 18l10-4v20L3 30q0-6 6-6Z", E) + eye(8, 21, 1.5),
    "food.blood": fill("M24 3C36 20 40 26 40 31A16 15 0 0 1 8 31C8 26 12 20 24 3Z", R) + oval(17, 29, 3, 7, W, 25),
    "like.cute": fill("M24 43C-6 24 8 4 24 15C40 4 54 24 24 43Z", N) + eye(17, 22, 2.5) + eye(31, 22, 2.5) + line("M19 29q5 5 10 0", K, 2.5),
    "like.strong": line("M5 24H43", E, 5) + line("M11 11v26M37 11v26", K, 8) + line("M4 17v14M44 17v14", K, 5),
    "like.sleepy": fill("M22 8A18 18 0 1 0 40 34A15 15 0 0 1 22 8Z", Y) + line("M26 6h9l-9 10h9M38 20h7l-7 8h7", P),
    "power.venom": fill("M5 8Q24 2 43 8Q40 16 35 16L32 36L27 17H21L16 36L13 16Q8 16 5 8Z", W) + line("M5 8Q24 2 43 8Q40 16 35 16L32 36L27 17H21L16 36L13 16Q8 16 5 8Z", K, 2) + fill("M32 38q5 6 0 8q-5-2 0-8ZM16 38q5 6 0 8q-5-2 0-8Z", "#6fbf3b"),
    "power.hide": fill("M2 2h44v44H2Z", "#8fce5c") + oval(10, 10, 7, 5, D) + oval(38, 14, 6, 8, G) + oval(12, 37, 8, 6, G) + oval(36, 39, 9, 5, D) + oval(24, 25, 13, 9, G) + dot(19, 19, 5, W) + dot(30, 19, 5, W) + eye(19, 19) + eye(30, 19),
    "power.echo": oval(13, 26, 6, 9, K) + fill("M8 20L6 9L15 17ZM15 17L22 10L18 22Z", K) + line("M25 17q7 9 0 18M32 11q12 15 0 30M39 6q15 20 0 40", "#2f74e0"),
    "power.zap": fill("M28 2L8 27H21L17 46L40 18H26L34 2Z", Y) + line("M28 2L8 27H21L17 46L40 18H26L34 2Z", O, 2),
    "power.glow": rays(Y) + dot(24, 24, 11, "#ffe45c") + eye(20, 22) + eye(28, 22) + line("M20 28q4 3 8 0", K, 2),
    "power.regrow": line("M39 17A17 17 0 0 0 9 17M9 31A17 17 0 0 0 39 31", G, 4) + fill("M3 13l5 13 10-8ZM45 35l-5-13-10 8Z", G) + line("M24 17v14M17 24h14", D, 4),
    "power.trap": line("M24 2V46M2 24H46M8 8L40 40M40 8L8 40", E, 1.5) + line("M24 9L35 13L39 24L35 35L24 39L13 35L9 24L13 13ZM24 16L30 18L32 24L30 30L24 32L18 30L16 24L18 18Z", E, 1.5) + dot(24, 24, 5, K),
    "power.team": [[12, 15, O], [36, 15, "#2f74e0"], [24, 28, R]].map(function (_0) { var x = _0[0], y = _0[1], c = _0[2]; return dot(x, y, 7, c) + oval(x, y + 14, 10, 7, c) + eye(x - 2.5, y - 1, 1.3) + eye(x + 2.5, y - 1, 1.3); }).join(""),
    "power.night": fill("M2 2h44v44H2Z", "#2b2f66") + fill("M22 9A15 15 0 1 0 37 32A13 13 0 0 1 22 9Z", "#ffe45c") + dot(34, 11, 2, W) + dot(40, 22, 1.5, W) + dot(10, 9, 1.5, W),
    "power.change": oval(11, 37, 9, 5, "#8fce5c") + eye(15, 35, 1.3) + oval(30, 14, 8, 9, O, 25) + oval(42, 17, 6, 8, O, -25) + line("M36 9v17M36 9l-4-6M36 9l4-6", K, 2) + line("M10 27Q10 12 20 11M16 6l5 5-6 4", P),
    "power.tough": fill("M24 3L43 10Q43 35 24 45Q5 35 5 10Z", "#5b8db8") + fill("M24 9L37 14Q36 32 24 38Z", S) + line("M16 23l6 7 11-13", W, 4),
    "extra.trunk": oval(12, 19, 10, 14, "#b9c1cc") + oval(36, 19, 10, 14, "#b9c1cc") + dot(24, 19, 13, E) + line("M24 24Q22 46 36 40", E, 8) + eye(19, 17) + eye(29, 17),
    "extra.neck": line("M16 46L28 16", Y, 9) + oval(33, 13, 9, 7, Y) + line("M30 8l-2-6M36 8l1-6", B, 2.5) + eye(34, 11) + dot(19, 39, 2.5, B) + dot(23, 29, 2.5, B),
    "extra.mane": dot(24, 25, 21, "#b5652b") + dot(12, 10, 5, L) + dot(36, 10, 5, L) + dot(24, 26, 13, "#f0b954") + eye(19, 23) + eye(29, 23) + fill("M20 29h8l-4 5Z", K),
    "extra.horns": line("M18 24Q8 20 8 4M10 14L3 10M14 20L5 23M30 24Q40 20 40 4M38 14l7-4M34 20l9 3", B, 3.5) + oval(24, 33, 9, 12, L) + eye(20, 30) + eye(28, 30) + oval(24, 40, 4, 3, K),
    "extra.pincers": line("M16 46L20 30M34 46L30 30", R, 4) + fill("M20 32C2 30 2 10 14 3L13 17L20 8C28 16 28 28 20 32ZM30 32C48 30 48 10 36 3L37 17L30 8C22 16 22 28 30 32Z", R),
    "extra.beak": dot(19, 22, 15, "#4aa3d6") + fill("M28 14Q48 16 44 36Q38 26 28 28Z", Y) + dot(22, 18, 4, W) + eye(23, 18),
    "extra.tongue": dot(22, 19, 16, G) + dot(15, 7, 6, G) + dot(29, 7, 6, G) + eye(15, 7, 2.5) + eye(29, 7, 2.5) + line("M14 25q8 5 16 0", K, 2.5) + line("M24 28Q24 46 36 42Q42 37 36 35", N, 5),
    "extra.pouch": fill("M15 27L11 5L22 17ZM33 27L37 5L26 17Z", "#c98a4a") + dot(24, 24, 11, "#c98a4a") + eye(20, 22) + eye(28, 22) + oval(24, 28, 3, 2, K) + fill("M5 29Q24 37 43 29Q42 46 24 46T5 29Z", L) + line("M5 29Q24 37 43 29", B),
    "extra.ink": fill("M25 30q6-7 13-2q9 0 6 8q2 9-8 8q-7 5-11-2q-9-3 0-12Z", "#2b2f66") + oval(15, 15, 9, 12, N, -45) + line("M17 24l4 8M22 21l8 4M13 25l1 8", N) + eye(12, 13) + eye(18, 9),
    "extra.bigeyes": dot(13, 24, 12, Y) + dot(35, 24, 12, Y) + dot(14, 25, 7, K) + dot(34, 25, 7, K) + dot(17, 22, 2.5, W) + dot(37, 22, 2.5, W),
    "extra.tail": line("M13 46Q10 30 22 24", B, 6) + [-70, -35, 0, 35, 70].map(function (a) { return `<g transform="rotate(${a} 24 30)">${oval(24, 13, 5, 12, "#1f8a8a")}${dot(24, 8, 3, Y)}</g>`; }).join("") + dot(24, 30, 6, "#2f74e0")
  };
  /* The rest of the plant and insect clues. A key with a set in front wins over the plain one. */
  var sprout = function (x, h, c) { if (c === undefined) c = G; return line(`M${x} 43V${43 - h}`, D) + oval(x - 5, 45 - h, 6, 3, c, 30) + oval(x + 5, 45 - h, 6, 3, c, -30); };
  var bloom = function (x, y, k, c) { if (c === undefined) c = N; return `<g transform="translate(${x} ${y}) scale(${k})">${[0, 72, 144, 216, 288].map(function (a) { return `<ellipse cy="-9" rx="6" ry="9" fill="${c}" transform="rotate(${a})"/>`; }).join("")}${dot(0, 0, 5, Y)}</g>`; };
  var leaf = fill("M24 4C42 14 42 32 24 40C6 32 6 14 24 4Z", G) + line("M24 12V45", D);
  var rest = {
    "size.tiny": ground + line("M17 4V34Q17 40 28 40", L, 9) + sprout(37, 9),
    "size.knee": ground + person(14, 23, 1.05) + sprout(34, 15),
    "size.person": ground + person(13, 23, 1.05) + sprout(34, 34),
    "size.big": ground + person(9, 34, 0.48) + line("M29 43V26", B, 6) + dot(29, 17, 14, G) + dot(19, 23, 7, G) + dot(39, 23, 7, G),
    "home.garden": bloom(14, 20, 0.8) + bloom(34, 15, 0.8, R) + line("M14 28V36M34 23V36", D) + line("M7 44V34M17 44V34M27 44V34M37 44V34M3 39H45", L, 4),
    "home.farm": dot(38, 9, 6, Y) + fill("M5 24L16 12L27 24V38H5Z", R) + fill("M12 38V28h8v10Z", W) + fill("M2 36H46V46H2Z", "#e8c478") + line("M14 39L6 46M24 39V46M34 39L42 46", B, 2),
    "home.forest": animals["home.forest"],
    "home.meadow": fill("M2 34Q24 24 46 34V45H2Z", "#8fce5c") + bloom(12, 22, 0.55, W) + bloom(27, 14, 0.6) + bloom(39, 25, 0.5, P) + line("M12 27V37M27 20V34M39 29V37", D, 2),
    "home.desert": animals["home.desert"],
    "home.water": animals["home.fresh"],
    "home.jungle": line("M22 45Q27 30 24 18", B, 5) + line("M24 18Q14 6 3 16M24 18Q34 6 45 16M24 18Q12 16 9 30M24 18Q36 16 39 30M24 18Q24 6 18 3", G, 5) + dot(21, 21, 3, B) + dot(27, 21, 3, B) + fill("M2 40Q12 32 22 41T46 38V46H2Z", D),
    "home.mountain": fill("M2 44L18 10L28 30L34 20L46 44Z", E) + fill("M18 10l6 12-4-2-3 3-4-3ZM34 20l5 10-5-2-3 2Z", W),
    "home.house": fill("M8 22h32v22H8Z", "#f0d9a8") + fill("M3 24L24 5L45 24Z", R) + fill("M20 44V30h8v14Z", B) + fill("M11 28h6v6h-6ZM31 28h6v6h-6Z", S),
    "home.animals": animals["body.four"] + dot(21, 20, 3.5, K) + line("M18 17l-3-3M24 17l3-3M17 21h-4M25 21h4", K, 1.5),
    "eat.fruit": fill("M24 14C14 8 5 15 7 27S18 45 24 41C30 45 39 41 41 27S34 8 24 14Z", R) + line("M24 14Q23 8 27 3", B) + oval(33, 8, 7, 4, G, -20) + oval(14, 23, 3, 6, W, 25),
    "eat.seed": [[15, 16, -30], [33, 14, 25], [24, 33, 80]].map(function (_0) { var x = _0[0], y = _0[1], a = _0[2]; return oval(x, y, 7, 11, L, a) + oval(x, y, 1.5, 7, B, a); }).join(""),
    "eat.root": line("M24 19Q22 8 13 4M24 19V3M24 19Q26 8 35 4", G, 4) + fill("M14 20Q24 14 34 20Q30 38 24 46Q18 38 14 20Z", O) + line("M18 26h7M24 33h6M21 39h4", "#b5570f", 2) + line("M3 22H12M36 22h9", B),
    "eat.leaves": line("M24 46Q20 30 8 26M24 46Q28 30 40 26M24 46V30", D) + oval(13, 19, 10, 14, G, -30) + oval(35, 19, 10, 14, G, 30) + oval(24, 16, 10, 14, "#8fce5c") + line("M24 30V8", D, 2),
    "eat.flower": bloom(24, 22, 1.25) + line("M24 36V46", D),
    "eat.stalk": line("M15 45Q17 28 13 14M24 45V12M33 45Q31 28 35 14", "#a9d65c", 7) + oval(12, 10, 6, 5, G) + oval(24, 8, 6, 5, D) + oval(36, 10, 6, 5, G),
    "eat.nothing": dot(24, 24, 19, W) + oval(24, 24, 8, 12, G) + line("M24 16V34", D, 2) + `<circle cx="24" cy="24" r="19" fill="none" stroke="${R}" stroke-width="4"/>` + line("M11 11L37 37", R, 4),
    "power.thorns": line("M10 45Q34 30 22 3", D, 5) + fill("M18 37L5 32L18 29ZM24 29l15-1-12 9ZM23 17L10 15L22 9ZM25 13l13-6-10 14Z", B),
    "power.sting": fill("M24 4C40 16 40 32 24 42C8 32 8 16 24 4Z", G) + line("M24 14V45", D) + line("M11 20l-8-4M11 30l-8 3M37 20l8-4M37 30l8 3M17 11l-5-7M31 11l5-7", K, 2) + fill("M38 36l7 4-7 5Z", Y),
    "power.trap": line("M24 46V34", D, 4) + fill("M22 36C2 34 2 14 8 8Q18 20 22 36ZM26 36C46 34 46 14 40 8Q30 20 26 36Z", G) + line("M9 9l8 1M12 17l8 1M15 25l7 1M39 9l-8 1M36 17l-8 1M33 25l-7 1", R, 2) + dot(24, 12, 3.5, K) + oval(19, 8, 4, 2.5, S, 30) + oval(29, 8, 4, 2.5, S, -30),
    "power.smell": bloom(16, 32, 0.95) + line("M27 22q-5-5 0-10t0-9M35 26q-5-5 0-10t0-9M42 32q-5-5 0-10t0-9", P, 2.5),
    "power.water": animals["food.blood"].split(R).join("#3f8fdc"),
    "power.old": fill("M4 24a20 19 0 1 0 40 0a20 19 0 1 0-40 0", B) + `<g fill="none" stroke="${L}" stroke-width="2.5"><circle cx="24" cy="24" r="14"/><circle cx="23" cy="24" r="8.5"/><circle cx="23" cy="24" r="3"/></g>`,
    "power.follow": dot(38, 10, 7, O) + line("M38 1v3M29 10h-3M32 4l-2-2M45 16l2 2", O, 2) + line("M18 46Q14 32 22 24", D, 4) + bloom(23, 22, 0.95, Y),
    "power.shy": line("M24 46V8", D) + [14, 24, 34].map(function (y) { return oval(19, y, 3, 8, G, 20) + oval(29, y, 3, 8, G, -20); }).join("") + line("M3 16l7 5-7 5M45 16l-7 5 7 5", R),
    "power.toxic": fill("M24 3L46 43H2Z", Y) + line("M24 3L46 43H2Z", K) + line("M24 16V30", K, 5) + dot(24, 37, 3, K),
    "power.evergreen": fill("M24 3L36 20H30L42 38H6L18 20H12Z", D) + line("M24 38v8", B, 5) + line("M24 14v8M20 18h8M14 30v6M11 33h6M34 28v6M31 31h6", W, 2),
    "mark.stripes": oval(24, 24, 20, 15, Y) + line("M15 12V36M24 10V38M33 12V36", K, 4.5),
    "mark.spots": dot(24, 24, 20, R) + [[15, 14], [33, 15], [24, 26], [12, 31], [35, 32]].map(function (_0) { var x = _0[0], y = _0[1]; return dot(x, y, 4.5, K); }).join(""),
    "mark.shiny": oval(24, 27, 14, 17, "#1f8a8a") + oval(18, 21, 4, 8, W, 30) + fill("M36 3l3 8 8 3-8 3-3 8-3-8-8-3 8-3Z", Y),
    "mark.fuzzy": Array.from({ length: 16 }, function (_, i) { return `<g transform="rotate(${i * 22.5} 24 24)">${line("M24 11V3", B, 2.5)}</g>`; }).join("") + dot(24, 24, 14, L) + eye(19, 22) + eye(29, 22),
    "size.speck": oval(24, 27, 14, 19, L, 40) + line("M15 33L31 18", B, 2) + dot(27, 27, 2.5, K),
    "size.small": line("M24 47V16", L, 19) + oval(24, 17, 6, 9, "#f6d5c8") + dot(24, 17, 3.5, R) + dot(24, 13, 1.8, K),
    "size.medium": fill("M8 46V30Q8 24 14 24H18V8Q18 2 24 2T30 8V24H34Q40 24 40 30V46Z", L) + oval(24, 8, 3.5, 5, "#f6d5c8") + oval(36, 14, 4, 6, G) + dot(36, 7, 2.5, K),
    "insects:size.big": fill("M10 46Q6 30 8 24L13 26V9q3-4 6 0v13V5q3-4 6 0v17V7q3-4 6 0v17l1-10q4-3 6 1l-2 22q-1 8-6 9Z", L) + oval(23, 33, 7, 9, D) + dot(23, 23, 3.5, K) + line("M16 29l-4-2M16 36h-5M30 29l4-2M30 36h5", K, 1.8),
    "food.nectar": animals["food.nectar"],
    "food.leaves": leaf + [[37, 17], [39, 24], [13, 31]].map(function (_0) { var x = _0[0], y = _0[1]; return dot(x, y, 5, W); }).join(""),
    "food.sap": line("M10 46V2", D, 8) + oval(20, 12, 9, 5, G, -30) + fill("M28 17C36 28 40 32 40 37A12 10 0 0 1 16 37C16 32 20 28 28 17Z", "#a9d65c") + oval(22, 36, 2.5, 5, W, 25),
    "food.wood": fill("M10 14H38V36H10Z", B) + oval(10, 25, 6, 11, L) + oval(10, 25, 2.5, 5, B) + oval(38, 25, 6, 11, B) + dot(22, 22, 3, K) + dot(31, 30, 2.5, K) + line("M18 31h7M27 18h6", L, 2),
    "food.seeds": line("M24 46V14", B) + [14, 23, 32].map(function (y) { return oval(17, y, 4, 7, Y, -35) + oval(31, y, 4, 7, Y, 35); }).join("") + oval(24, 7, 4, 7, Y),
    "food.bugs": animals["food.bugs"],
    "food.blood": animals["food.blood"],
    "food.scraps": fill("M16 8q8-4 16 0-7 6-6 16t6 16q-8 4-16 0 7-6 6-16T16 8Z", "#f6e2b0") + line("M16 8q8-4 16 0M16 40q8 4 16 0", R, 5) + line("M24 8V3", B) + oval(23, 22, 1.5, 3, K, 20) + oval(26, 29, 1.5, 3, K, -20),
    "food.cloth": fill("M16 5L4 13l5 10 6-3v24h18V20l6 3 5-10-12-8q-8 7-16 0Z", "#4aa3d6") + dot(21, 29, 3.5, W) + dot(28, 36, 2.5, W),
    "food.dung": fill("M6 44Q2 34 14 33Q10 24 21 22Q18 14 29 8Q27 16 33 21Q42 23 36 32Q46 34 42 44Z", B) + line("M9 16q-4-4 0-8M41 17q-4-4 0-8", E, 2),
    "move.fly": line("M2 39q9 6 14-3", E, 2) + oval(21, 17, 6, 13, S, -30) + oval(33, 16, 6, 13, S, 30) + oval(27, 31, 8, 10, Y, 35) + line("M21 29l10 8M26 24l9 8", K, 2.5) + dot(34, 24, 5.5, K),
    "move.hop": ground + line("M3 40Q12 2 26 22", E, 2.5) + oval(31, 31, 11, 4.5, G, -15) + dot(41, 26, 4.5, G) + eye(42, 25, 1.3) + line("M31 32L23 19L18 41M37 33L41 42", D, 2.5),
    "move.run": line("M2 17h9M1 26h8M3 35h9", E) + oval(29, 24, 12, 7, B) + dot(42, 21, 4.5, K) + line("M23 29L15 41M30 31L28 43M36 29L44 39M23 19L17 9M30 17L31 6M36 19L44 11", K, 2.5),
    "move.walk": line("M3 42h6M13 42h6M23 42h6", E, 2) + [13, 22, 31].map(function (x) { return dot(x, 30, 7, "#8fce5c"); }).join("") + dot(39, 25, 8, G) + eye(41, 23) + line("M38 18l-2-7M43 19l3-6", K, 2),
    "move.swim": water + oval(25, 22, 11, 7, D) + dot(38, 22, 4.5, K) + line("M22 17L12 7M22 27L12 34M30 17l5-9M30 27l5 7", K, 2.5),
    "move.dig": animals["move.dig"],
    "power.glow": animals["power.glow"],
    "power.team": animals["power.team"],
    "power.change": animals["power.change"],
    "power.hide": fill("M2 2h44v44H2Z", "#8fce5c") + fill("M24 7C41 17 39 34 24 42C9 34 7 17 24 7Z", G) + line("M24 14V40M24 22l-9-5M24 22l9-5M24 31l-9-5M24 31l9-5", D, 2) + dot(20, 10, 3.5, W) + dot(28, 10, 3.5, W) + eye(20, 10, 1.6) + eye(28, 10, 1.6),
    "power.night": animals["power.night"],
    "power.sound": oval(13, 40, 8, 6, K, -20) + oval(32, 34, 8, 6, K, -20) + line("M20 39V10L39 4V33M20 17L39 11", K, 3.5),
    "power.stink": fill("M10 44Q2 36 12 32Q8 22 20 24Q24 14 34 22Q46 22 40 34Q46 44 32 44Z", "#a8b84a") + line("M14 18q-5-5 0-10M26 15q-5-5 0-11M38 17q-5-5 0-10", "#7d8a2e") + eye(19, 34) + eye(31, 34) + line("M20 40q5-4 10 0", K, 2),
    "power.strong": animals["like.strong"],
    "power.silk": line("M2 4Q22 8 26 18", E, 1.5) + oval(27, 30, 13, 16, "#f4ecd8", -25) + line("M18 23q12 2 22 8M16 31q10 2 20 10M22 17q10 1 18 7", E, 1.8)
  };
  /* Dinosaurs: their own drawings, and animal drawings where the clue means the same. */
  var head = function (x, y, colour) { return oval(x, y, 7, 5, colour) + dot(x + 2, y - 2, 1.5, "#222"); };
  var biped = function (colour) { return line("M20 31L17 44h6M27 30L29 44h6", colour, 4) + fill("M2 20Q14 30 22 22Q30 16 34 24Q32 34 22 33Q10 32 2 20Z", colour) + line("M30 22L36 12", colour, 7) + head(39, 11, colour); };
  var quad = function (colour) { return line("M13 30V43M19 32V43M29 32V43M35 30V43", colour, 4) + oval(23, 27, 14, 10, colour) + line("M11 26Q4 28 2 38", colour, 4) + head(39, 24, colour); };
  var teeth = function (x) { return fill("M" + x + " 14l4 14 4-14Z", "#fff"); };
  var land = function (d) { return dot(24, 24, 22, "#9cc9ee") + fill(d, G); };
  var era = function (n) { return line("M6 30H42", B, 3) + [6, 18, 30, 42].map(function (x, i) { return dot(x, 30, i === n ? 7 : 3, i === n ? R : B); }).join(""); };
  var dinos = {
    "shape.two": biped(G),
    "shape.four": quad(G),
    "shape.wings": fill("M24 22Q14 6 1 12Q9 16 9 24Q17 20 22 30ZM24 22Q34 6 47 12Q39 16 39 24Q31 20 26 30Z", "#d98a4a") + oval(24, 27, 4, 9, B) + fill("M22 20l2-13 12 6-10 2z", B),
    "shape.flippers": fill("M2 2h44v44H2Z", "#cfe8f8") + oval(22, 28, 13, 8, "#3f7fa6") + line("M32 25Q38 18 38 12", "#3f7fa6", 5) + head(39, 11, "#3f7fa6") + fill("M17 33l-9 9 14-6zM28 33l4 11 5-12zM10 28L2 22v12z", "#3f7fa6"),
    "size.small": ground + oval(22, 30, 11, 9, "#fff") + line("M22 39v5M27 38v6", Y, 2.5) + dot(32, 21, 7, "#fff") + fill("M38 20l7 3-7 3z", Y) + fill("M29 15l3-6 3 6z", R) + dot(33, 20, 1.5, "#222") + oval(20, 30, 10, 9, "#eee8d8"),
    "size.person": animals["size.medium"],
    "size.car": ground + fill("M4 36V28l7-2 6-10h15l6 10 7 2v8z", R) + fill("M19 19h5v7h-9zM27 19h4l5 7h-9z", "#cfe8f8") + dot(13, 37, 5, "#222") + dot(35, 37, 5, "#222"),
    "size.huge": ground + fill("M2 10h44v28H2z", Y) + [6, 16, 26, 36].map(function (x) { return fill("M" + x + " 15h7v9h-7z", "#cfe8f8"); }).join("") + dot(12, 39, 5, "#222") + dot(36, 39, 5, "#222"),
    "head.horns": animals["extra.horns"],
    "head.neck": line("M12 44Q30 40 30 14", G, 9) + head(34, 11, G),
    "head.beak": animals["extra.beak"],
    "head.frill": dot(24, 18, 17, "#d98a4a") + [8, 16, 24, 32, 40].map(function (x, i) { return dot(x, [9, 3, 1.5, 3, 9][i] + 2, 2.5, "#f4ecd8"); }).join("") + oval(24, 30, 10, 14, G) + dot(19, 25, 2.5, "#222") + dot(29, 25, 2.5, "#222"),
    "head.crest": line("M20 30Q14 10 3 8", "#d98a4a", 7) + oval(27, 30, 13, 10, G) + fill("M36 26l11 10-13 2z", G) + dot(29, 26, 2.5, "#222"),
    "head.dome": oval(23, 31, 16, 11, G) + fill("M9 28Q8 6 24 6T39 28Z", "#d98a4a") + dot(9, 27, 3, B) + dot(39, 27, 3, B) + dot(30, 31, 2.5, "#222") + fill("M37 30l9 7-11 3z", G),
    "body.feathers": animals["skin.feathers"],
    "body.plates": [9, 19, 29, 39].map(function (x, i) { var h = [10, 16, 16, 10][i]; return fill("M" + (x - 6) + " 30L" + x + " " + (30 - h) + "L" + (x + 6) + " 30Z", "#d98a4a"); }).join("") + fill("M1 42Q10 26 24 27T47 42Z", G),
    "body.sail": fill("M8 34Q8 4 26 4T42 34Z", "#d98a4a") + line("M16 34V12M24 34V6M32 34V9", R, 2) + fill("M1 44Q12 30 26 31T47 40l-2 4Z", G),
    "body.spikes": animals["skin.spikes"],
    "body.armour": fill("M3 38Q3 10 24 10T45 38Z", B) + [[14, 24], [24, 19], [34, 24], [10, 33], [19, 31], [29, 31], [38, 33]].map(function (c) { return dot(c[0], c[1], 4, L); }).join(""),
    "body.club": line("M4 10Q14 36 30 34", G, 7) + dot(35, 33, 11, B) + dot(31, 29, 3, L) + dot(41, 36, 3, L),
    "weapon.teeth": fill("M4 12Q24 4 44 12L40 36Q24 46 8 36Z", "#7a1f1f") + [7, 15, 23, 31].map(teeth).join("") + fill("M11 38l4-10 4 11zM20 40l4-10 4 10zM29 39l4-11 4 10z", "#fff"),
    "weapon.claws": oval(14, 14, 11, 9, G) + line("M16 18Q36 16 36 40M10 21Q24 28 22 44M22 12Q44 8 45 28", "#222", 4),
    "weapon.none": fill("M6 14Q26 6 44 24Q26 22 22 28Q30 30 40 30Q26 44 6 34Z", Y) + dot(15, 18, 3, "#222"),
    "time.before": era(0),
    "time.triassic": era(1),
    "time.jurassic": era(2),
    "time.cretaceous": era(3),
    "place.namerica": land("M5 14L16 7L34 8L38 15L31 19L30 27L24 30L27 37L20 32L15 24L11 16Z"),
    "place.samerica": land("M16 9L27 10L38 19L33 26L31 34L24 44L23 34L17 27L13 17Z"),
    "place.europe": land("M9 34L12 27L19 26L15 21L24 17L25 8L33 6L31 14L40 16L39 30L31 29L32 37L25 30L19 34Z"),
    "place.africa": land("M13 9L28 7L34 12L41 18L34 24L34 33L27 43L22 34L22 27L11 25L7 18Z"),
    "place.asia": land("M5 18L14 8L32 5L45 13L39 19L40 27L33 31L31 39L26 28L21 36L16 27L7 27Z"),
    "place.australia": land("M7 27L10 19L18 16L22 11L27 15L31 9L35 18L42 26L37 37L30 36L26 32L18 33L10 35Z"),
    "place.antarctica": land("M9 22L16 12L30 10L40 18L41 31L31 39L17 38L8 31Z").replace(G, "#fff"),
    "power.fast": animals["move.run"],
    "power.herd": animals["power.team"],
    "power.nest": oval(24, 37, 21, 8, B) + oval(15, 28, 6, 9, "#f4ecd8", -15) + oval(33, 28, 6, 9, "#f4ecd8", 15) + oval(24, 26, 7, 10, "#fff") + line("M5 37q19 10 38 0M9 33q15 7 30 0", L, 2),
    "power.swim": animals["move.swim"],
    "power.eyes": animals["extra.bigeyes"]
  };
  ["food.plants", "food.meat", "food.fish", "food.bugs"].forEach(function (tag) { dinos[tag] = animals[tag]; });
  Object.keys(dinos).forEach(function (tag) { icons["dinosaurs:" + tag] = dinos[tag]; });
  var drawn = function (set) { return Object.keys(set).reduce(function (done, tag) { done[tag] = svg(set[tag]); return done; }, {}); };
  return [drawn(Object.assign({}, rest, icons)), drawn(animals)];
})();
var ICONS = BOTH_ICONS[0], ANIMAL_ICONS = BOTH_ICONS[1];
