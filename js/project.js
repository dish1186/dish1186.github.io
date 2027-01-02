// Builds a case-study page from projects.js. URL: project.html?p=<id>
import { projects, SECTIONS } from './projects.js?v=20270102b';

const id = new URLSearchParams(location.search).get('p');
const i = Math.max(0, projects.findIndex(p => p.id === id));
const p = projects[i];
// next project follows the home page order: section by section, then anything unsorted
const sectionIds = SECTIONS.flatMap(s => s.ids);
const order = [...sectionIds, ...projects.map(x => x.id).filter(id => !sectionIds.includes(id))].map(id => projects.find(x => x.id === id)).filter(Boolean);
const next = order[(order.findIndex(x => x.id === p.id) + 1) % order.length];

// [[text]] → highlighted TODO so unfinished bits are easy to spot
const fmt = s => s.replace(/\[\[(.+?)\]\]/g, '<span class="todo">$1</span>').replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

// a block whose lines all start with "- " becomes a bullet list; anything else is a paragraph
const block = par => {
  if (par && par.video) return `<video class="case__essayclip" src="${par.video}"${par.poster ? ` poster="${par.poster}"` : ''} autoplay muted loop playsinline preload="metadata" aria-label="${par.label || ''}"></video>`;
  if (par && par.clips) return `<div class="case__clips">${par.clips.map(c => `<video src="${c.video}"${c.poster ? ` poster="${c.poster}"` : ''} autoplay muted loop playsinline preload="metadata"></video>`).join('')}</div>`;
  const lines = par.split('\n');
  if (!lines.every(l => /^( {2})?- /.test(l))) return `<p>${fmt(par)}</p>`;
  // "  - " (two spaces) nests under the bullet above it
  let html = '<ul>';
  lines.forEach((l, i) => {
    const sub = l.startsWith('  '), next = lines[i + 1], nextSub = next && next.startsWith('  ');
    html += `<li>${fmt(l.replace(/^ *- /, ''))}`;
    if (!sub && nextSub) html += '<ul>';
    else if (sub && !nextSub) html += '</li></ul></li>';
    else html += '</li>';
  });
  return html + '</ul>';
};

// alt text: an explicit alt, else the on-page label, else the caption's first sentence, else the title
const plain = s => String(s || '').replace(/<[^>]+>/g, '').replace(/\[\[|\]\]|\*\*/g, '').replace(/"/g, '&quot;').trim();
const altOf = g => plain(g.alt) || plain(g.label) || plain((g.cap || '').split(/(?<=[.!?])\s/)[0]) || plain(g.title);

document.title = `${p.title} — Bidisha Chowdhury`;
// one or more buttons; the first is the main one
const ctaList = p.ctas || (p.cta ? [p.cta] : []);
const ctas = ctaList.length ? `<p class="case__cta">${ctaList.map((c, k) =>
  `<a href="${c.href}"${k ? ' class="alt"' : ''}>${c.label} →</a>`).join('')}</p>` : '';
// only the first gallery iframe loads up front; the rest wait until they near the viewport
let frameN = 0;
document.getElementById('case').dataset.p = p.id;
document.getElementById('case').innerHTML = `
  <header class="case__head">
    <h1 class="case__title"${p.titleColor ? ` style="color:${p.titleColor}"` : ""}>${p.title}</h1>
    <p class="case__oneliner" data-p="${p.id}">${fmt(p.oneLiner)}</p>
  </header>
  <dl class="case__facts">
    ${p.context ? `<div><dt>Context</dt><dd>${fmt(p.context)}</dd></div>` : ''}
    ${p.role ? `<div><dt>Role</dt><dd>${fmt(p.role)}</dd></div>` : ''}
    <div><dt>When</dt><dd>${fmt(p.duration)}</dd></div>
    ${p.hideTags ? '' : `<div><dt>Tags</dt><dd>${p.tags.join(', ')}</dd></div>`}
    ${p.skills ? `<div class="wide"><dt>Skills</dt><dd>${p.skills.join(' · ')}</dd></div>` : ''}
    ${p.tools ? `<div class="wide"><dt>Tools</dt><dd>${p.tools.join(' · ')}</dd></div>` : ''}
    ${p.link ? `<div${p.link2 ? ' class="wide"' : ''}><dt>Live</dt><dd><a class="case__live" href="${p.link}" target="_blank" rel="noopener">${p.linkLabel || 'View the final website'} ↗</a>${p.link2 ? ` <a class="case__live case__live--alt" href="${p.link2}" target="_blank" rel="noopener">${p.link2Label} ↗</a>` : ''}</dd></div>` : ''}
  </dl>
  ${p.gallery
    ? `${p.heroPair ? `<figure class="case__heropair">${p.heroPair.map(h => h.video ? `<video src="${h.video}"${h.poster ? ` poster="${h.poster}"` : ''}${h.cls ? ` class="${h.cls}"` : ''} autoplay muted loop playsinline preload="auto" aria-label="${h.alt}"></video>` : h.glow ? `<span class="case__glowdev" data-glow='${JSON.stringify(h.glow)}'><img src="${h.img}" alt="${h.alt}"></span>` : `<img src="${h.img}" alt="${h.alt}"${h.cls ? ` class="${h.cls}"` : ''}>`).join('')}</figure>` : p.heroTop ? `<figure class="case__heroimg${p.heroWide ? ' case__heroimg--wide' : ''}"><img src="${p.hero}" alt="${p.heroAlt || p.title}">${p.heroCaption ? `<figcaption>${fmt(p.heroCaption)}</figcaption>` : ''}</figure>` : ''}<div class="case__gallery${p.gallery.some(g => g.half) ? ' case__gallery--pairs' : ''}">${p.gallery.map(g => `
    ${g.section ? `<h2 class="case__sechead">${g.num ? `<span>${g.num}</span>` : ''}${g.section}</h2>` : g.trio ? `<figure class="case__trio" aria-label="${g.title}">${g.trio.map(src => `<img src="${src}" alt="" loading="lazy">`).join('')}${g.cap ? `<figcaption>${fmt(g.cap)}</figcaption>` : ''}</figure>` : g.clips ? `<figure class="case__clips" aria-label="${g.title}">${g.clips.map(c => `<video src="${c.video}"${c.poster ? ` poster="${c.poster}"` : ''} autoplay muted loop playsinline preload="metadata"></video>`).join('')}${g.cap ? `<figcaption>${g.kicker ? `<span>${g.kicker}</span>` : ''}${fmt(g.cap)}</figcaption>` : ''}</figure>` : g.personas ? `<figure class="case__personas" aria-label="${g.title}">${g.head ? `<figcaption class="case__personas-head"><h3>${g.head}</h3>${g.sub ? `<p>${g.sub}</p>` : ''}</figcaption>` : ''}<div class="case__personarow">${g.personas.map(x => `<div class="case__persona"><img src="${x.img}" alt="Illustration of ${x.name}" loading="lazy"><b>${x.name}</b><span class="case__skill" title="Advocacy skill ${x.skill} of 5">${[1,2,3,4,5].map(i => `<i class="${i <= x.skill ? 'on' : ''}"></i>`).join('')}</span><p>${x.line}</p></div>`).join('')}</div></figure>` : g.annotated ? `<figure class="case__annot">${g.annotated.video ? `<video class="case__clip" src="${g.annotated.video}"${g.annotated.poster ? ` poster="${g.annotated.poster}"` : ''} autoplay muted loop playsinline preload="metadata" aria-label="${g.annotated.alt || g.annotated.head}"></video>` : `<a href="${g.annotated.img}" target="_blank" rel="noopener" title="Open full size"><img src="${g.annotated.img}" alt="${g.annotated.alt || ''}" loading="lazy"></a>`}<figcaption><h3>${g.annotated.head}</h3><ul>${g.annotated.notes.map(n => `<li>${n}</li>`).join('')}</ul></figcaption></figure>` : g.beat ? `<section class="case__beat"><h3>${g.beat.num ? `<span class="case__num">${g.beat.num}.</span> ` : ''}${g.beat.head}</h3>${g.beat.body ? `<p>${g.beat.body}</p>` : ''}${g.beat.stats ? `<div class="case__stats">${g.beat.stats.map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>` : ''}${g.beat.source ? `<p class="case__source">${g.beat.source}</p>` : ''}</section>` : g.essay ? `<article class="case__essay${g.essay.title ? '' : ' case__essay--cont'}${g.essay.center ? ' case__essay--center' : ''}${g.essay.paper ? ' case__essay--paper' : ''}${g.essay.quote ? ' case__essay--quote' : ''}${g.essay.cols ? ' case__essay--cols' : ''}">${g.essay.title ? `<h3>${g.essay.title}</h3>` : ''}${g.essay.body.map(block).join('')}${g.essay.refs ? `<h4>References</h4><ol>${g.essay.refs.map(r => `<li>${r}</li>`).join('')}</ol>` : ''}</article>` : g.video ? `
    <figure class="case__viz case__video${g.half ? ' case__viz--half' : ''}${g.blend ? ' case__video--blend' : ''}${g.bare ? ' case__viz--bare' : ''}${g.narrow ? ' case__viz--narrow' : ''}"><video src="${g.video}"${g.poster ? ` poster="${g.poster}"` : ''}${g.loop ? ' autoplay muted loop playsinline preload="auto"' : ' controls playsinline preload="metadata"'} aria-label="${g.title}"></video>${g.cap ? `<figcaption>${g.kicker ? `<span>${g.kicker}</span>` : ''}${fmt(g.cap)}</figcaption>` : ''}</figure>` : g.phones ? `
    <figure class="case__viz case__phones${g.big ? ' case__phones--big' : ''}">${g.label ? `<h3>${g.label}</h3>` : ''}<div class="case__phonerow">${g.phones.map(ph => `<div class="case__phone"><a href="${ph.img}" target="_blank" rel="noopener" title="Open full size"><img src="${ph.img}" alt="${ph.alt || ph.label || g.title}" loading="lazy"></a>${ph.label ? `<p>${fmt(ph.label)}</p>` : ''}${ph.note ? `<p class="case__phonenote">${fmt(ph.note)}</p>` : ''}</div>`).join('')}</div>${g.cap ? `<figcaption>${g.kicker ? `<span>${g.kicker}</span>` : ''}${fmt(g.cap)}</figcaption>` : ''}</figure>` : `
    <figure class="case__viz${g.half ? ' case__viz--half' : ''}${g.bare ? ' case__viz--bare' : ''}${g.narrow ? ' case__viz--narrow' : ''}${g.wide ? ' case__viz--wide' : ''}${g.rounded ? ' case__viz--rounded' : ''}${g.join ? ' case__viz--join' : ''}">${g.label ? `<h3>${g.label}</h3>` : ''}${g.img && /\.gif(\?|$)/.test(g.img) ? `<video class="case__gifclip" src="${g.img.replace(/\.gif(\?|$)/, '.mp4$1')}" poster="${g.img.replace(/\.gif(\?|$)/, '-poster.jpg$1')}" autoplay muted loop playsinline preload="metadata" aria-label="${altOf(g)}"></video>` : g.img ? `<a href="${g.img}" target="_blank" rel="noopener" title="Open full size">${g.imgMobile ? `<picture><source media="(max-width: 640px)" srcset="${g.imgMobile}">` : ''}<img src="${g.img}" alt="${altOf(g)}" loading="lazy">${g.imgMobile ? '</picture>' : ''}</a>` : `<iframe src="${g.src}" title="${g.title}" loading="${frameN++ ? 'lazy' : 'eager'}"${g.auto ? ` class="case__autoframe" scrolling="no" onload="this.style.height=this.contentDocument.documentElement.scrollHeight+'px'"` : ''}></iframe>`}${g.cap || g.kicker ? `<figcaption>${g.kicker ? `<span>${g.kicker}</span>` : ''}${g.cap ? fmt(g.cap) : ''}</figcaption>` : ''}</figure>`}`).join('')}
  </div>`
    : p.heroEmbed
    ? `<figure class="case__hero case__hero--embed"><iframe src="${p.heroEmbed}" title="${p.title}, interactive" loading="eager"></iframe></figure>`
    : `<figure class="case__hero">
    <img src="${p.hero}" alt="${p.title}" onerror="this.parentNode.textContent='Add ${p.hero}'">
  </figure>`}
  ${ctas}
  ${p.sections.map(([h, body, img]) => `
    <section class="case__section">
      <h2>${h}</h2>
      <div>${body.split('\n\n').map(block).join('')}
        ${img ? `<a class="case__imglink" href="${img}" target="_blank" rel="noopener" title="Open full size"><img class="case__img" src="${img}" alt="" loading="lazy"></a>` : ''}</div>
    </section>`).join('')}
  ${p.sections.length ? ctas : ''}
  <nav class="case__nav">
    <a href="index.html#work">← Index</a>
    <a href="project.html?p=${next.id}">Next: ${next.title} →</a>
  </nav>`;

// an embedded hero reports its own height so the frame never scrolls
addEventListener('message', e => {
  const h = e.data && e.data.runnerEmbedHeight;
  const f = [...document.querySelectorAll('.case__hero--embed iframe, .case__viz iframe')].find(f => e.source === f.contentWindow);
  if (h && f) f.style.height = h + 'px';
});

// hero device glows in time with the phone clip: yellow for a soft prompt, red (with a small shake) for an important one
document.querySelectorAll('.case__glowdev').forEach(dev => {
  const vid = dev.parentNode.querySelector('video'); if (!vid) return;
  const cues = JSON.parse(dev.dataset.glow);
  let cur = '';
  const tick = () => {
    const t = vid.currentTime, c = cues.find(([a, b]) => t >= a && t < b);
    const next = c ? c[2] : '';
    if (next !== cur) { dev.classList.remove('is-' + cur); if (next) { void dev.offsetWidth; dev.classList.add('is-' + next); } cur = next; }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

// frames that size to their own content (orb.it wiring diagrams)
addEventListener('resize', () => document.querySelectorAll('.case__autoframe').forEach(f => { try { f.style.height = f.contentDocument.documentElement.scrollHeight + 'px' } catch (e) {} }));

// looping GIFs and clips: a pause/play button on each, paused from the start when the visitor asks for reduced motion,
// and clips pause while off screen
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wrap = el => { const w = document.createElement('span'); w.className = 'case__motion'; el.parentNode.insertBefore(w, el); w.appendChild(el); return w; };
  const button = (w, playing, toggle) => {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'case__motionbtn';
    const set = on => { b.textContent = on ? 'Pause' : 'Play'; b.setAttribute('aria-pressed', on ? 'false' : 'true'); b.setAttribute('aria-label', on ? 'Pause animation' : 'Play animation'); };
    set(playing);
    b.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); set(toggle()); });
    w.appendChild(b);
  };
  const root = document.getElementById('case');
  root.querySelectorAll('video[loop]').forEach(v => {
    let userPaused = reduce;
    if (reduce) { v.removeAttribute('autoplay'); v.pause(); }
    button(wrap(v), !reduce, () => { userPaused = !userPaused; if (userPaused) v.pause(); else v.play().catch(() => {}); return !userPaused; });
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { if (!userPaused) v.play().catch(() => {}); } else v.pause(); }).observe(v);
  });
  root.querySelectorAll('img[src$=".gif"], img[src*=".gif?"]').forEach(img => {
    const gif = img.getAttribute('src');
    const target = img.closest('a') && img.closest('figure') && img.closest('a').contains(img) ? img.closest('a') : img;
    const w = wrap(target);
    const still = () => { try { const c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight; c.getContext('2d').drawImage(img, 0, 0); img.src = c.toDataURL('image/png'); return false; } catch (e) { return true; } };
    let playing = true;
    const freeze = () => { if (img.complete && img.naturalWidth) playing = still(); else img.addEventListener('load', () => { if (!playing) still(); }, { once: true }); playing = false; };
    if (reduce) freeze();
    button(w, !reduce, () => { if (playing) freeze(); else { img.src = gif; playing = true; } return playing; });
  });
})();
