# Portfolio: Bidisha Chowdhury

Plain HTML, CSS and JavaScript. No build step and no framework, so it runs on
GitHub Pages as-is. The cover text flows around a vagus-nerve line and a
cursor-following orb using [Pretext](https://github.com/chenglou/pretext),
loaded from a CDN.

```
site/
├── index.html              cover + work index + about
├── project.html            one template for every case study (project.html?p=<id>)
├── css/style.css           all styles; design tokens at the top
├── js/
│   ├── cover.js            the Pretext cover (settings at the top)
│   ├── projects.js         ALL project content lives here
│   ├── index.js            renders the work index
│   └── project.js          renders a case study
├── assets/
│   ├── projects/<id>/      hero.jpg + process/ for each project
│   ├── cv/cv.pdf
│   ├── fonts/              self-hosted .woff2, if you add any
│   └── meta/               favicon, og-image.jpg for link previews
├── archive/                pieces you keep from the v7 site
├── notes/                  drafts not on the site yet (public if the repo is)
├── .gitignore
└── README.md
```

Your old v7 site is untouched one level up, in `~/portfolio/`.

## 1. Run it locally

ES modules don't load from `file://`, so open it through a local server.

**VS Code:** install the *Live Server* extension → right-click `index.html` → *Open with Live Server*.

**Terminal:**
```bash
cd ~/portfolio/site
python3 -m http.server 8000
# open http://localhost:8000
```

## 2. Put it on your existing site

Your site is `bidisha-chowdhury.github.io`, served by GitHub Pages from the repo root.

`~/portfolio/site` is the folder that becomes the website. Two ways in:

**A. Replace the live site (when you're ready to launch)**
1. Clone the repo somewhere: `git clone https://github.com/bidisha-chowdhury/bidisha-chowdhury.github.io`
2. In the clone, save the old version: `git checkout -b v7-archive && git push -u origin v7-archive && git checkout main`
3. Copy everything inside `site/` into the clone's root (replacing the old files).
4. `git add . && git commit -m "New portfolio: Pretext cover" && git push`
5. Live in a minute or two at bidisha-chowdhury.github.io. Check the *Actions* tab if it isn't.

**B. Work on it privately first**
`cd ~/portfolio/site && git init`, then push it to a new repo and turn on
Pages (Settings → Pages → Deploy from branch → `main` / root). Swap it in
with option A when it's done.

**Case matters on GitHub Pages** (it bit you before): `Hero.JPG` ≠ `hero.jpg`.
Use lowercase file names everywhere.

## 3. Edit content

- **Cover text:** the `<p id="cover-text">` paragraph in `index.html`. Rewrite it in your voice. It loops to fill the screen.
- **Projects:** edit `js/projects.js`. Each project has `id`, `title`, `oneLiner`, `context`, `role`, `duration`, `tags`, `hero`, optional `link`, and `sections` as `[heading, text]` pairs. Separate paragraphs with a blank line (`\n\n`).
- **TODOs:** anything in `[[double brackets]]` shows as a yellow highlight on the page, so gaps are obvious. Before sharing, search the file for `[[` and make sure none are left.
- **Images:** `assets/projects/<id>/hero.jpg`, process shots in `assets/projects/<id>/process/`. Export at around 2400px wide and under 500 KB (JPG/WebP).
- **CV and email:** add `assets/cv/cv.pdf` and change `you@example.com` in `index.html`.

Facts in `projects.js` come from your project-context docs. Roles marked TODO
(orb.it, Crowd Signal, E-Stim) still need your confirmation before going public.

## 4. Tune the cover

The top of `js/cover.js`:

| Setting | Does |
|---|---|
| `SHAPE` | `'nerve'` (vagus line + cursor orb) or `'orbs'` (two drifting orbs) |
| `NERVE_GAP` | air either side of the nerve line |
| `LINE_HEIGHT` | line spacing |
| `GAP` | air between text and orb |
| `MIN_SLOT` | narrowest gap text will fill, in ems (scales with text size) |
| `JUSTIFY` | stretch word spacing so lines run edge to edge and hug the nerve |
| `MAX_STRETCH` | most extra space per word gap, in ems; looser lines stay flush left |
| `FOLLOW` | how fast the red orb chases the cursor |
| `REPEAT_TEXT` | loop the paragraph, or stop when it runs out |

Colors and text size are CSS variables at the top of `style.css` (`--orb-a`, `--orb-b`, `--cover-size`).

**How it works:** for each line band, `freeSlots()` subtracts every orb's
circle from the page width. Each leftover slot gets the next line from
`layoutNextLine(prepared, width, cursor)`, and the cursor carries over so the
text continues from slot to slot. If a slot would split a word, it's left empty.

**Redrawing the nerve:** edit `TRUNK` and `BRANCHES` in `cover.js`. Coordinates
are 0–1 of the cover's width and height. Each branch is `[where it leaves the
trunk (0 = top, 1 = bottom), end x, end y, bend]`. On phones the trunk moves to
the right edge so the text column stays readable.

**Any other shape:** add it to `blocked()`. Anything works if you can say "at
height y, these x-ranges are blocked": an image's outline, an SVG path traced
from your painting, a hand.

**Pretext gotchas**
- Pinned to `1.0.0`. In 1.0 the argument order is `layoutNextLine(prepared, maxWidth, cursor)`. Older tutorials pass the cursor second.
- The canvas font string must match the CSS font exactly. `cover.js` reads it from computed style, so change the font in CSS only.
- With a web font, keep the `await document.fonts.ready` line, or measurements will be off.
- Users with *reduce motion* on get a still cover. The animation also pauses while the cover is scrolled out of view.
- Canvas measuring ignores CSS `letter-spacing`. `cover.js` adds it back per character, so you can change `letter-spacing` on `.cover__lines` safely.

## 5. Next steps

- [ ] Rewrite the cover paragraph and About in your own words
- [ ] Clear the `[[TODO]]`s, starting with your role on team projects
- [ ] Hero images for all six projects
- [ ] Bring in what still works from v7 (emotion orbs, tabs, emotional-map.png) via `archive/`, or drop it
- [ ] Add Emotional Cartography and earlier work (GE, BME) as a second index section
- [ ] Open Graph image + favicon for link previews
- [ ] Test on a phone and in Safari
