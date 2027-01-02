/* Written for old browsers too (iOS 9 Safari): no arrows, let, spread or newer DOM calls. */
var $ = function (id) { return document.getElementById(id); };
var each = function (list, fn) { Array.prototype.forEach.call(list, fn); };
var own = function (object, key) { return Object.prototype.hasOwnProperty.call(object, key); };
/* Swap an element's children for these; with none, empty it. */
function fill(el) {
  el.textContent = "";
  for (var i = 1; i < arguments.length; i++) el.appendChild(arguments[i]);
}
var picks = new Set();
var buttons = {}, legends = {};
var lang = "en";
var SETS = { animals: { groups: GROUPS, list: ANIMALS }, plants: { groups: PLANT_GROUPS, list: PLANTS, words: "plant" }, insects: { groups: INSECT_GROUPS, list: INSECTS, words: "insect" }, dinosaurs: { groups: DINO_GROUPS, list: DINOSAURS, words: "dino" } };
var set = "animals";
var groups = function () { return SETS[set].groups; };
/* Words in the chosen language. */
var words = function () { return wordsFor(LANGS[lang], SETS[set].words); };

/* One word or sentence in the chosen language, with {gaps} filled. */
var t = function (key, gaps) { return words()[key].replace(/\{(\w+)\}/g, function (_, g) { return gaps[g]; }); };
var groupOf = function (id) { return groups().find(function (g) { return g[0] === id; }); };
var question = function (group) { return (words().groups || {})[group] || groupOf(group)[1]; };
var clueName = function (tag) {
  var group = tag.split(".")[0], key = tag.split(".")[1], clues = words().clues;
  return clues ? clues[group][key] : groupOf(group)[2][key];
};
var animalName = function (a) { return (words().names || {})[a.id] || a.name; };
var photoCredits = typeof CREDITS === "undefined" ? {} : CREDITS;

function chip(tag) {
  var b = Object.assign(document.createElement("button"), { type: "button", className: "btn" });
  b.dataset.tag = tag;
  b.setAttribute("aria-pressed", "false");
  var colour = SWATCHES[tag], icon = set === "animals" ? ANIMAL_ICONS[tag] : ICONS[set + ":" + tag] || ICONS[tag];
  if (colour) {
    b.classList.add("swatch");
    b.classList.toggle("swatch--none", colour === "none");
    if (colour !== "none") b.style.setProperty("--swatch", colour);
  } else if (icon) {
    b.classList.add("pic");
    b.innerHTML = icon;
  }
  b.appendChild(document.createElement("span"));
  b.addEventListener("click", function () {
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
  fill($("clues"));
  groups().forEach(function (g) {
    var group = g[0];
    var field = document.createElement("fieldset");
    legends[group] = document.createElement("legend");
    field.appendChild(legends[group]);
    var row = Object.assign(document.createElement("div"), { className: "chips" });
    Object.keys(g[2]).forEach(function (key) {
      var tag = group + "." + key;
      row.appendChild(buttons[tag] = chip(tag));
    });
    field.appendChild(row);
    $("clues").appendChild(field);
  });
}

$("reset").addEventListener("click", function () {
  picks.clear();
  each(document.querySelectorAll("[data-tag]"), function (b) { b.setAttribute("aria-pressed", "false"); });
  render();
});

/* The question whose answers best split the animals still in play. */
function nextQuestion(list) {
  var best = null;
  groups().forEach(function (g) {
    Object.keys(g[2]).forEach(function (key) {
      var tag = g[0] + "." + key;
      var n = list.filter(function (a) { return a.tags.includes(tag); }).length;
      var score = Math.min(n, list.length - n);
      if (!picks.has(tag) && score > 0 && (!best || score > best.score)) best = { score: score, group: g[0] };
    });
  });
  return best ? question(best.group) : "";
}

/* The photo starts whole inside a fixed frame. Zoom with the buttons, a pinch,
   the wheel or + and -, then drag to look around. */
var MAX_ZOOM = 4;
var frame = $("photo");
var view = { zoom: 1, x: 0.5, y: 0.5 }; // x, y: the point of the picture at the frame's centre
var pointers = new Map();

function size() {
  var img = frame.querySelector("img");
  if (!img || !img.naturalWidth) return null;
  var fw = frame.clientWidth, fh = frame.clientHeight;
  var scale = Math.min(fw / img.naturalWidth, fh / img.naturalHeight) * view.zoom;
  return { img: img, fw: fw, fh: fh, w: img.naturalWidth * scale, h: img.naturalHeight * scale };
}

/* Put the picture's left and top edges here, without leaving a gap it could fill. */
function put(left, top) {
  var s = size(), img = s.img, fw = s.fw, fh = s.fh, w = s.w, h = s.h;
  var hold = function (pos, pic, box) { return pic <= box ? (box - pic) / 2 : Math.min(0, Math.max(box - pic, pos)); };
  left = hold(left, w, fw);
  top = hold(top, h, fh);
  view.x = (fw / 2 - left) / w;
  view.y = (fh / 2 - top) / h;
  img.style.width = w + "px";
  img.style.height = h + "px";
  img.style.webkitTransform = img.style.transform = "translate(" + left + "px, " + top + "px)";
  frame.classList.toggle("pannable", w > fw + 1 || h > fh + 1);
  $("zoom-out").disabled = view.zoom <= 1;
  $("zoom-in").disabled = view.zoom >= MAX_ZOOM;
}

function place() {
  var s = size();
  if (s) put(s.fw / 2 - view.x * s.w, s.fh / 2 - view.y * s.h);
}

function move(dx, dy) {
  var s = size();
  if (s) put(s.fw / 2 - view.x * s.w + dx, s.fh / 2 - view.y * s.h + dy);
}

/* Zoom while the spot at (px, py) in the frame stays where it is. */
function zoomBy(factor, px, py) {
  var before = size();
  if (!before) return;
  if (px === undefined) { px = frame.clientWidth / 2; py = frame.clientHeight / 2; }
  var u = (px - (before.fw / 2 - view.x * before.w)) / before.w;
  var v = (py - (before.fh / 2 - view.y * before.h)) / before.h;
  view.zoom = Math.min(MAX_ZOOM, Math.max(1, view.zoom * factor));
  var after = size();
  put(px - u * after.w, py - v * after.h);
}

var inFrame = function (x, y) {
  var box = frame.getBoundingClientRect();
  return [x - box.left, y - box.top];
};
var fingers = function () {
  var held = [];
  pointers.forEach(function (at) { held.push(at); });
  var a = held[0], b = held[1];
  return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, gap: Math.hypot(a.x - b.x, a.y - b.y) };
};

/* One finger or mouse drags, two pinch. */
function hold(id, point) {
  if (frame.querySelector("img")) pointers.set(id, { x: point.clientX, y: point.clientY });
}
function drag(id, point) {
  var from = pointers.get(id);
  if (!from) return;
  var pinch = pointers.size === 2 ? fingers() : null;
  pointers.set(id, { x: point.clientX, y: point.clientY });
  if (!pinch) return move(point.clientX - from.x, point.clientY - from.y);
  var now = fingers();
  move(now.x - pinch.x, now.y - pinch.y);
  if (pinch.gap) {
    var at = inFrame(now.x, now.y);
    zoomBy(now.gap / pinch.gap, at[0], at[1]);
  }
}

if (window.PointerEvent) {
  frame.addEventListener("pointerdown", function (e) {
    if (!frame.querySelector("img")) return;
    hold(e.pointerId, e);
    frame.setPointerCapture(e.pointerId);
  });
  frame.addEventListener("pointermove", function (e) { drag(e.pointerId, e); });
  ["pointerup", "pointercancel"].forEach(function (end) {
    frame.addEventListener(end, function (e) { pointers.delete(e.pointerId); });
  });
} else {
  var touches = function (name, fn) {
    frame.addEventListener(name, function (e) {
      if (name === "touchmove" && frame.querySelector("img")) e.preventDefault(); // keep the page still
      each(e.changedTouches, function (touch) { fn(touch.identifier, touch); });
    });
  };
  touches("touchstart", hold);
  touches("touchmove", drag);
  touches("touchend", function (id) { pointers.delete(id); });
  touches("touchcancel", function (id) { pointers.delete(id); });
}
frame.addEventListener("wheel", function (e) {
  if (!frame.querySelector("img")) return;
  e.preventDefault();
  var at = inFrame(e.clientX, e.clientY);
  zoomBy(Math.exp(-e.deltaY * 0.002), at[0], at[1]);
}, { passive: false });
frame.addEventListener("keydown", function (e) {
  if (!frame.querySelector("img")) return;
  var step = { ArrowLeft: [30, 0], ArrowRight: [-30, 0], ArrowUp: [0, 30], ArrowDown: [0, -30] }[e.key];
  var factor = { "+": 1.5, "=": 1.5, "-": 1 / 1.5 }[e.key];
  if (!step && !factor) return;
  e.preventDefault();
  step ? move(step[0], step[1]) : zoomBy(factor);
});
$("zoom-in").addEventListener("click", function () { zoomBy(1.5); });
$("zoom-out").addEventListener("click", function () { zoomBy(1 / 1.5); });
if (window.ResizeObserver) new ResizeObserver(place).observe(frame);
else window.addEventListener("resize", place);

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
    ["tabindex", "role", "aria-label"].forEach(function (name) { frame.removeAttribute(name); });
  }
}

function mystery(text) {
  holds(false);
  fill($("photo"), Object.assign(document.createElement("p"), { className: "mystery", textContent: text }));
}

function showPhoto(animal) {
  var credit = photoCredits[animal.id];
  if (!credit) return mystery(t("noPhoto"));
  var img = Object.assign(new Image(), { src: "images/" + animal.id + ".jpg", alt: animalName(animal) });
  img.draggable = false;
  img.onload = place;
  img.onerror = function () { mystery(t("noPhoto")); };
  Object.assign(view, { zoom: 1, x: 0.5, y: 0.5 });
  fill($("photo"), img);
  holds(true);
  var link = Object.assign(document.createElement("a"), { href: credit.source, textContent: "Wikimedia Commons" });
  $("credit").appendChild(document.createTextNode(t("photo") + ": " + credit.author + ", " + credit.license + ", "));
  $("credit").appendChild(link);
}

/* Fade clues that no animal has together with the picks. They stay tappable. */
function fade() {
  var fits = matchAnimals(SETS[set].list, Array.from(picks)).list.filter(function (a) { return !a.missed || !a.missed.length; });
  each(document.querySelectorAll("[data-tag]"), function (b) {
    var far = !picks.has(b.dataset.tag) && !fits.some(function (a) { return a.tags.includes(b.dataset.tag); });
    b.classList.toggle("far", far);
    far ? b.setAttribute("aria-description", t("farAway")) : b.removeAttribute("aria-description");
  });
}

/* One button per look-alike, to switch the photo between them. */
function showTwins(list) {
  var choose = function (animal) {
    fill($("credit"));
    each($("twins").children, function (b) { b.setAttribute("aria-pressed", b.value === animal.id); });
    warn(animal);
    showPhoto(animal);
  };
  list.forEach(function (animal) {
    var b = Object.assign(document.createElement("button"), { type: "button", className: "btn", value: animal.id, textContent: animalName(animal) });
    b.addEventListener("click", function () { choose(animal); });
    $("twins").appendChild(b);
  });
  choose(list[0]);
}

var warn = function (animal) { $("careful").hidden = !animal.tags.includes("power.toxic"); };

function render() {
  var result = matchAnimals(SETS[set].list, Array.from(picks)), state = result.state, list = result.list;
  fill($("twins"));
  $("careful").hidden = true;
  $("reset").disabled = !picks.size;
  $("card").classList.toggle("found", state === "found" || state === "alike");
  $("card").classList.toggle("reveal", state === "found");
  fill($("credit"));
  fade();
  if (state === "found") {
    $("title").textContent = t("found", { name: animalName(list[0]) });
    $("hint").textContent = t("lookAround");
    warn(list[0]);
    return showPhoto(list[0]);
  }
  if (state === "alike") {
    var next = nextQuestion(list);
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
  var near = list[0];
  var open = words().quote[0], close = words().quote[1];
  $("title").textContent = t("brandNew");
  $("hint").textContent = t("closest", { name: animalName(near), clues: near.missed.map(function (tag) { return open + clueName(tag) + close; }).join(t("and")) });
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
  each($("sets").children, function (b) {
    b.textContent = t(b.value);
    b.setAttribute("aria-pressed", b.value === set);
  });
  each($("langs").children, function (b) { b.setAttribute("aria-pressed", b.lang === code); });
  Object.keys(legends).forEach(function (group) { legends[group].textContent = question(group); });
  Object.keys(buttons).forEach(function (tag) { var b = buttons[tag]; b.lastChild.textContent = b.title = clueName(tag); });
  render();
}

/* Storage can be switched off; the game must still run. */
var remember = function (key, value) { try { localStorage.setItem(key, value); } catch (e) {} };
var remembered = function (key) { try { return localStorage.getItem(key); } catch (e) { return null; } };

Object.keys(SETS).forEach(function (name) {
  var b = Object.assign(document.createElement("button"), { type: "button", className: "btn", value: name });
  b.addEventListener("click", function () {
    if (name === set) return;
    remember("set", set = name);
    buildClues();
    setLang(lang);
  });
  $("sets").appendChild(b);
});

Object.keys(LANGS).forEach(function (code) {
  var b = Object.assign(document.createElement("button"), { type: "button", className: "btn", textContent: LANGS[code].self, lang: code });
  b.addEventListener("click", function () { remember("lang", code); setLang(code); });
  $("langs").appendChild(b);
});
var asked = function (key) {
  var found = new RegExp("[?&]" + key + "=([^&#]*)").exec(location.search);
  return found && found[1];
};
set = [asked("set"), remembered("set")].find(function (name) { return own(SETS, name || ""); }) || "animals";
buildClues();
setLang([asked("lang"), remembered("lang"), navigator.language.slice(0, 2)].find(function (code) { return code && own(LANGS, code); }) || "en");
