// effort + shadows visualizations, ported from viz/explore/effort.html
const E = window.EFFORT, W = E.w, H = E.h;
const HOT = "#e2321f", INK = "#161616";
const unpack = b64 => { const b = Uint8Array.from(atob(b64), c => c.charCodeAt(0)), m = new Uint8Array(W * H);
  for (let i = 0; i < W * H; i++) m[i] = (b[i >> 3] >> (7 - (i & 7))) & 1; return m; };
const FR = E.frames.map(unpack);
// ink pixels ranked from the feet up, so the red share fills each runner like a gauge,
// and the same share is filled in every frame of the stride
const RANKED = FR.map(f => { const ids = []; for (let i = 0; i < f.length; i++) if (f[i]) ids.push(i); return ids.sort((a, b) => (b / W | 0) - (a / W | 0) || a - b); });

const fmt = v => v >= 10 ? Math.round(v) : v.toFixed(1);

// three bands, closest to effort first. The order is a judgment (coach interview + sports-science
// literature), not data; within a band, signals run from least to most mentioned.
const BANDS = [
  { name: "Direct", note: "invasive, blood test", sigs: ["Lactate"] },
  { name: "Close", note: "breathing, no needle", sigs: ["Breathing", "Talk test"] },
  { name: "Indirect", note: "stand-ins that drift with heat, hills, fatigue", sigs: ["Power", "RPE / feel", "Heart rate", "Pace"] },
];
const HOW = { "Lactate": "Lactate meter", "Breathing": "Breathing sensor", "Talk test": "Talk test", "Power": "Power footpod",
  "RPE / feel": "Feel", "Heart rate": "Heart-rate strap", "Pace": "GPS watch" };
const READS = { "Lactate": "blood lactate, finger prick", "Breathing": "breathing, chest strap or lab", "Talk test": "breathing, no device", "Power": "running power",
  "RPE / feel": "perceived effort, no device", "Heart rate": "heart rate, strap or watch", "Pace": "pace" };
const BY = Object.fromEntries(E.signals.map(s => [s.name, s]));
const ORDER = [...E.signals].sort((a, b) => b.per1000 - a.per1000);   // most talked about first
const MAX = Math.max(...E.signals.map(s => s.per1000));
const row = document.getElementById("row"), cells = [];
if (row) ORDER.forEach((s, j) => {
  const d = document.createElement("div"); d.className = "cell";
  d.innerHTML = `<canvas width="${W}" height="${H}" role="img" aria-label="${HOW[s.name]}: ${fmt(s.per1000)} per 1,000 messages"></canvas>
    <div class="lab"><h2>${HOW[s.name]}</h2><div class="v">${fmt(s.per1000)}</div></div>`;
  row.appendChild(d);
  // normalized: the most-mentioned signal (pace) fills its runner completely, the rest scale against it
  cells.push({ ctx: d.querySelector("canvas").getContext("2d"), share: s.per1000 / MAX, phase: j % FR.length });
});

function paint(c, k) {
  const f = FR[k], img = c.ctx.createImageData(W, H), px = img.data;
  const hot = new Uint8Array(W * H), n = Math.round(c.share * RANKED[k].length);
  for (let r = 0; r < n; r++) hot[RANKED[k][r]] = 1;
  for (let i = 0; i < W * H; i++) {
    if (!f[i]) continue;
    const o = i * 4, h = hot[i];
    px[o] = h ? 226 : 22; px[o + 1] = h ? 50 : 22; px[o + 2] = h ? 31 : 22; px[o + 3] = 255;
  }
  c.ctx.putImageData(img, 0, 0);
}
let t = 0;   // static: each runner shows one stride frame
const SHADES = [];   // filled in by the shadows section below
const tick = () => { cells.forEach(c => paint(c, (t + c.phase) % FR.length)); SHADES.forEach(s => s(t)); t++; };
tick();

// ---- shadows (after Richard Helmick, "Shadows of a Runner") ----
// Each runner casts a scanline shadow. Its length along the ruler = share of that tool's messages
// that raise a problem with it. Scanlines are split into bands by complaint type, most common
// nearest the feet; the number of lines in a band is proportional to how many messages carry that tag.
const SH = window.SHADOWS, SW = 640, DEPTH = 120, GAP = 1, PAD = 30, SS = 2;   // SS: backing-store scale, so 1-unit scanlines stay crisp
const pct = v => Math.round(v * 100) + "%";
// complaint kinds shared by both tools, so the same color means the same kind of problem
// (palette checked for color-blind separation on this paper color; every band is also labeled)
const KINDS = [
  { k: "trust", name: "Can't trust the numbers", col: "#e2321f", of: ["accuracy", "threshold", "hr", "motion", "talking", "belly"] },
  { k: "sense", name: "Can't make sense of them", col: "#257de0", of: ["interpretation"] },
  { k: "hassle", name: "Hassle to use", col: "#f2a600", of: ["logistics", "contamination", "pricks", "fit"] },
  { k: "tech", name: "App and devices", col: "#008a17", of: ["app"] },
  { k: "cost", name: "Cost, access, support", col: "#6a4ce2", of: ["cost", "price", "support"] },
  { k: "alt", name: "Wants a no-needle stand-in", col: "#00b894", of: ["alternatives"] },
];
const KIND_OF = Object.fromEntries(KINDS.flatMap((K, i) => K.of.map(c => [c, i])));
// same kind order in both shadows (kind first, then biggest complaint first)
SH.tools.forEach(T => T.cats.sort((a, b) => KIND_OF[a[0]] - KIND_OF[b[0]] || b[1] - a[1]));
const LABEL = { app: "app, pairing, sync, battery", threshold: "doubts thresholds or VE data", fit: "strap fit and placement",
  hr: "heart-rate sensor", motion: "body movement skews data", support: "customer support", price: "price",
  talking: "talking skews data", belly: "belly breathing missed",
  accuracy: "readings noisy or doubted", interpretation: "can't make sense of the numbers", cost: "cost or no access",
  alternatives: "wants a no-needle stand-in", logistics: "stopping, gear, a helper", contamination: "sweat contaminates samples", pricks: "finger pricks" };
const lacT = SH.tools[0], twT = SH.tools[1];
if (document.getElementById("shadows")) {
const shhow = document.getElementById("shhow"); if (shhow) shhow.innerHTML = `Shadow length = share of messages that <b>raise a problem</b> with the tool. Bands = kinds of complaint.`;
document.getElementById("kinds").innerHTML = KINDS.map(K => {
  const n = SH.tools.map(T => T.cats.filter(c => KIND_OF[c[0]] === KINDS.indexOf(K)).reduce((a, c) => a + c[1], 0));
  return `<div><i style="background:${K.col}"></i><b>${K.name}</b><span>Lactate ${n[0] || "–"}</span><span>Tymewear ${n[1] || "–"}</span></div>`; }).join("");
const shWrap = document.getElementById("shadows");
// ink extent of each stride frame: ground line, top of head, x of the head
const EXT = FR.map(f => { let top = H, bot = 0, hx = 0, hn = 0;
  for (let i = 0; i < f.length; i++) if (f[i]) { const y = i / W | 0; if (y < top) top = y; if (y > bot) bot = y; }
  for (let x = 0; x < W; x++) for (let y = top; y < top + 6; y++) if (f[y * W + x]) { hx += x; hn++; }
  return { top, bot, hx: hx / hn }; });
const HX = EXT.reduce((a, e) => a + e.hx, 0) / EXT.length;   // one ruler origin for every frame and row
SH.tools.forEach((T, j) => {
  const share = T.complaints / T.n, d = document.createElement("div"); d.className = "sh";
  const tags = T.cats.reduce((a, c) => a + c[1], 0);
  d.innerHTML = `<header><h3>${T.name}</h3><div class="v">${pct(share)}</div>
    <span>${T.complaints.toLocaleString()} of ${T.n.toLocaleString()} messages raise a problem · ${T.complainers} of ${T.authors} people · ${T.years[0]}–${T.years[1]}</span></header>
    <canvas role="img" aria-label="${T.name}: ${pct(share)} of ${T.n} messages raise a problem. Most common: ${T.cats.slice(0, 3).map(c => c[0] + " " + c[1]).join(", ")}"></canvas>`;
  shWrap.appendChild(d);
  const cv = d.querySelector("canvas"), g0 = Math.max(...EXT.map(e => e.bot)) + 1, CH = g0 + DEPTH + PAD;
  cv.width = SW * SS; cv.height = CH * SS; cv.style.aspectRatio = SW + " / " + CH;
  const ctx = cv.getContext("2d"), X0 = 24, span = SW - X0 - HX - 28;
  ctx.scale(SS, SS);
  // band of each scanline: lines split in proportion to tag counts, most common nearest the feet
  const nLines = Math.floor(DEPTH / GAP), band = [];
  // every complaint gets at least one line; the rest are shared out by tag count
  const spare = nLines - 2 * T.cats.length;
  T.cats.forEach(([c, n], k) => { const m = 2 + Math.round(n / tags * spare); for (let q = 0; q < m && band.length < nLines; q++) band.push(k); });
  while (band.length < nLines) band.push(band[band.length - 1]);   // rounding can leave a line or two over
  const draw = t => {
    const k = (t + j * 2) % FR.length, f = FR[k], e = EXT[k], hr = e.bot - e.top;
    ctx.clearRect(0, 0, SW, CH);
    // ruler: 0–100% of messages, measured from under the head
    const r0 = X0 + HX;
    ctx.fillStyle = "#6d6a64"; ctx.font = "700 14px Courier New, monospace"; ctx.textAlign = "center";
    for (let p = 0; p <= 100; p += 25) { const x = r0 + p / 100 * span;
      ctx.fillRect(x, g0 + DEPTH + 4, 1, 6); ctx.fillText(p + "%", x, g0 + DEPTH + 22); }
    ctx.fillRect(r0, g0 + DEPTH + 4, span, 1);
    // runner
    // runner filled from the feet up to the complaint share; the rest greyed out
    const fillY = e.bot + 1 - share * (hr + 1);
    for (let i = 0; i < f.length; i++) if (f[i]) { const y = i / W | 0;
      ctx.fillStyle = y >= fillY ? INK : "#c4c0b8"; ctx.fillRect(X0 + i % W, y - (g0 - 1 - e.bot), 1, 1); }
    // shadow: scanline at depth s samples the runner at height h and shears it right
    const kx = share * span / hr;
    for (let li = 0; li < nLines; li++) {
      const s = li * GAP, h = s / DEPTH * hr, ys = Math.round(e.bot - h);
      if (ys < e.top) break;
      if (li > 0 && band[li] !== band[li - 1]) continue;   // a blank line between complaints
      ctx.fillStyle = KINDS[KIND_OF[T.cats[band[li]][0]]].col;
      const y = g0 + s, row = ys * W;
      let run = -1;
      for (let x = 0; x <= W; x++) {
        const on = x < W && f[row + x];
        if (on && run < 0) run = x;
        if (!on && run >= 0) { ctx.fillRect(X0 + run + h * kx + (HX - e.hx) * h / hr, y, (x - run) + kx * GAP * hr / DEPTH, GAP * .8); run = -1; }
      }
    }
  };
  // band labels as a list under the canvas, in shadow order (feet first)
  d.insertAdjacentHTML("beforeend", `<ul class="shl">${T.cats.map(([c, n]) =>
    `<li><i style="background:${KINDS[KIND_OF[c]].col}"></i>${LABEL[c] || c}&nbsp;<b>${n}</b></li>`).join("")}</ul>`);
  SHADES.push(draw); draw(0);
});
// only the shadow runners stride; skipped for people who ask for reduced motion
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) { let st = 0; setInterval(() => SHADES.forEach(d => d(++st)), 130); }
const credit = document.createElement("p"); credit.className = "credit";
credit.textContent = "After Richard Helmick, “Shadows of a Runner”.";
(shhow || document.getElementById("shadows")).after(credit);

}
const METHOD = [
  ["Data", [
    `Runner row: ${E.n.toLocaleString()} posts and comments from r/AdvancedRunning, Nov 2025–Nov 2026.`,
    `Lactate shadow: ${lacT.n} r/AdvancedRunning and LetsRun messages about measuring blood lactate, ${lacT.years[0]}–${lacT.years[1]}.`,
    `Tymewear shadow: ${twT.n.toLocaleString()} messages from r/Tymewear and Tymewear threads on intervals.icu and TrainerRoad, ${twT.years[0]}–${twT.years[1]}. Company posts removed.`,
    `Usernames hashed. No message text on this page.`,
  ]],
  ["Counting tools", [
    `A message counts once per signal if it matches that signal's keywords, e.g. “heart rate”, “bpm”, “HR”.`,
    `Counts are mentions of the signal a tool reads, not the device by name.`,
    `“Feel” only counts explicit phrases like “RPE” or “run by feel”. Everyday “it felt hard” is not counted.`,
    `Red fill is scaled so the GPS watch fills a whole runner.`,
  ]],
  ["Counting complaints", [
    `“Raises a problem” was tagged by an AI model against a written codebook, then hand-checked.`,
    `A message can carry more than one complaint. Bands and legend counts are tags, not messages.`,
    `Kinds group the codebook tags, e.g. “can't trust the numbers” = lactate accuracy + Tymewear threshold and sensor doubts.`,
    `Praise is not in the shadow (${twT.praise} Tymewear messages praise it).`,
  ]],
  ["Hand-checks", [
    `Signal keywords: pace 10/10, heart rate 9/10, feel 12/12, lactate 12/12, power 10/12, talk test 10/12, breathing 10/12.`,
    `Lactate complaints: 11/12 problem tags right, 6/6 no-problem right.`,
    `Tymewear complaints: 9/12 right after a stricter re-check. r/Tymewear labels: 12/14.`,
  ]],
  ["Sources and framing", [
    `“Gold standard” and “closest proxy” are a judgment from the coach interview and the cited papers, not from the forum data.`,
    `“Gold standard” is debated: Jones et al. (Physiological Reports, 2019) argue critical power is a better boundary.`,
  ]],
  ["Limitations", [
    `Not a fair race: Tymewear talk comes mostly from owners' threads, where people bring problems. Compare bands, not lengths.`,
    `Loud voices: the 10 most frequent complainers wrote ${pct(lacT.top10_share)} of lactate and ${pct(twT.top10_share)} of Tymewear complaints.`,
    `Breathing mentions are not all about effort (8/12 in the check; the rest were congestion or nerves).`,
    `Lactate mostly appears as zone vocabulary (“LT1”, “LT2”), not people measuring it.`,
    `Forum posters are not the whole market. Few mentions does not prove unmet need.`,
  ]],
];
const methodEl = document.getElementById("method");
if (methodEl) methodEl.innerHTML = METHOD.map(([h, xs]) =>
  `<div class="mgroup"><h4>${h}</h4><ul>${xs.map(x => `<li>${x}</li>`).join("")}</ul></div>`).join("");

// tell a parent page (the portfolio overview) how tall this is, so its frame never scrolls
if (parent !== window) {
  const tell = () => parent.postMessage({ runnerEmbedHeight: Math.ceil(document.body.getBoundingClientRect().height) }, "*");
  new ResizeObserver(tell).observe(document.body); addEventListener("load", tell);
}
