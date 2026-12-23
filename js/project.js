// Builds a case-study page from projects.js. URL: project.html?p=<id>
import { projects, SECTIONS } from './projects.js?v=20261223a';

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

document.title = `${p.title} — Bidisha Chowdhury`;
// one or more buttons; the first is the main one
const ctaList = p.ctas || (p.cta ? [p.cta] : []);
const ctas = ctaList.length ? `<p class="case__cta">${ctaList.map((c, k) =>
  `<a href="${c.href}"${k ? ' class="alt"' : ''}>${c.label} →</a>`).join('')}</p>` : '';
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
    ${p.link ? `<div><dt>Live</dt><dd><a class="case__live" href="${p.link}" target="_blank" rel="noopener">View the final website ↗</a></dd></div>` : ''}
  </dl>
  ${p.gallery
    ? `${p.heroTop ? `<figure class="case__heroimg"><img src="${p.hero}" alt="${p.heroAlt || p.title}">${p.heroCaption ? `<figcaption>${fmt(p.heroCaption)}</figcaption>` : ''}</figure>` : ''}<div class="case__gallery${p.gallery.some(g => g.half) ? ' case__gallery--pairs' : ''}">${p.gallery.map(g => `
    ${g.essay ? `<article class="case__essay"><h3>${g.essay.title}</h3>${g.essay.body.map(t => `<p>${fmt(t)}</p>`).join('')}${g.essay.refs ? `<h4>References</h4><ol>${g.essay.refs.map(r => `<li>${r}</li>`).join('')}</ol>` : ''}</article>` : `
    <figure class="case__viz${g.half ? ' case__viz--half' : ''}${g.join ? ' case__viz--join' : ''}">${g.label ? `<h3>${g.label}</h3>` : ''}${g.img ? `<a href="${g.img}" target="_blank" rel="noopener" title="Open full size"><img src="${g.img}" alt="${g.title}" loading="lazy"></a>` : `<iframe src="${g.src}" title="${g.title}" loading="eager"></iframe>`}${g.cap ? `<figcaption>${g.kicker ? `<span>${g.kicker}</span>` : ''}${fmt(g.cap)}</figcaption>` : ''}</figure>`}`).join('')}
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
