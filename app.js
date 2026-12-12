const $ = id => document.getElementById(id);
const picks = new Set();
const label = {};
const photoCredits = typeof CREDITS === "undefined" ? {} : CREDITS;

for (const [group, question, tags] of GROUPS) {
  const set = document.createElement("fieldset");
  set.append(Object.assign(document.createElement("legend"), { textContent: question }));
  const row = Object.assign(document.createElement("div"), { className: "chips" });
  for (const [key, text] of Object.entries(tags)) {
    const tag = `${group}.${key}`;
    label[tag] = text;
    const b = Object.assign(document.createElement("button"), { type: "button", className: "btn", textContent: text });
    b.dataset.tag = tag;
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", () => {
      picks.has(tag) ? picks.delete(tag) : picks.add(tag);
      b.setAttribute("aria-pressed", picks.has(tag));
      render();
    });
    row.append(b);
  }
  set.append(row);
  $("clues").append(set);
}

$("reset").addEventListener("click", () => {
  picks.clear();
  document.querySelectorAll("[aria-pressed]").forEach(b => b.setAttribute("aria-pressed", "false"));
  render();
});

/* The question whose answers best split the animals still in play. */
function nextQuestion(list) {
  let best = null;
  for (const [group, question, tags] of GROUPS) {
    for (const key of Object.keys(tags)) {
      const tag = `${group}.${key}`;
      const n = list.filter(a => a.tags.includes(tag)).length;
      const score = Math.min(n, list.length - n);
      if (!picks.has(tag) && score > 0 && (!best || score > best.score)) best = { score, question };
    }
  }
  return best ? best.question : "";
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
    frame.setAttribute("aria-label", "Photo. Plus and minus zoom, arrow keys move.");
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
  if (!credit) return mystery("Photo coming soon");
  const img = Object.assign(new Image(), { src: `images/${animal.id}.jpg`, alt: animal.name });
  img.draggable = false;
  img.onload = place;
  img.onerror = () => mystery("Photo coming soon");
  Object.assign(view, { zoom: 1, x: 0.5, y: 0.5 });
  $("photo").replaceChildren(img);
  holds(true);
  const link = Object.assign(document.createElement("a"), { href: credit.source, textContent: "Wikimedia Commons" });
  $("credit").append(`Photo: ${credit.author}, ${credit.license}, `, link);
}

/* Fade clues that no animal has together with the picks. They stay tappable. */
function fade() {
  const fits = matchAnimals(ANIMALS, [...picks]).list.filter(a => !a.missed?.length);
  document.querySelectorAll("[data-tag]").forEach(b => {
    const far = !picks.has(b.dataset.tag) && !fits.some(a => a.tags.includes(b.dataset.tag));
    b.classList.toggle("far", far);
    far ? b.setAttribute("aria-description", "Makes a brand new creature") : b.removeAttribute("aria-description");
  });
}

function render() {
  const { state, list } = matchAnimals(ANIMALS, [...picks]);
  $("reset").disabled = !picks.size;
  $("card").classList.toggle("found", state === "found");
  $("credit").replaceChildren();
  fade();
  if (state === "found") {
    $("title").textContent = `It's a match: ${list[0].name}!`;
    $("hint").textContent = "Zoom in, then drag to look around.";
    return showPhoto(list[0]);
  }
  if (state === "empty") {
    $("title").textContent = "Pick some clues";
    $("hint").textContent = "Who will you make?";
    return mystery("?");
  }
  if (state === "several") {
    $("title").textContent = list.length === 1 ? "Someone is hiding" : `${list.length} animals could be this`;
    $("hint").textContent = list.length === 1 ? "Add one more clue." : `Try answering: ${nextQuestion(list)}`;
    return mystery("?".repeat(Math.min(list.length, 5)));
  }
  const near = list[0];
  $("title").textContent = "You made a brand new creature!";
  $("hint").textContent = `Closest real one: ${near.name}, without "${near.missed.map(t => label[t]).join('" and "')}".`;
  mystery("New!");
}
