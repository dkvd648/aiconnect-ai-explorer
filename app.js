// Draws the project cards, wires the filter, and gives the AI Connect chat its tools.

import { PROJECTS, projectTools, searchByTechStack } from './projects.js';

const cards = document.getElementById('cards');
const empty = document.getElementById('empty');
const filter = document.getElementById('filter');
const chips = document.getElementById('chips');

const QUICK_FILTERS = ['Voice AI', 'WebSockets', 'RAG', 'iOS', 'Computer vision', 'Twilio'];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function card(project) {
  const article = el('article', 'card');
  article.id = project.id;
  article.append(el('p', 'org', project.organization));
  const title = el('h3');
  const link = el('a', '', project.name);
  link.href = project.url;
  link.target = '_blank';
  link.rel = 'noopener';
  title.append(link);
  article.append(title, el('p', 'tagline', project.tagline), el('p', 'summary', project.summary));

  const list = el('ul', 'highlights');
  for (const item of project.highlights) list.append(el('li', '', item));
  article.append(list);

  const stack = el('ul', 'stack');
  stack.setAttribute('aria-label', 'Tech stack');
  for (const tech of project.stack) stack.append(el('li', '', tech));
  article.append(stack);

  const links = el('p', 'links');
  for (const item of project.links) {
    const a = el('a', '', item.label + ' ↗');
    a.href = item.url;
    a.target = '_blank';
    a.rel = 'noopener';
    links.append(a);
  }
  article.append(links);
  return article;
}

function render(query) {
  const ids = query.trim()
    ? new Set(searchByTechStack({ technology: query }).projects?.map((p) => p.id) ?? [])
    : null;
  const shown = ids ? PROJECTS.filter((p) => ids.has(p.id)) : PROJECTS;
  cards.replaceChildren(...shown.map(card));
  empty.hidden = shown.length > 0;
  for (const chip of chips.querySelectorAll('button')) {
    chip.setAttribute('aria-pressed', String(chip.dataset.query.toLowerCase() === query.trim().toLowerCase()));
  }
}

for (const query of QUICK_FILTERS) {
  const chip = el('button', 'chip', query);
  chip.type = 'button';
  chip.dataset.query = query;
  chip.setAttribute('aria-pressed', 'false');
  chip.addEventListener('click', () => {
    filter.value = filter.value.trim().toLowerCase() === query.toLowerCase() ? '' : query;
    render(filter.value);
  });
  chips.append(chip);
}

filter.addEventListener('input', () => render(filter.value));
render('');

// The element's tools property takes any object with listTools and callTool. It can be set before the
// AI Connect script loads, because the element takes the value over when the script defines it.
document.getElementById('project-chat').tools = projectTools;

if (window.top !== window) {
  document.getElementById('frame-notice').hidden = false;
}
