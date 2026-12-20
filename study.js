'use strict';

const byId = id => document.getElementById(id);
const catalog = JSON.parse(byId('notes-catalog').textContent);
const navigation = byId('question-list');
const partList = byId('part-list');
const lesson = byId('lesson');
const reader = byId('reader');
const article = byId('answer');
const search = byId('search');
const resultPanel = byId('search-results');
const complete = byId('complete');
const progress = byId('progress');
const storageKey = 'sepm-study-reviewed-v1';
const collections = {mock: 'Mock Test', exam: 'Exam Infos', lecture: 'Lectures'};

byId('theme-toggle').addEventListener('click', () => {
  const root = document.documentElement;
  const theme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = theme;
  try {
    localStorage.setItem('sepm-study-theme', theme);
  } catch {
    // The toggle still works for the current visit.
  }
});

const notes = catalog.flatMap(group => group.entries.map(part => {
  const template = byId('note-' + part.id);
  return {...part, group, template, searchText: normalise(template.content.textContent)};
}));
const noteById = new Map(notes.map(note => [note.id, note]));
let active;
let reviewed = new Set();

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) ?? '[]');
  if (Array.isArray(stored)) reviewed = new Set(stored.filter(id => noteById.has(id)));
} catch {
  // The page still keeps progress for the current visit when storage is unavailable.
}

function normalise(value) {
  return value.normalize('NFC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
}

function link(label, id) {
  const element = document.createElement('a');
  element.textContent = label;
  element.href = '#' + id;
  return element;
}

function groupLabel(group, short = false) {
  if (group.number === 0) return short ? '★' : 'Review';
  if (group.mode === 'lecture') return (short ? 'W' : 'Week ') + group.number;
  return (short ? 'Q' : 'Question ') + group.number;
}

function resolveNote() {
  const id = location.hash.slice(1);
  const exact = noteById.get(id);
  if (exact) return exact;

  const groupMatch = /^(mock-|exam-)?q([1-5])$/.exec(id);
  if (groupMatch) {
    const mode = groupMatch[1] === 'mock-' ? 'mock' : 'exam';
    const group = catalog.find(item => item.mode === mode && item.number === Number(groupMatch[2]));
    return noteById.get(group.entries[0].id);
  }
  return notes[0];
}

function renderProgress() {
  const collection = notes.filter(note => note.group.mode === active.group.mode && !note.extra);
  const count = collection.filter(note => reviewed.has(note.id)).length;
  progress.max = collection.length;
  progress.value = count;
  byId('progress-label').textContent = count + ' / ' + collection.length;

  const done = reviewed.has(active.id);
  complete.setAttribute('aria-pressed', String(done));
  complete.textContent = done ? '✓ ဖတ်ပြီး' : 'ဖတ်ပြီးကြောင်း မှတ်ရန်';

  for (const item of partList.querySelectorAll('a')) {
    item.textContent = (reviewed.has(item.dataset.id) ? '✓ ' : '') + item.dataset.label;
  }
}

function renderNote(moveFocus = false) {
  active = resolveNote();
  const {group} = active;
  search.value = '';
  reader.hidden = false;
  resultPanel.hidden = true;
  byId('breadcrumb').textContent = collections[group.mode] + ' / ' + groupLabel(group);
  byId('group-title').textContent = group.title;
  byId('source').href = 'sources/' + encodeURIComponent(group.source);
  article.replaceChildren(active.template.content.cloneNode(true));
  document.title = active.title + ' · SEPM Study Notes';

  for (const item of document.querySelectorAll('[data-collection]')) {
    item.toggleAttribute('aria-current', item.dataset.collection === group.mode);
    if (item.hasAttribute('aria-current')) item.setAttribute('aria-current', 'true');
  }

  navigation.replaceChildren(...catalog.filter(item => item.mode === group.mode).map(item => {
    const itemLink = link('', item.entries[0].id);
    const number = document.createElement('span');
    number.className = 'q-number';
    number.textContent = groupLabel(item, true);
    const title = document.createElement('span');
    title.textContent = item.title;
    itemLink.append(number, title);
    if (item === group) itemLink.setAttribute('aria-current', 'true');
    return itemLink;
  }));

  partList.replaceChildren(...group.entries.map(part => {
    const itemLink = link(part.label, part.id);
    itemLink.dataset.id = part.id;
    itemLink.dataset.label = part.label;
    itemLink.title = part.title;
    if (part.id === active.id) itemLink.setAttribute('aria-current', 'page');
    return itemLink;
  }));

  const order = notes.indexOf(active);
  for (const [id, index] of [['previous', order - 1], ['next', order + 1]]) {
    const target = notes[index];
    const control = byId(id);
    control.style.visibility = target ? '' : 'hidden';
    if (target) control.href = '#' + target.id;
    else control.removeAttribute('href');
  }

  renderProgress();
  if (moveFocus) {
    lesson.focus({preventScroll: true});
    lesson.scrollIntoView({block: 'start'});
  }
}

function renderSearch() {
  const query = normalise(search.value);
  reader.hidden = Boolean(query);
  resultPanel.hidden = !query;
  if (!query) return;

  const words = query.split(' ');
  const matches = notes.filter(note => {
    const context = normalise(collections[note.group.mode] + ' ' + note.group.title + ' ' + note.id + ' ' + note.title);
    return words.every(word => context.includes(word) || note.searchText.includes(word));
  });
  byId('result-count').textContent = matches.length ? matches.length + ' ခု တွေ့တယ်' : 'ကိုက်ညီတဲ့ အပိုင်း မတွေ့ပါ။';
  byId('results').replaceChildren(...matches.map(note => {
    const item = link('', note.id);
    item.className = 'results-item';
    const path = document.createElement('span');
    path.textContent = collections[note.group.mode] + ' · ' + groupLabel(note.group, true) + ' · ' + note.label;
    const title = document.createElement('strong');
    title.textContent = note.title;
    item.append(path, title);
    return item;
  }));
}

complete.addEventListener('click', () => {
  if (!reviewed.delete(active.id)) reviewed.add(active.id);
  try {
    localStorage.setItem(storageKey, JSON.stringify([...reviewed]));
  } catch {
    // In-memory progress is updated even if browser storage is blocked.
  }
  renderProgress();
});

article.addEventListener('submit', event => {
  const form = event.target;
  if (form.id !== 'burndown-exercise') return;
  event.preventDefault();

  const fields = form.querySelectorAll('[data-answer]');
  let correct = 0;
  for (const field of fields) {
    const isCorrect = field.value === field.dataset.answer;
    const feedback = byId(field.getAttribute('aria-describedby'));
    field.setAttribute('aria-invalid', String(!isCorrect));
    feedback.textContent = isCorrect ? 'Correct' : field.value ? 'Try again' : 'Enter an answer';
    if (isCorrect) correct++;
  }

  const result = form.querySelector('.exercise-result');
  result.textContent = correct === fields.length
    ? 'All ' + correct + ' answers are correct.'
    : correct + ' of ' + fields.length + ' answers are correct.';
});

article.addEventListener('reset', event => {
  const form = event.target;
  if (form.id !== 'burndown-exercise') return;
  for (const field of form.querySelectorAll('[data-answer]')) {
    field.removeAttribute('aria-invalid');
    byId(field.getAttribute('aria-describedby')).textContent = '';
  }
  form.querySelector('.exercise-result').textContent = '';
});

search.addEventListener('input', renderSearch);
document.querySelector('.search').addEventListener('submit', event => {
  event.preventDefault();
  byId('results').querySelector('a')?.focus();
});
document.addEventListener('keydown', event => {
  if (event.key === '/' && !event.ctrlKey && !event.metaKey && !event.altKey && !event.target.matches('input, textarea, [contenteditable]')) {
    event.preventDefault();
    search.focus();
  }
  if (event.key === 'Escape' && !resultPanel.hidden) {
    search.value = '';
    renderSearch();
    search.focus();
  }
});
document.querySelector('[data-skip]').addEventListener('click', event => {
  event.preventDefault();
  lesson.focus();
});
document.addEventListener('click', event => {
  const selected = event.target.closest('a[href^="#"]');
  if (selected && !event.metaKey && !event.ctrlKey && selected.hash === location.hash && !resultPanel.hidden) {
    renderNote(true);
  }
});
if (matchMedia('(max-width: 810px)').matches) document.querySelector('.index').open = false;
window.addEventListener('hashchange', () => renderNote(true));
renderNote();
