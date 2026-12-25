// Cuprinsul articolelor este construit de site.js. Categoriile din index au deja ancore.
const links = [...document.querySelectorAll('.docs-toc a, .docs-hub .docs-nav a')];
const sections = links.map(link => ({ link, target: document.getElementById(decodeURIComponent(link.hash.slice(1))) }));
let current;
function markSection() {
  const visible = sections.filter(({ target }) => target && !target.hidden);
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const section = atEnd ? visible.at(-1) : visible.findLast(({ target }) => target.getBoundingClientRect().top <= 130) || visible[0];
  if (current === section) return;
  current?.link.removeAttribute('aria-current');
  current = section;
  current?.link.setAttribute('aria-current', 'location');
}
if (sections.length) {
  markSection();
  window.addEventListener('scroll', markSection, { passive: true });
  window.addEventListener('resize', markSection);
}

const search = document.querySelector('.help-search');
if (search) {
  const input = search.querySelector('input');
  const clear = search.querySelector('button');
  const count = document.querySelector('.help-count');
  const empty = document.querySelector('.help-empty');
  const nav = document.querySelector('.docs-hub .docs-nav');

  // Acceptăm și „primii pasi” sau „tab live”. Căutarea rămâne în browser.
  const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/[^a-z0-9]+/g, ' ').trim();
  const guides = [...document.querySelectorAll('.help-group li')].map(item => {
    const title = item.closest('.help-group').querySelector('h2').textContent;
    return { item, text: normalize([title, item.textContent, item.dataset.terms].join(' ')) };
  });

  function filterGuides() {
    const query = normalize(input.value);
    const words = query.split(' ');
    let results = 0;
    for (const { item, text } of guides) {
      item.hidden = !words.every(word => text.includes(word));
      if (!item.hidden) results++;
    }
    for (const { target, link } of sections) {
      target.hidden = !target.querySelector('li:not([hidden])');
      link.hidden = target.hidden;
    }
    clear.hidden = !input.value;
    nav.hidden = results === 0;
    empty.hidden = results !== 0;
    if (!query) count.textContent = '';
    else if (!results) count.textContent = 'Niciun ghid găsit.';
    else if (results === 1) count.textContent = 'Un ghid găsit';
    else count.textContent = `${results}${results >= 20 ? ' de' : ''} ghiduri găsite`;
    markSection();
  }

  function reset() {
    input.value = '';
    input.focus();
    filterGuides();
  }

  search.hidden = false;
  if (location.hash === '#cauta') input.focus({ preventScroll: true });
  input.addEventListener('input', filterGuides);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') reset();
    if (event.key === 'Enter' && input.value.trim()) document.querySelector('.help-group li:not([hidden]) a')?.focus();
  });
  clear.addEventListener('click', reset);
  empty.querySelector('button').addEventListener('click', reset);
  nav.addEventListener('click', event => {
    if (event.target.closest('a') && matchMedia('(max-width: 860px)').matches) nav.open = false;
  });
  window.addEventListener('pageshow', filterGuides);
  filterGuides();
}
