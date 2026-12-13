// Meniul pe telefon (butonul ☰), linia si umbra barei de sus dupa ce derulezi si, in documentatie, cuprinsul
// din dreapta (din titlurile paginii). Intr-un bloc: numele nu se ciocnesc cu cele ale ferestrei
// (window.top, de exemplu).
{
  const header = document.querySelector('.top');
  const toggle = document.querySelector('.menu-toggle');
  toggle?.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open));
    header.classList.toggle('open', open);
  });
  const shadow = () => header?.classList.toggle('scrolled', scrollY > 8);
  addEventListener('scroll', shadow, { passive: true });
  shadow();

  const toc = document.querySelector('.docs-toc');
  const headings = [...document.querySelectorAll('.docs-main h2[id]')];
  if (toc && headings.length > 1) {
    const list = toc.querySelector('ul');
    for (const h of headings) {
      const a = document.createElement('a');
      a.href = `#${h.id}`;
      a.textContent = h.textContent;
      const li = document.createElement('li');
      li.append(a);
      list.append(li);
    }
    toc.hidden = false;
  }
}
