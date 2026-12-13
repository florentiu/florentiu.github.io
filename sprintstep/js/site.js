// Meniul pe telefon (butonul ☰), linia si umbra barei de sus dupa ce derulezi, in documentatie cuprinsul
// din dreapta (din titlurile paginii) si imaginile care se deschid mari, in lightbox. Intr-un bloc:
// numele nu se ciocnesc cu cele ale ferestrei (window.top, de exemplu).
{
  // Adresa scriptului (inainte de orice asteptare: dupa, document.currentScript e null), pentru vendor/.
  const here = document.currentScript?.src ?? location.href;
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

  // Capturile (din rame si din documentatie) se deschid mari, cu navigare intre imaginile paginii:
  // PhotoSwipe (vendor/photoswipe/), incarcat doar pe paginile cu imagini. Pana se incarca, linkul
  // deschide imaginea simplu.
  const images = [...document.querySelectorAll('main .frame img, main .prose img')];
  if (images.length) {
    const vendor = new URL('../vendor/photoswipe/', here);
    for (const img of images) {
      const link = document.createElement('a');
      link.className = 'zoom';
      link.href = img.getAttribute('src');
      link.setAttribute('aria-label', `Mărește imaginea${img.alt ? `: ${img.alt}` : ''}`);
      img.replaceWith(link);
      link.append(img);
    }
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = new URL('photoswipe.css', vendor).href;
    document.head.append(css);
    import(new URL('photoswipe-lightbox.esm.min.js', vendor).href).then(({ default: PhotoSwipeLightbox }) => {
      const lightbox = new PhotoSwipeLightbox({
        gallery: 'main',
        children: 'a.zoom',
        pswpModule: () => import(new URL('photoswipe.esm.min.js', vendor).href),
        bgOpacity: 1,
        closeTitle: 'Închide (Esc)',
        zoomTitle: 'Mărește',
        arrowPrevTitle: 'Imaginea anterioară',
        arrowNextTitle: 'Imaginea următoare',
        errorMsg: 'Imaginea nu s-a putut încărca.',
        indexIndicatorSep: ' din ',
      });
      // Marimea, din imagine (incarcata) sau din atributele ei; capturile sunt 1280 × 800.
      lightbox.addFilter('itemData', (data) => {
        const img = data.element?.querySelector('img');
        if (!img) return data;
        data.src = data.element.href;
        data.width = img.naturalWidth || Number(img.getAttribute('width')) || 1280;
        data.height = img.naturalHeight || Number(img.getAttribute('height')) || 800;
        data.alt = img.alt;
        data.msrc = img.currentSrc || img.src;
        return data;
      });
      lightbox.init();
    });
  }
}
