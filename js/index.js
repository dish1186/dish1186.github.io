// Renders the numbered work index on the home page from projects.js, grouped into sections
import { projects, SECTIONS as ORDER } from './projects.js?v=20261223a';
const SECTIONS = ORDER.map(s => ({ ...s, ids: [...s.ids] }));


const byId = Object.fromEntries(projects.map(p => [p.id, p]));
const placed = new Set(SECTIONS.flatMap(s => s.ids));
const extra = projects.filter(p => !placed.has(p.id)).map(p => p.id);   // anything new and unsorted lands at the end
if (extra.length) SECTIONS.push({ title: 'More work', ids: extra });

let n = 0;
const row = p => `
    <li class="index__row">
      <a href="project.html?p=${p.id}">
        <span class="index__num">${String(++n).padStart(2, '0')}</span>
        <span class="index__title">${p.title}</span>
        <span class="index__line">${p.oneLiner}</span>
        <span class="index__meta">${(p.listTags || p.tags.slice(0, 2)).join(' · ')}<br>${p.year}</span>
      </a>
    </li>`;

document.getElementById('work-list').innerHTML = SECTIONS.map(s => `
  <div class="index__group">
    <h3 class="index__grouptitle">${s.title}</h3>
    <ol class="index__list">${s.ids.filter(id => byId[id]).map(id => row(byId[id])).join('')}
    </ol>
  </div>`).join('');
