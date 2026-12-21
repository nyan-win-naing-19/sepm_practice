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
const languagePicker = byId('study-language');
const storageKey = 'sepm-study-reviewed-v1';
const languageKey = 'sepm-study-language';
const interfaceCopy = {
  my: {
    mock:'Mock Test', exam:'Exam Infos', lecture:'Lectures', skip:'စာအုပ်စုဆီ သွားရန်',
    collections:'စာအုပ်စုများ', progress:'ပြန်ကြည့်ပြီးသောအပိုင်း', index:'မေးခွန်းများ',
    reader:'စာဖတ်ရန်', source:'မူရင်းဖိုင် ↗', parts:'မေးခွန်းခွဲများ',
    previous:'← ရှေ့အပိုင်း', next:'နောက်အပိုင်း →', searchResults:'ရှာဖွေမှုရလဒ်',
    searchLabel:'စာထဲတွင် ရှာရန်', placeholder:'မေးခွန်း၊ keyword ရှာရန်', language:'ဘာသာစကား',
    review:'Review', week:'Week', question:'Question', mark:'ဖတ်ပြီးကြောင်း မှတ်ရန်', done:'✓ ဖတ်ပြီး',
    noResults:'ကိုက်ညီတဲ့ အပိုင်း မတွေ့ပါ။', results:n => n + ' ခု တွေ့တယ်'
  },
  en: {
    mock:'Mock Test', exam:'Exam Info', lecture:'Lectures', skip:'Skip to the study note',
    collections:'Study collections', progress:'Notes reviewed', index:'Contents',
    reader:'Study notes', source:'Original source ↗', parts:'Sections',
    previous:'← Previous', next:'Next →', searchResults:'Search results',
    searchLabel:'Search study notes', placeholder:'Search study notes', language:'Language',
    review:'Review', week:'Week', question:'Question', mark:'Mark as reviewed', done:'✓ Reviewed',
    noResults:'No matching notes.', results:n => n + (n === 1 ? ' result' : ' results')
  },
  vi: {
    mock:'Đề thử', exam:'Thông tin thi', lecture:'Bài giảng', skip:'Chuyển đến nội dung học',
    collections:'Nhóm tài liệu', progress:'Mục đã ôn', index:'Mục lục',
    reader:'Ghi chú ôn tập', source:'Tài liệu gốc ↗', parts:'Các phần',
    previous:'← Phần trước', next:'Phần sau →', searchResults:'Kết quả tìm kiếm',
    searchLabel:'Tìm trong ghi chú', placeholder:'Tìm trong ghi chú', language:'Ngôn ngữ',
    review:'Ôn tập', week:'Tuần', question:'Câu',
    mark:'Đánh dấu đã ôn', done:'✓ Đã ôn',
    noResults:'Không tìm thấy ghi chú phù hợp.', results:n => n + ' kết quả'
  }
};
const vietnameseGroupTitles = {
  mock: ['Bảo tàng mở cửa lại', 'Biểu đồ burndown', 'Đặt lớp FitZone', 'Phòng khám Lotus', 'Khám từ xa ở nông thôn'],
  exam: ['Phương pháp phát triển', 'Đường găng và thời lượng', 'Giám sát và kiểm soát dự án', 'Độ dự trữ và tiến độ', 'Chuẩn bị demo công khai'],
  lecture: ['Ôn thi nhanh', 'Nhập môn quản lý dự án', 'Khởi tạo và tính khả thi', 'Lập kế hoạch dự án', 'User story, backlog và ước lượng', 'Burndown và lập kế hoạch Agile', 'Theo dõi tiến độ', 'Quản lý thay đổi và rủi ro']
};
const exerciseCopy = {
  en: {correct:'Correct', incorrect:'Try again', empty:'Enter an answer', result:(n, total) =>
    n === total ? 'All ' + n + ' answers are correct.' : n + ' of ' + total + ' answers are correct.'},
  vi: {correct:'Đúng', incorrect:'Thử lại', empty:'Hãy nhập đáp án', result:(n, total) =>
    n === total ? 'Bạn trả lời đúng cả ' + n + ' câu.' : 'Bạn trả lời đúng ' + n + '/' + total + ' câu.'}
};

let language = 'my';
try {
  const savedLanguage = localStorage.getItem(languageKey);
  if (Object.hasOwn(interfaceCopy, savedLanguage)) language = savedLanguage;
} catch {
  // Language selection works for the current visit without browser storage.
}

const notes = catalog.flatMap(group => group.entries.map(part => {
  const template = byId('note-' + part.id);
  return {...part, group, template};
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
  let text = value.normalize('NFC').toLocaleLowerCase();
  if (language === 'vi') text = text.normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  return text.replace(/\s+/g, ' ').trim();
}

function copy() {
  return interfaceCopy[language];
}

function edition(note) {
  return language === 'my' ? null : noteEditions[note.id]?.[language];
}

function groupTitle(group) {
  if (language !== 'vi') return group.title;
  const index = group.mode === 'lecture' ? group.number : group.number - 1;
  return vietnameseGroupTitles[group.mode][index];
}

function partLabel(part) {
  if (language !== 'vi') return part.label;
  const labels = {
    Scenario:'Tình huống', Numbers:'Numbers trên Mac', 'Scope creep':'Scope creep',
    'Earlier example':'Ví dụ trước', 'Summary & formulas':'Tóm tắt và công thức',
    'Lecture notes':'Ghi chú bài giảng', 'Burndown exercise':'Bài tập burndown'
  };
  const numbered = /^(\d+) · /.exec(part.label);
  return numbered ? numbered[1] + ' · ' + (edition(part)?.title ?? part.title) : labels[part.label] ?? part.label;
}

function applyLanguage() {
  document.documentElement.lang = language;
  const text = copy();
  languagePicker.setAttribute('aria-label', text.language);
  for (const button of languagePicker.querySelectorAll('[data-language]')) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  search.setAttribute('aria-label', text.searchLabel);
  search.setAttribute('placeholder', text.placeholder);
  for (const el of document.querySelectorAll('[data-copy]')) el.textContent = text[el.dataset.copy];
  for (const el of document.querySelectorAll('[data-copy-label]')) el.setAttribute('aria-label', text[el.dataset.copyLabel]);
}

function link(label, id) {
  const element = document.createElement('a');
  element.textContent = label;
  element.href = '#' + id;
  return element;
}

function groupLabel(group, short = false) {
  const text = copy();
  if (group.number === 0) return short ? '★' : text.review;
  const lecture = group.mode === 'lecture';
  const prefix = short ? (language === 'vi' ? (lecture ? 'T' : 'C') : (lecture ? 'W' : 'Q')) : (lecture ? text.week : text.question) + ' ';
  return prefix + group.number;
}

function highlightFormulas() {
  for (const code of article.querySelectorAll(':not(pre) > code')) {
    const formula = code.textContent;
    if (!/[=+−×÷^]/.test(formula)) continue;
    const tokens = formula.matchAll(/\b(?:max|min|ceil)\b|\p{Nd}+(?:[.,]\p{Nd}+)?%?|[=+−×÷^]/gu);
    const children = [];
    let position = 0;
    for (const token of tokens) {
      children.push(formula.slice(position, token.index));
      const span = document.createElement('span');
      span.className = /^\p{Nd}/u.test(token[0]) ? 'formula-number'
        : /^[a-z]/.test(token[0]) ? 'formula-function' : 'formula-operator';
      span.textContent = token[0];
      children.push(span);
      position = token.index + token[0].length;
    }
    children.push(formula.slice(position));
    code.replaceChildren(...children);
  }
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
  complete.textContent = done ? copy().done : copy().mark;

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
  byId('breadcrumb').textContent = copy()[group.mode] + ' / ' + groupLabel(group);
  byId('group-title').textContent = groupTitle(group);
  byId('source').href = 'sources/' + encodeURIComponent(group.source);
  const translated = edition(active);
  article.lang = translated ? language : 'my';
  if (translated) article.innerHTML = translated.html;
  else article.replaceChildren(active.template.content.cloneNode(true));
  highlightFormulas();
  document.title = (translated?.title ?? active.title) + ' · SEPM Exam Review';

  for (const item of document.querySelectorAll('[data-collection]')) {
    item.textContent = copy()[item.dataset.collection];
    item.toggleAttribute('aria-current', item.dataset.collection === group.mode);
    if (item.hasAttribute('aria-current')) item.setAttribute('aria-current', 'true');
  }

  navigation.replaceChildren(...catalog.filter(item => item.mode === group.mode).map(item => {
    const itemLink = link('', item.entries[0].id);
    const number = document.createElement('span');
    number.className = 'q-number';
    number.textContent = groupLabel(item, true);
    const title = document.createElement('span');
    title.textContent = groupTitle(item);
    itemLink.append(number, title);
    if (item === group) itemLink.setAttribute('aria-current', 'true');
    return itemLink;
  }));

  partList.replaceChildren(...group.entries.map(part => {
    const label = partLabel(part);
    const itemLink = link(label, part.id);
    itemLink.dataset.id = part.id;
    itemLink.dataset.label = label;
    itemLink.title = edition(part)?.title ?? part.title;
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
    const translated = edition(note);
    const context = normalise(copy()[note.group.mode] + ' ' + groupTitle(note.group) + ' ' + note.id + ' ' + (translated?.title ?? note.title));
    const body = normalise(translated?.searchText ?? note.template.content.textContent);
    return words.every(word => context.includes(word) || body.includes(word));
  });
  byId('result-count').textContent = matches.length ? copy().results(matches.length) : copy().noResults;
  byId('results').replaceChildren(...matches.map(note => {
    const item = link('', note.id);
    item.className = 'results-item';
    const path = document.createElement('span');
    path.textContent = copy()[note.group.mode] + ' · ' + groupLabel(note.group, true) + ' · ' + partLabel(note);
    const title = document.createElement('strong');
    title.textContent = edition(note)?.title ?? note.title;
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

  const text = exerciseCopy[language === 'vi' ? 'vi' : 'en'];
  const fields = form.querySelectorAll('[data-answer]');
  let correct = 0;
  for (const field of fields) {
    const isCorrect = field.value === field.dataset.answer;
    const feedback = byId(field.getAttribute('aria-describedby'));
    field.setAttribute('aria-invalid', String(!isCorrect));
    feedback.textContent = isCorrect ? text.correct : field.value ? text.incorrect : text.empty;
    if (isCorrect) correct++;
  }

  const result = form.querySelector('.exercise-result');
  result.textContent = text.result(correct, fields.length);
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

languagePicker.addEventListener('click', event => {
  const button = event.target.closest('[data-language]');
  if (!button || button.dataset.language === language) return;
  language = button.dataset.language;
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // The language remains active for the current visit.
  }
  const query = search.value;
  applyLanguage();
  renderNote();
  if (query) {
    search.value = query;
    renderSearch();
  }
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
applyLanguage();
renderNote();
