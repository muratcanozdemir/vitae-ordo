# Creature maker

A children's game: pick clues, and a photo appears when exactly one animal, plant, bug or dinosaur fits. Look-alikes that no clue can separate are shown together.

- Play: open `index.html`. No build step.
- Old browsers: it is meant to run on iOS 9 Safari, so keep the scripts free of arrows, `let`, `const`, spread and newer DOM calls, give `oklch()` colours a plain fallback in `tokens.css`, and check the no-grid rules at the end of `style.css`.
- Animals and clues: `data.js`. Plants and their clues: `plants.js`; bugs (insects, spiders and other creepy-crawlies) and theirs: `insects.js`; dinosaurs and theirs: `dinosaurs.js`; picture clues: `icons.js`. After editing, run `node tools/check.js` (every animal reachable) and `node tools/combos.js` (what free picking gives), then both again with `plants`, `insects` and `dinosaurs`. `?set=plants`, `?set=insects` or `?set=dinosaurs` in the address opens that set.
- Languages: English, German and Turkish in `i18n.js`; `?lang=de` or `?lang=tr` in the address picks one.
- Photos: `python3 -I tools/fetch_images.py` (delete an image to fetch it again). Credits are in `credits.js` and shown under each photo.
- Release: the repository must be public (on a free plan), then Settings, Pages, deploy from branch `main`, folder `/`.
- Photo credits and licences: [CREDITS.md](CREDITS.md).

## Licences

The code is MIT ([LICENSE](LICENSE)). The photos in `images/` are not: each keeps its own licence, listed in [CREDITS.md](CREDITS.md). The Nunito font is under the SIL Open Font License ([fonts/OFL.txt](fonts/OFL.txt)).
