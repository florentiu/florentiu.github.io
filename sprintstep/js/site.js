// Meniul pe telefon, cuprinsul din ajutor (din titlurile paginii) si imaginile care se deschid mari.

const top = document.querySelector('.top');
const toggle = document.querySelector('.menu-toggle');
const help = top.querySelector('.help-menu');
function setMenu(open) {
  if (!open) help.open = false;
  toggle.setAttribute('aria-expanded', String(open));
  top.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(!top.classList.contains('open')));
document.addEventListener('click', (event) => {
  if (!top.contains(event.target) || event.target.closest('a')) setMenu(false);
  else if (!help.contains(event.target)) help.open = false;
});
top.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  if (help.open) {
    help.open = false;
    help.querySelector('summary').focus();
  } else if (top.classList.contains('open')) {
    setMenu(false);
    toggle.focus();
  }
});
document.addEventListener('focusin', (event) => {
  if (!top.contains(event.target)) setMenu(false);
  else if (!help.contains(event.target)) help.open = false;
});
matchMedia('(max-width: 900px)').addEventListener('change', () => setMenu(false));

// Adresele vechi care trimit direct la un răspuns din prima pagină.
function showAnswer() {
  const answer = document.querySelector('.faq details:target');
  if (answer) answer.open = true;
}
window.addEventListener('hashchange', showAnswer);
showAnswer();

// Meniul ajutorului e deschis pe ecranele late; pe telefon, pliat deasupra textului.
const docsNav = document.querySelector('.docs-nav');
if (docsNav) {
  const narrow = matchMedia('(max-width: 860px)');
  const fold = () => (docsNav.open = !narrow.matches);
  narrow.addEventListener('change', fold);
  fold();
}

const toc = document.querySelector('.docs-toc');
const headings = [...document.querySelectorAll('.docs-main h2[id]')];
if (toc && headings.length > 1) {
  toc.querySelector('ul').append(
    ...headings.map((heading) => {
      const link = Object.assign(document.createElement('a'), { href: `#${heading.id}`, textContent: heading.textContent });
      const item = document.createElement('li');
      item.append(link);
      return item;
    }),
  );
  toc.hidden = false;
}

// Codul din ajutor: un buton care il copiaza. Blocul se deruleaza si cu tastatura.
for (const pre of document.querySelectorAll('.prose pre')) {
  const block = Object.assign(document.createElement('div'), { className: 'code' });
  const copy = Object.assign(document.createElement('button'), { type: 'button', textContent: 'Copiază' });
  copy.addEventListener('click', async () => {
    const copied = await navigator.clipboard.writeText(pre.innerText.trimEnd()).then(() => true, () => false);
    copy.textContent = copied ? 'Copiat' : 'Nu s-a putut copia';
    setTimeout(() => (copy.textContent = 'Copiază'), 2000);
  });
  pre.tabIndex = 0;
  pre.replaceWith(block);
  block.append(pre, copy);
}

// Tabelele citite pe randuri pe telefon (.stack): numele coloanei, langa fiecare valoare. In ajutor, cele cu trei
// coloane sau mai multe: pe un ecran ingust, coloanele lor n-au loc una langa alta.
for (const table of document.querySelectorAll('.docs-main table')) table.classList.toggle('stack', table.tHead.rows[0].cells.length > 2);
for (const table of document.querySelectorAll('table.stack')) {
  const names = [...table.tHead.rows[0].cells].map((cell) => cell.textContent);
  for (const row of table.querySelectorAll('tbody tr')) [...row.cells].forEach((cell, i) => i && (cell.dataset.l = names[i]));
}

// PhotoSwipe (vendor/photoswipe/), incarcat doar pe paginile cu imagini. Pana vine, legatura deschide imaginea simplu.
if (document.querySelector('a.zoom')) {
  const vendor = new URL('../vendor/photoswipe/', import.meta.url);
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: new URL('photoswipe.css', vendor).href }));
  const { default: PhotoSwipeLightbox } = await import(new URL('photoswipe-lightbox.esm.min.js', vendor).href);
  // Aceeași captură poate apărea în antet și mai jos, lângă explicație.
  const shots = new Map([...document.querySelectorAll('main a.zoom')].map(link => [link.href, link]));
  const lightbox = new PhotoSwipeLightbox({
    gallery: 'main',
    children: [...shots.values()],
    // În antet sunt decupaje, cu proporții diferite de captura întreagă.
    showHideAnimationType: document.querySelector('.product-shot') ? 'fade' : 'zoom',
    pswpModule: () => import(new URL('photoswipe.esm.min.js', vendor).href),
    bgOpacity: 0.94,
    closeTitle: 'Închide (Esc)',
    zoomTitle: 'Mărește',
    arrowPrevTitle: 'Imaginea dinainte',
    arrowNextTitle: 'Imaginea următoare',
    errorMsg: 'Imaginea nu s-a putut încărca.',
    indexIndicatorSep: ' din ',
  });
  lightbox.addFilter('clickedIndex', (index, event) => {
    if (index >= 0) return index;
    const link = event.target.closest('a.zoom');
    return link ? [...shots.keys()].indexOf(link.href) : -1;
  });
  lightbox.addFilter('itemData', (data) => {
    const image = data.element?.querySelector('img');
    if (!image) return data;
    // Imaginile au doi pixeli la unul: se deschid cat sunt de fapt.
    return { ...data, src: data.element.href, width: 2 * image.getAttribute('width'), height: 2 * image.getAttribute('height'), alt: image.alt };
  });
  lightbox.init();
}
