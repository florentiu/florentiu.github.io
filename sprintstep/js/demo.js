// Exemplul din prima pagina (_includes/partials/demo.njk): un ghid cu trei pasi, ca in extensie. Pasul facut duce singur la
// urmatorul; „Următorul ›” trece peste el, „‹ Înapoi” il aduce iar. Ca in extensie, un pas peste care treci nu se face:
// cererea se trimite doar din butonul ei.

const demo = document.querySelector('[data-demo]');
const $ = (selector) => demo.querySelector(selector);
const all = (selector) => demo.querySelectorAll(selector);

const kind = $('#demo-tip');
const STEPS = [
  { screen: 'list', text: 'Dă click pe «Cerere nouă»' },
  { screen: 'form', text: 'Alege «Concediu de odihnă» din «Tip concediu»', note: 'Pentru zilele din contract. Pentru altceva, întreabă la Resurse umane.' },
  { screen: 'form', text: 'Dă click pe «Trimite cererea»' },
];
/** Pasul de acum; STEPS.length: gata. */
let at = 0;
/** Omul chiar a trimis cererea (nu a trecut peste ultimul pas). */
let sent = false;
const END = {
  sent: { screen: 'list', text: 'Gata! Ai parcurs toți pașii.', note: 'Un ghid ca acesta se face singur, din pașii pe care îi înregistrezi o dată.' },
  skipped: { screen: 'form', text: 'Gata! Ai parcurs toți pașii.', note: 'Ai trecut peste ultimul pas, deci cererea nu s-a trimis.' },
};

/** Mută focusul când controlul folosit dispare sau devine inactiv. */
function show(step, focus = false) {
  at = Math.min(Math.max(step, 0), STEPS.length);
  const done = at === STEPS.length;
  demo.dataset.current = done ? 'end' : String(at + 1);
  if (!done) sent = false;
  const { screen, text, note } = STEPS[at] ?? (sent ? END.sent : END.skipped);
  if (at === 0) kind.value = '';
  for (const part of all('[data-screen]')) part.hidden = part.dataset.screen !== screen;
  for (const spot of all('[data-step]')) spot.classList.toggle('now', Number(spot.dataset.step) === at + 1);
  for (const part of all('[data-sent]')) part.hidden = !sent;
  if (done) $('[data-kind]').textContent = kind.value || 'Concediu de odihnă';
  $('[data-count]').textContent = done ? 'Cerere de concediu' : `Pasul ${at + 1} din ${STEPS.length}`;
  $('[data-text]').textContent = text;
  $('[data-note]').textContent = note ?? '';
  $('[data-note]').hidden = !note;
  $('[data-back]').hidden = done;
  $('[data-back]').disabled = at === 0;
  $('[data-next]').textContent = done ? 'Ia-o de la capăt' : 'Următorul ›';
  if (focus) {
    const target = done ? $('[data-next]') : $(`[data-step="${at + 1}"]`).firstElementChild;
    target.focus({ preventScroll: true });
  }
  // Pe telefon caseta e sub formular. Păstrăm la vedere și pasul, și indicația lui.
  if (focus || at > 0) {
    const card = $('[data-card]');
    const spot = $('.spot.now');
    const fits = !spot || card.getBoundingClientRect().bottom - spot.getBoundingClientRect().top < innerHeight - 120;
    (fits ? card : spot).scrollIntoView({ block: 'nearest' });
  }
}

$('[data-step="1"] button').addEventListener('click', () => show(1, true));
kind.addEventListener('change', () => kind.value && at === 1 && show(2));
$('form').addEventListener('submit', (e) => {
  e.preventDefault();
  sent = true;
  show(STEPS.length, true);
});
$('[data-back]').addEventListener('click', () => show(at - 1, at === 1));
$('[data-next]').addEventListener('click', () => {
  const restart = at === STEPS.length;
  show(restart ? 0 : at + 1, restart);
});
show(0);
