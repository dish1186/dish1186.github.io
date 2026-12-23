// Cover: the statement paragraph flows around a shape.
// Pretext measures and breaks the lines; we only position <span>s.
// Docs: github.com/chenglou/pretext  (v1.0.0 signature: layoutNextLine(prepared, maxWidth, cursor))
import { prepareWithSegments, layoutNextLine } from
  'https://cdn.jsdelivr.net/npm/@chenglou/pretext@1.0.0/dist/layout.js';

// ---------- settings you can play with ----------
const SHAPE = 'nerve';      // 'nerve' = vagus line + cursor orb · 'orbs' = two drifting orbs
const LINE_HEIGHT = 1.22;   // multiple of font size
const GAP = 14;             // px of air between text and a shape
const NERVE_GAP = 10;       // px of air either side of the nerve line
const MIN_SLOT = 5;       // skip gaps narrower than this many ems (avoids 1-word slivers)
const JUSTIFY = true;       // stretch word spacing so text hugs the nerve on both sides
const MAX_STRETCH = 0.35;   // most extra space per gap, in ems; looser lines stay flush left
const FOLLOW = 0.08;        // how fast the orb chases the cursor (0–1)
const REPEAT_TEXT = true;   // loop the paragraph so it fills the whole cover

const stage = document.querySelector('.cover__stage');
const linesEl = document.querySelector('.cover__lines');
const source = document.getElementById('cover-text');
const orbEls = [...document.querySelectorAll('.orb')];
const nerveSvg = document.querySelector('.nerve');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

document.documentElement.classList.add('js-cover', `shape-${SHAPE}`);

const text = source.textContent.replace(/\s+/g, ' ').trim();
let prepared, fontPx, letterPx, W, H, time = 0;

// ---------- shape 1: orbs (circles) ----------
const orbs = [
  { x: 0, y: 0, r: 0, tx: 0, ty: 0, scale: 0.17 },   // A: follows the cursor
  { x: 0, y: 0, r: 0, scale: 0.11, phase: 1.7 },      // B: drifts (orbs mode only)
];
const activeOrbs = () => SHAPE === 'orbs' ? orbs : [orbs[0]];

// ---------- shape 2: the vagus nerve (polylines) ----------
// Coordinates are 0–1 of the cover's width/height. Edit these to redraw the nerve.
// trunk: runs top to bottom. branches: [start height on trunk, end x, end y, bend]
const TRUNK = { x: 0.58, sway: 0.05, waves: 2.2 };
const BRANCHES = [
  [0.16, 0.80, 0.10, 0.06],   // up toward ear / throat
  [0.30, 0.38, 0.40, -0.05],  // heart
  [0.42, 0.78, 0.52, 0.05],   // lungs
  [0.58, 0.44, 0.74, -0.04],  // stomach
  [0.70, 0.74, 0.90, 0.05],   // gut
];

// On phones the trunk moves right so the left column stays readable
const narrow = () => W < 600;
const tx0 = () => narrow() ? 0.84 : TRUNK.x;
const branchX = ex => narrow() ? tx0() + (ex - TRUNK.x) * 0.55 : ex;

function trunkX(v, t) {   // v = 0–1 down the page
  return tx0() + TRUNK.sway * Math.sin(v * Math.PI * TRUNK.waves + 0.6)
    + 0.008 * Math.sin(t * 0.7 + v * 5);   // slow "breathing"
}

// Returns the nerve as lists of [x, y] points in pixels
function nervePaths(t) {
  const N = 48, paths = [];
  const trunk = [];
  for (let i = 0; i <= N; i++) { const v = i / N; trunk.push([trunkX(v, t) * W, v * H]); }
  paths.push(trunk);
  for (let [v0, ex, ey, bend] of BRANCHES) {
    const sx = trunkX(v0, t), sy = v0;
    ex = branchX(ex);
    const mx = (sx + ex) / 2, my = (sy + ey) / 2 - Math.abs(bend);   // control point
    const pts = [];
    for (let i = 0; i <= 16; i++) {
      const u = i / 16, a = (1 - u) ** 2, b = 2 * (1 - u) * u, c = u * u;
      const wob = 0.004 * Math.sin(t * 0.9 + u * 6);
      pts.push([(a * sx + b * (mx + bend) + c * ex + wob) * W, (a * sy + b * my + c * ey) * H]);
    }
    paths.push(pts);
  }
  return paths;
}

let paths = [];

// ---------- the core: which x-ranges are blocked on one line band ----------
function blocked(y0, y1) {
  const out = [];
  for (const o of activeOrbs()) {
    const R = o.r + GAP;
    const dy = o.y < y0 ? y0 - o.y : o.y > y1 ? o.y - y1 : 0;
    if (dy < R) { const h = Math.sqrt(R * R - dy * dy); out.push([o.x - h, o.x + h]); }
  }
  if (SHAPE === 'nerve') {
    for (const pts of paths) {
      for (let i = 1; i < pts.length; i++) {
        const [ax, ay] = pts[i - 1], [bx, by] = pts[i];
        const lo = Math.min(ay, by), hi = Math.max(ay, by);
        if (hi < y0 || lo > y1) continue;
        // x at the part of this segment that sits inside the band
        const xAt = y => ay === by ? ax : ax + (bx - ax) * (y - ay) / (by - ay);
        const xa = xAt(Math.max(lo, y0)), xb = xAt(Math.min(hi, y1));
        out.push([Math.min(xa, xb) - NERVE_GAP, Math.max(xa, xb) + NERVE_GAP]);
      }
    }
  }
  return out;
}

// Free slots = page width minus every blocked range
function freeSlots(y0, y1) {
  let slots = [[0, W]];
  for (const [a, b] of blocked(y0, y1)) {
    const next = [];
    for (const [s, e] of slots) {
      if (b <= s || a >= e) { next.push([s, e]); continue; }
      if (a > s) next.push([s, a]);
      if (b < e) next.push([b, e]);
    }
    slots = next;
  }
  return slots.filter(([s, e]) => e - s >= MIN_SLOT * fontPx);
}

function measure() {
  W = stage.clientWidth;
  H = stage.clientHeight;
  const cs = getComputedStyle(linesEl);
  fontPx = parseFloat(cs.fontSize);
  // Pretext measures without CSS letter-spacing, so we add it back per character
  letterPx = parseFloat(cs.letterSpacing) || 0;
  // Canvas font shorthand must match the CSS font exactly
  prepared = prepareWithSegments(text + ' ', `${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`);
  const base = Math.min(W, H * 1.6);
  orbs.forEach(o => { o.r = base * o.scale * (SHAPE === 'nerve' ? 0.75 : 1); });
  if (!orbs[0].x) {
    orbs[0].x = orbs[0].tx = W * (SHAPE === 'nerve' ? 0.25 : 0.62);
    orbs[0].y = orbs[0].ty = H * 0.45;
  }
  nerveSvg?.setAttribute('viewBox', `0 0 ${W} ${H}`);
}

// Reuse spans between frames instead of rebuilding the DOM
const pool = [];
function span(i) {
  if (!pool[i]) { pool[i] = document.createElement('span'); linesEl.appendChild(pool[i]); }
  return pool[i];
}

function render() {
  if (SHAPE === 'nerve') {
    paths = nervePaths(time);
    nerveSvg.innerHTML = paths.map(p =>
      `<polyline points="${p.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ')}"/>`).join('');
  }

  const lh = fontPx * LINE_HEIGHT;
  let cursor = { segmentIndex: 0, graphemeIndex: 0 };
  let n = 0, done = false, skipped = 0;

  for (let y = 0; y + fontPx <= H && !done; y += lh) {
    for (const [s, e] of freeSlots(y, y + lh)) {
      let line = layoutNextLine(prepared, e - s, cursor);
      if (!line) {
        if (!REPEAT_TEXT) { done = true; break; }
        cursor = { segmentIndex: 0, graphemeIndex: 0 };   // start the paragraph again
        line = layoutNextLine(prepared, e - s, cursor);
        if (!line) { done = true; break; }
      }
      // Don't split a word across a gap: if the line ends mid-word, leave this slot empty.
      // After a few empty slots in a row, accept the split so one long word can't stall the cover.
      if (line.end.graphemeIndex > 0 && skipped < 4) { skipped++; continue; }
      skipped = 0;

      const text = line.text.trimEnd();
      const width = line.width + letterPx * [...text].length;   // what the browser will draw
      const gaps = (text.match(/ /g) || []).length;
      const extra = (e - s) - width;
      let wordSpacing = 0;
      if (JUSTIFY && gaps && extra > 0 && extra / gaps <= MAX_STRETCH * fontPx) {
        wordSpacing = extra / gaps;                   // fill the slot edge to edge
      }
      const x = s;

      const el = span(n++);
      if (el.textContent !== text) el.textContent = text;
      el.style.wordSpacing = wordSpacing ? `${wordSpacing}px` : '';
      el.style.transform = `translate(${x}px, ${y}px)`;
      el.style.display = '';
      cursor = line.end;
    }
  }
  for (let i = n; i < pool.length; i++) pool[i].style.display = 'none';

  orbs.forEach((o, i) => {
    const el = orbEls[i];
    if (!el) return;
    if (!activeOrbs().includes(o)) { el.style.display = 'none'; return; }
    const d = o.r * 2.6;   // visual size, bigger than the hit circle
    el.style.width = el.style.height = `${d}px`;
    el.style.transform = `translate(${o.x - d / 2}px, ${o.y - d / 2}px)`;
  });
}

// ---------- motion ----------
stage.parentElement.addEventListener('pointermove', e => {
  const r = stage.getBoundingClientRect();
  orbs[0].tx = e.clientX - r.left;
  orbs[0].ty = e.clientY - r.top;
});

function tick(t) {
  time = t / 1000;
  const a = orbs[0], b = orbs[1];
  a.x += (a.tx - a.x) * FOLLOW;
  a.y += (a.ty - a.y) * FOLLOW;
  b.x = W * (0.3 + 0.18 * Math.sin(time * 0.23 + b.phase));
  b.y = H * (0.6 + 0.22 * Math.sin(time * 0.31));
  render();
  if (onScreen) requestAnimationFrame(tick);
  else running = false;
}

// Stop animating once the cover scrolls out of view; restart when it comes back
let onScreen = true, running = false;
function start() { if (prepared && !running && !reduceMotion) { running = true; requestAnimationFrame(tick); } }
new IntersectionObserver(([entry]) => {
  onScreen = entry.isIntersecting;
  if (onScreen) start();
}).observe(stage);

await document.fonts.ready;
measure();
orbs[1].x = W * 0.3; orbs[1].y = H * 0.65;
render();
addEventListener('resize', () => { measure(); render(); });
start();
