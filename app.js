const $ = id => document.getElementById(id);
const picks = new Set();
let buttons = {}, legends = {};
let lang = "en";
const SETS = { animals: { groups: GROUPS, list: ANIMALS }, plants: { groups: PLANT_GROUPS, list: PLANTS, words: "plant" }, insects: { groups: INSECT_GROUPS, list: INSECTS, words: "insect" } };
let set = "animals";
const groups = () => SETS[set].groups;
/* Words in the chosen language. */
const words = () => wordsFor(LANGS[lang], SETS[set].words);

/* One word or sentence in the chosen language, with {gaps} filled. */
const t = (key, gaps = {}) => words()[key].replace(/\{(\w+)\}/g, (_, g) => gaps[g]);
const question = group => words().groups?.[group] ?? groups().find(g => g[0] === group)[1];
const clueName = tag => {
  const [group, key] = tag.split(".");
  return words().clues?.[group][key] ?? groups().find(g => g[0] === group)[2][key];
};
const animalName = a => words().names?.[a.id] ?? a.name;
const photoCredits = typeof CREDITS === "undefined" ? {} : CREDITS;

function chip(tag) {
  const b = Object.assign(document.createElement("button"), { type: "button", className: "btn" });
  b.dataset.tag = tag;
  b.setAttribute("aria-pressed", "false");
  const colour = SWATCHES[tag], icon = set === "animals" ? ANIMAL_ICONS[tag] : ICONS[`${set}:${tag}`] ?? ICONS[tag];
  if (colour) {
    b.classList.add("swatch");
    b.classList.toggle("swatch--none", colour === "none");
    if (colour !== "none") b.style.setProperty("--swatch", colour);
  } else if (icon) {
    b.classList.add("pic");
    b.innerHTML = icon;
  }
  b.append(document.createElement("span"));
  b.addEventListener("click", () => {
    picks.has(tag) ? picks.delete(tag) : picks.add(tag);
    b.setAttribute("aria-pressed", picks.has(tag));
    render();
  });
  return b;
}

function buildClues() {
  buttons = {};
  legends = {};
  picks.clear();
  $("clues").replaceChildren();
  for (const [group, , tags] of groups()) {
    const field = document.createElement("fieldset");
    legends[group] = document.createElement("legend");
    field.append(legends[group]);
    const row = Object.assign(document.createElement("div"), { className: "chips" });
    for (const key of Object.keys(tags)) row.append(buttons[`${group}.${key}`] = chip(`${group}.${key}`));
    field.append(row);
    $("clues").append(field);
  }
}

$("reset").addEventListener("click", () => {
  picks.clear();
  document.querySelectorAll("[data-tag]").forEach(b => b.setAttribute("aria-pressed", "false"));
  render();
});

/* The question whose answers best split the animals still in play. */
function nextQuestion(list) {
  let best = null;
  for (const [group, , tags] of groups()) {
    for (const key of Object.keys(tags)) {
      const tag = `${group}.${key}`;
      const n = list.filter(a => a.tags.includes(tag)).length;
      const score = Math.min(n, list.length - n);
      if (!picks.has(tag) && score > 0 && (!best || score > best.score)) best = { score, group };
    }
  }
  return best ? question(best.group) : "";
}

/* The photo starts whole inside a fixed frame. Zoom with the buttons, a pinch,
   the wheel or + and -, then drag to look around. */
const MAX_ZOOM = 4;
const frame = $("photo");
const view = { zoom: 1, x: 0.5, y: 0.5 }; // x, y: the point of the picture at the frame's centre
const pointers = new Map();

function size() {
  const img = frame.querySelector("img");
  if (!img || !img.naturalWidth) return null;
  const fw = frame.clientWidth, fh = frame.clientHeight;
  const scale = Math.min(fw / img.naturalWidth, fh / img.naturalHeight) * view.zoom;
  return { img, fw, fh, w: img.naturalWidth * scale, h: img.naturalHeight * scale };
}

/* Put the picture's left and top edges here, without leaving a gap it could fill. */
function put(left, top) {
  const { img, fw, fh, w, h } = size();
  const hold = (pos, pic, box) => pic <= box ? (box - pic) / 2 : Math.min(0, Math.max(box - pic, pos));
  left = hold(left, w, fw);
  top = hold(top, h, fh);
  view.x = (fw / 2 - left) / w;
  view.y = (fh / 2 - top) / h;
  img.style.width = `${w}px`;
  img.style.height = `${h}px`;
  img.style.translate = `${left}px ${top}px`;
  frame.classList.toggle("pannable", w > fw + 1 || h > fh + 1);
  $("zoom-out").disabled = view.zoom <= 1;
  $("zoom-in").disabled = view.zoom >= MAX_ZOOM;
}

function place() {
  const s = size();
  if (s) put(s.fw / 2 - view.x * s.w, s.fh / 2 - view.y * s.h);
}

function move(dx, dy) {
  const s = size();
  if (s) put(s.fw / 2 - view.x * s.w + dx, s.fh / 2 - view.y * s.h + dy);
}

/* Zoom while the spot at (px, py) in the frame stays where it is. */
function zoomBy(factor, px = frame.clientWidth / 2, py = frame.clientHeight / 2) {
  const before = size();
  if (!before) return;
  const u = (px - (before.fw / 2 - view.x * before.w)) / before.w;
  const v = (py - (before.fh / 2 - view.y * before.h)) / before.h;
  view.zoom = Math.min(MAX_ZOOM, Math.max(1, view.zoom * factor));
  const after = size();
  put(px - u * after.w, py - v * after.h);
}

const inFrame = (x, y) => {
  const box = frame.getBoundingClientRect();
  return [x - box.left, y - box.top];
};
const fingers = () => {
  const [a, b] = [...pointers.values()];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.hypot(a.x - b.x, a.y - b.y) };
};

frame.addEventListener("pointerdown", e => {
  if (!frame.querySelector("img")) return;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  frame.setPointerCapture(e.pointerId);
});
frame.addEventListener("pointermove", e => {
  const from = pointers.get(e.pointerId);
  if (!from) return;
  const pinch = pointers.size === 2 ? fingers() : null;
  pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (!pinch) return move(e.clientX - from.x, e.clientY - from.y);
  const now = fingers();
  move(now.x - pinch.x, now.y - pinch.y);
  if (pinch.gap) zoomBy(now.gap / pinch.gap, ...inFrame(now.x, now.y));
});
for (const end of ["pointerup", "pointercancel"]) frame.addEventListener(end, e => pointers.delete(e.pointerId));
frame.addEventListener("wheel", e => {
  if (!frame.querySelector("img")) return;
  e.preventDefault();
  zoomBy(Math.exp(-e.deltaY * 0.002), ...inFrame(e.clientX, e.clientY));
}, { passive: false });
frame.addEventListener("keydown", e => {
  if (!frame.querySelector("img")) return;
  const step = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
  const factor = { "+": 1.5, "=": 1.5, "-": 1 / 1.5 }[e.key];
  if (!step && !factor) return;
  e.preventDefault();
  step ? move(...step) : zoomBy(factor);
});
$("zoom-in").addEventListener("click", () => zoomBy(1.5));
$("zoom-out").addEventListener("click", () => zoomBy(1 / 1.5));
new ResizeObserver(place).observe(frame);

/* Only a frame holding a photo can be grabbed, zoomed or focused. */
function holds(photo) {
  frame.classList.toggle("movable", photo);
  $("zoom").hidden = !photo;
  pointers.clear();
  if (photo) {
    frame.tabIndex = 0;
    frame.setAttribute("role", "group");
    frame.setAttribute("aria-label", t("viewer"));
  } else {
    frame.classList.remove("pannable");
    for (const name of ["tabindex", "role", "aria-label"]) frame.removeAttribute(name);
  }
}

function mystery(text) {
  holds(false);
  $("photo").replaceChildren(Object.assign(document.createElement("p"), { className: "mystery", textContent: text }));
}

function showPhoto(animal) {
  const credit = photoCredits[animal.id];
  if (!credit) return mystery(t("noPhoto"));
  const img = Object.assign(new Image(), { src: `images/${animal.id}.jpg`, alt: animalName(animal) });
  img.draggable = false;
  img.onload = place;
  img.onerror = () => mystery(t("noPhoto"));
  Object.assign(view, { zoom: 1, x: 0.5, y: 0.5 });
  $("photo").replaceChildren(img);
  holds(true);
  const link = Object.assign(document.createElement("a"), { href: credit.source, textContent: "Wikimedia Commons" });
  $("credit").append(`${t("photo")}: ${credit.author}, ${credit.license}, `, link);
}

/* Fade clues that no animal has together with the picks. They stay tappable. */
function fade() {
  const fits = matchAnimals(SETS[set].list, [...picks]).list.filter(a => !a.missed?.length);
  document.querySelectorAll("[data-tag]").forEach(b => {
    const far = !picks.has(b.dataset.tag) && !fits.some(a => a.tags.includes(b.dataset.tag));
    b.classList.toggle("far", far);
    far ? b.setAttribute("aria-description", t("farAway")) : b.removeAttribute("aria-description");
  });
}

/* One button per look-alike, to switch the photo between them. */
function showTwins(list) {
  const choose = animal => {
    $("credit").replaceChildren();
    for (const b of $("twins").children) b.setAttribute("aria-pressed", b.value === animal.id);
    warn(animal);
    showPhoto(animal);
  };
  $("twins").append(...list.map(animal => {
    const b = Object.assign(document.createElement("button"), { type: "button", className: "btn", value: animal.id, textContent: animalName(animal) });
    b.addEventListener("click", () => choose(animal));
    return b;
  }));
  choose(list[0]);
}

const warn = animal => { $("careful").hidden = !animal.tags.includes("power.toxic"); };

function render() {
  const { state, list } = matchAnimals(SETS[set].list, [...picks]);
  $("twins").replaceChildren();
  $("careful").hidden = true;
  $("reset").disabled = !picks.size;
  $("card").classList.toggle("found", state === "found" || state === "alike");
  $("card").classList.toggle("reveal", state === "found");
  $("credit").replaceChildren();
  fade();
  if (state === "found") {
    $("title").textContent = t("found", { name: animalName(list[0]) });
    $("hint").textContent = t("lookAround");
    warn(list[0]);
    return showPhoto(list[0]);
  }
  if (state === "alike") {
    const next = nextQuestion(list);
    $("title").textContent = t("lookalikes", { names: list.map(animalName).join(" / ") });
    $("hint").textContent = next ? t("answer", { question: next }) : t("lookAround");
    return showTwins(list);
  }
  if (state === "empty") {
    $("title").textContent = t("pick");
    $("hint").textContent = t("who");
    return mystery("?");
  }
  if (state === "several") {
    $("title").textContent = list.length === 1 ? t("hiding") : t("several", { n: list.length });
    $("hint").textContent = list.length === 1 ? t("oneMore") : t("answer", { question: nextQuestion(list) });
    return mystery("?".repeat(Math.min(list.length, 5)));
  }
  const near = list[0];
  const [open, close] = words().quote;
  $("title").textContent = t("brandNew");
  $("hint").textContent = t("closest", { name: animalName(near), clues: near.missed.map(tag => open + clueName(tag) + close).join(t("and")) });
  mystery(t("newMark"));
}

/* Language: the address (?lang=de), then last time's choice, then the browser's. */
function setLang(code) {
  lang = code;
  document.documentElement.lang = code;
  document.title = $("name").textContent = t("title");
  document.querySelector('meta[name="description"]').content = t("description");
  $("reset").textContent = t("reset");
  $("zoom-in").setAttribute("aria-label", t("zoomIn"));
  $("zoom-out").setAttribute("aria-label", t("zoomOut"));
  $("langs").setAttribute("aria-label", t("language"));
  $("careful").textContent = t("careful");
  $("sets").setAttribute("aria-label", t("sets"));
  for (const b of $("sets").children) {
    b.textContent = t(b.value);
    b.setAttribute("aria-pressed", b.value === set);
  }
  for (const b of $("langs").children) b.setAttribute("aria-pressed", b.lang === code);
  for (const [group, el] of Object.entries(legends)) el.textContent = question(group);
  for (const [tag, b] of Object.entries(buttons)) b.lastChild.textContent = b.title = clueName(tag);
  render();
}

/* Storage can be switched off; the game must still run. */
const remember = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const remembered = key => { try { return localStorage.getItem(key); } catch { return null; } };

for (const name of Object.keys(SETS)) {
  const b = Object.assign(document.createElement("button"), { type: "button", className: "btn", value: name });
  b.addEventListener("click", () => {
    if (name === set) return;
    remember("set", set = name);
    buildClues();
    setLang(lang);
  });
  $("sets").append(b);
}

for (const [code, words] of Object.entries(LANGS)) {
  const b = Object.assign(document.createElement("button"), { type: "button", className: "btn", textContent: words.self, lang: code });
  b.addEventListener("click", () => { remember("lang", code); setLang(code); });
  $("langs").append(b);
}
const asked = key => new URLSearchParams(location.search).get(key);
set = [asked("set"), remembered("set")].find(name => Object.hasOwn(SETS, name ?? "")) ?? "animals";
buildClues();
setLang([asked("lang"), remembered("lang"), navigator.language.slice(0, 2)].find(code => code in LANGS) ?? "en");
