const projectForm = document.getElementById('project-filters');
const projectQuery = document.getElementById('project-query');
const projectCount = document.getElementById('project-count');
const projectEmpty = document.getElementById('project-empty');
const categoryButtons = [...projectForm.querySelectorAll('[data-category]')];

function normalize(value) {
  return value.normalize('NFKD').replace(/\p{Mark}/gu, '').toLowerCase();
}

const projects = [...document.querySelectorAll('.project-card')].map((card) => ({
  card,
  category: card.dataset.category,
  keywords: normalize(card.textContent),
}));

let category = 'all';

function showProjects() {
  const terms = normalize(projectQuery.value.trim()).split(/\s+/).filter(Boolean);
  let count = 0;

  for (const project of projects) {
    const inCategory = category === 'all' || project.category === category;
    const visible = inCategory && terms.every((term) => project.keywords.includes(term));
    project.card.hidden = !visible;
    if (visible) count += 1;
  }

  for (const button of categoryButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }

  const label = `${count} ${count === 1 ? 'project' : 'projects'}`;
  if (projectCount.textContent !== label) projectCount.textContent = label;
  projectEmpty.hidden = count !== 0;
}

function saveFilters() {
  if (window.location.protocol === 'file:') return;
  const url = new URL(window.location.href);
  const query = projectQuery.value.trim();

  if (query) url.searchParams.set('q', query);
  else url.searchParams.delete('q');

  if (category !== 'all') url.searchParams.set('category', category);
  else url.searchParams.delete('category');

  if (url.href !== window.location.href) window.history.replaceState(window.history.state, '', url);
}

function updateFilters() {
  showProjects();
  saveFilters();
}

function loadFilters() {
  const params = new URLSearchParams(window.location.search);
  const requested = params.get('category');
  category = categoryButtons.some((button) => button.dataset.category === requested) ? requested : 'all';
  projectQuery.value = (params.get('q') || '').slice(0, projectQuery.maxLength);
  showProjects();
}

projectForm.addEventListener('submit', (event) => {
  event.preventDefault();
  updateFilters();
});

projectQuery.addEventListener('input', updateFilters);

for (const button of categoryButtons) {
  button.addEventListener('click', () => {
    category = button.dataset.category;
    updateFilters();
  });
}

document.getElementById('project-reset').addEventListener('click', () => {
  category = 'all';
  projectQuery.value = '';
  updateFilters();
  projectQuery.focus();
});

window.addEventListener('popstate', loadFilters);
loadFilters();
projectForm.hidden = false;
projectCount.hidden = false;

const contactForm = document.getElementById('contact-form');
const whatsapp = document.getElementById('whatsapp-contact');

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const fields = new FormData(contactForm);
  const draft = new URL(whatsapp.href);
  draft.searchParams.set('text', [
    `Name: ${fields.get('name')}`,
    `Mobile: ${fields.get('phone')}`,
    `Email: ${fields.get('email')}`,
    '',
    fields.get('message'),
  ].join('\n'));
  window.open(draft.href, '_blank', 'noopener,noreferrer');
});

contactForm.hidden = false;
