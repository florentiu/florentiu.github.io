const address = document.querySelector('.address');
if (address && navigator.clipboard?.writeText) {
  const button = address.querySelector('button');
  const status = address.querySelector('[role="status"]');
  let reset;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(address.querySelector('a').textContent.trim());
      status.textContent = 'Adresa a fost copiată.';
    } catch {
      status.textContent = 'Selectează adresa ca să o copiezi manual.';
    }
    clearTimeout(reset);
    reset = setTimeout(() => (status.textContent = ''), 3000);
  });
}

const chapters = document.querySelector('.chapters details');
if (chapters) {
  const narrow = matchMedia('(max-width: 900px)');
  const links = [...chapters.querySelectorAll('a')];
  const sections = links.map(link => document.getElementById(link.hash.slice(1)));
  const nav = chapters.querySelector('nav');
  let current = -1;

  function markChapter() {
    // Dacă ultimele capitole sunt scurte, pe ultimul îl marchează când ajungi la finalul paginii.
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const at = bottom ? links.length - 1 : Math.max(0, sections.findLastIndex(section => section.getBoundingClientRect().top <= 148));
    if (at === current) return;
    links[current]?.removeAttribute('aria-current');
    const active = links[at];
    active.setAttribute('aria-current', 'location');
    current = at;
    if (narrow.matches) return;
    const area = nav.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    if (item.top < area.top) nav.scrollTop -= area.top - item.top;
    if (item.bottom > area.bottom) nav.scrollTop += item.bottom - area.bottom;
  }

  function adapt() {
    chapters.open = !narrow.matches;
    current = -1;
    nav.querySelector('[aria-current]')?.removeAttribute('aria-current');
    markChapter();
  }
  nav.addEventListener('click', event => {
    if (narrow.matches && event.target.closest('a')) chapters.open = false;
  });
  narrow.addEventListener('change', adapt);
  addEventListener('scroll', markChapter, { passive: true });
  addEventListener('resize', markChapter);
  adapt();
}
