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

function mystery(text) {
  $("photo").replaceChildren(Object.assign(document.createElement("p"), { className: "mystery", textContent: text }));
}

function showPhoto(animal) {
  const credit = photoCredits[animal.id];
  if (!credit) return mystery("Photo coming soon");
  const img = Object.assign(new Image(), { src: `images/${animal.id}.jpg`, alt: animal.name });
  img.onerror = () => mystery("Photo coming soon");
  $("photo").replaceChildren(img);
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
    $("hint").textContent = "Press start over to make another.";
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
