// Demo SprintStep pe site: butonul de ajutor al extensiei (mascota), fereastra cu ghidurile
// site-ului si ghidul pe pagina. Desenele si animatiile sunt cele din extensie.
(() => {
  const ACTIONS = [{"name": "Tur rapid al paginii", "steps": [{"el": "h1", "text": "Asta face SprintStep", "note": "Așa arată ghidul: elementul încadrat, o săgeată și cardul cu ce ai de făcut."}, {"el": "nav a[href=\"#functii\"]", "text": "Dă click pe «Funcții»", "note": "Ghidul vede ce faci: când dai click, trece singur la pasul următor.", "click": true}, {"el": "#functii .guide", "text": "Trei lucruri pe care le face ghidul", "note": "Rulează automat, spune când nu e sigur și merge și în dialoguri sau cadre."}, {"el": "nav a[href=\"#sabloane\"]", "text": "Dă click pe «Șabloane»", "click": true}, {"el": "#sabloane .tpl", "text": "Așa arată o înregistrare", "note": "Fiecare pas are tipul lui: Click, Scrie, Alege sau Bifează."}]}, {"name": "Găsește șablonul pentru facturi", "steps": [{"el": "nav a[href=\"#sabloane\"]", "text": "Dă click pe «Șabloane»", "click": true}, {"el": "#sabloane .tpl:nth-child(2)", "text": "Uite șablonul «Emite o factură»", "note": "Pe al tău îl înregistrezi în aplicația ta de facturare, în câteva minute."}]}, {"name": "Compară Personal și Business", "steps": [{"el": ".hero a[href=\"#business\"]", "text": "Dă click pe «Pentru firme»", "click": true}, {"el": "#business .cmp", "text": "Personal sau Business", "note": "Personal: totul în browserul tău. Business: pe serverul firmei, cu colegii."}, {"el": "#business .cta-line a", "text": "Vrei Business? Scrie-ne", "note": "Linkul deschide un email către noi."}]}, {"name": "Vezi ce date nu se salvează", "steps": [{"el": ".priv", "text": "Ce e sensibil nu se salvează", "note": "Parolele, fișierele, CNP-ul, IBAN-ul și cardul nu ajung în înregistrări."}, {"el": "a[href=\"politica-de-confidentialitate.html\"]", "text": "Politica de confidențialitate", "note": "Toate detaliile, pe o pagină."}]}];
  const CSS = "\n:host{all:initial}\n.demo{--white:#fff;--black:#000;--text:#212529;--gray:#6c757d;--gray-dark:#495057;--gray-light:#adb5bd;--border:#dee2e6;--border-light:#eef0f2;--light-bg:#f8f9fa;\n  --primary:#0d6efd;--primary-dark:#0a58ca;--primary-light:#4c94ff;--primary-gradient:linear-gradient(135deg,var(--primary-light),var(--primary-dark));--guide:#e11d2e;--red-text:#b02a37;\n  --font:'IBM Plex Sans',system-ui,-apple-system,'Segoe UI',Roboto,sans-serif}\n[hidden]{display:none!important}\n.circle,.window,.card{font:13px/1.4 var(--font);color:var(--text);text-align:left;box-sizing:border-box}\n.window *,.card *{box-sizing:border-box}\nbutton{font:inherit;cursor:pointer}\n.circle{position:fixed;right:20px;bottom:20px;z-index:2147483000;display:flex;align-items:center;justify-content:center;width:44px;height:44px;padding:0;border:0;border-radius:50%;overflow:hidden;\n  background:var(--primary-dark);color:var(--white);box-shadow:0 6px 16px color-mix(in srgb,var(--primary-dark) 35%,transparent);transition:transform .15s;animation:apare .2s ease-out}\n.circle:hover{transform:scale(1.06)} .circle:focus-visible{outline:3px solid var(--primary);outline-offset:3px}\n@keyframes apare{from{opacity:0;transform:scale(.6)}}\n.cross{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round}\n.bubble{position:fixed;right:74px;bottom:26px;z-index:2147483000;padding:6px 12px;border-radius:999px;background:#0f1115;color:#fff;font:600 12.5px/1.4 var(--font);white-space:nowrap;animation:apare .25s ease-out;pointer-events:none}\n\n\n.q {\n  display: block;\n  width: 44px;\n  height: 44px;\n  flex: none;\n}\n\n.q-lines {\n  opacity: 0;\n  stroke: currentColor;\n  stroke-width: 1.2;\n  stroke-linecap: round;\n}\n\n.q-hook {\n  fill: none;\n  stroke: currentColor;\n  stroke-width: 2.6;\n  stroke-linecap: round;\n  stroke-linejoin: round;\n  \n  stroke-dasharray: 1 1.1;\n  stroke-dashoffset: 0;\n}\n\n.q-mascot {\n  fill: currentColor;\n  transform-box: view-box;\n  transform-origin: 12px 12.5px;\n  transform: translate(0, 6.1px) scale(0.228);\n}\n\n.q-face,\n.q-feet {\n  opacity: 0;\n}\n\n.q-eyes circle {\n  fill: var(--primary-dark);\n}\n\n.q-eyes {\n  transform-box: fill-box;\n  transform-origin: center;\n}\n\n.q-smile {\n  fill: none;\n  stroke: var(--primary-dark);\n  stroke-width: 1.1;\n  stroke-linecap: round;\n}\n\n.intro .q-lines {\n  animation: q-lines 2.6s both;\n}\n\n.intro .q-hook {\n  animation: q-hook 2.6s both;\n}\n\n.intro .q-mascot {\n  animation: q-mascot 2.6s both;\n}\n\n.intro .q-face,\n.intro .q-feet {\n  animation: q-fade 2.6s both;\n}\n\n.intro .q-eyes {\n  animation: q-eyes 2.6s both;\n}\n\n.intro .q-foot1 {\n  animation: q-foot1 2.6s both;\n}\n\n.intro .q-foot2 {\n  animation: q-foot2 2.6s both;\n}\n\n\n.circle:not(.intro):hover .q {\n  animation: q-hop 0.45s ease-out;\n}\n\n@keyframes q-mascot {\n  0% {\n    transform: translate(-26px, 0) skewX(-14deg) scale(1, 1);\n    animation-timing-function: ease-out;\n  }\n  13% {\n    transform: translate(2px, 0) skewX(-12deg) scale(1, 1);\n  }\n  17% {\n    transform: translate(-0.5px, 0) skewX(9deg) scale(1, 1);\n  }\n  21%,\n  27% {\n    transform: translate(0, 0) skewX(0) scale(1, 1);\n  }\n  31% {\n    transform: translate(0, 1px) skewX(0) scale(1.12, 0.86);\n    animation-timing-function: ease-out;\n  }\n  36% {\n    transform: translate(0, -4.5px) skewX(0) scale(0.92, 1.1);\n    animation-timing-function: ease-in;\n  }\n  41% {\n    transform: translate(0, 0.6px) skewX(0) scale(1.1, 0.9);\n  }\n  45%,\n  58% {\n    transform: translate(0, 0) skewX(0) scale(1, 1);\n  }\n  62% {\n    transform: translate(0, 1px) skewX(0) scale(1.14, 0.82);\n    animation-timing-function: ease-out;\n  }\n  67% {\n    transform: translate(0, -3.5px) skewX(0) scale(0.9, 1.1);\n    animation-timing-function: ease-in;\n  }\n  78% {\n    transform: translate(0, 6.1px) skewX(0) scale(0.228, 0.228);\n  }\n  82% {\n    transform: translate(0, 5.1px) skewX(0) scale(0.25, 0.25);\n  }\n  86%,\n  100% {\n    transform: translate(0, 6.1px) skewX(0) scale(0.228, 0.228);\n  }\n}\n\n@keyframes q-hook {\n  0%,\n  66% {\n    stroke-dashoffset: 1;\n  }\n  80%,\n  100% {\n    stroke-dashoffset: 0;\n  }\n}\n\n@keyframes q-fade {\n  0%,\n  64% {\n    opacity: 1;\n  }\n  71%,\n  100% {\n    opacity: 0;\n  }\n}\n\n@keyframes q-eyes {\n  0%,\n  46% {\n    transform: translateX(0) scaleY(1);\n  }\n  48% {\n    transform: translateX(0) scaleY(0.1);\n  }\n  50% {\n    transform: translateX(0) scaleY(1);\n  }\n  52%,\n  54% {\n    transform: translateX(-1px) scaleY(1);\n  }\n  55.5%,\n  57% {\n    transform: translateX(1px) scaleY(1);\n  }\n  58%,\n  100% {\n    transform: translateX(0) scaleY(1);\n  }\n}\n\n@keyframes q-foot1 {\n  0%,\n  6%,\n  12%,\n  18%,\n  100% {\n    transform: translateY(0);\n  }\n  3%,\n  9%,\n  15% {\n    transform: translateY(-1.4px);\n  }\n}\n\n@keyframes q-foot2 {\n  0%,\n  3%,\n  9%,\n  15%,\n  18%,\n  100% {\n    transform: translateY(0);\n  }\n  6%,\n  12% {\n    transform: translateY(-1.4px);\n  }\n}\n\n@keyframes q-lines {\n  0% {\n    opacity: 0;\n    transform: translateX(-20px);\n    animation-timing-function: ease-out;\n  }\n  4% {\n    opacity: 1;\n  }\n  13% {\n    opacity: 1;\n    transform: translateX(0);\n  }\n  21%,\n  100% {\n    opacity: 0;\n    transform: translateX(-3px);\n  }\n}\n\n@keyframes q-hop {\n  35% {\n    transform: translateY(-3px);\n  }\n  70% {\n    transform: translateY(0.5px);\n  }\n}\n\n\n@media (prefers-reduced-motion: reduce) {\n  .circle,\n  .circle *,\n  .window {\n    animation: none !important;\n    transition: none !important;\n  }\n}\n\n.window{position:fixed;right:20px;bottom:76px;z-index:2147483000;display:flex;flex-direction:column;width:380px;max-width:calc(100vw - 40px);max-height:min(560px,calc(100vh - 100px));overflow:hidden;\n  border-radius:14px;background:var(--white);box-shadow:0 12px 40px rgb(0 0 0/.28);animation:urca .18s ease-out}\n@keyframes urca{from{opacity:0;transform:translateY(12px)}}\n.header{display:flex;align-items:center;gap:10px;padding:12px 10px 12px 14px;background:var(--primary-gradient);color:var(--white)}\n.header .mark{flex:none;width:26px;height:26px} .header .mark path,.header .mark ellipse,.header .mark circle{fill:currentColor} .header .mark g[fill=none] path{fill:none;stroke:currentColor}\n.header .mark-eye{fill:var(--primary-dark)!important} .header .mark-smile{fill:none!important;stroke:var(--primary-dark);stroke-width:1.1;stroke-linecap:round}\n.header .title{display:flex;flex:1;flex-direction:column;min-width:0;line-height:1.15} .header strong{font-size:15px;letter-spacing:-.01em} .header .site{color:rgb(255 255 255/.8);font-size:11.5px}\n.header .close .cross{stroke-width:1.9}\n.body{padding:12px;overflow:auto}\n.hint{margin:0 2px 10px;color:var(--gray);font-size:12.5px}\n.row{display:flex;align-items:center;gap:10px;padding:8px 8px 8px 10px;border-radius:8px}\n.row:hover{background:var(--light-bg)}\n.doc{flex:none;width:16px;height:16px;fill:none;stroke:var(--gray-dark);stroke-width:1.6;stroke-linejoin:round}\n.row .main{flex:1;min-width:0;display:flex;flex-direction:column} .row b{font-size:14px;font-weight:600} .row small{color:var(--gray);font-size:12px}\n.play svg{width:12px;height:12px;margin-left:2px;fill:currentColor}\n.foot{margin:6px 0 0;padding:10px 12px;border-top:1px solid var(--border-light);color:var(--gray);font-size:12px;background:var(--light-bg)}\n.border{position:fixed;left:0;top:0;z-index:2147482999;box-sizing:border-box;border:3px solid var(--guide);border-radius:6px;pointer-events:none;box-shadow:0 0 0 2px rgb(255 255 255/.9),0 0 4px 2px rgb(225 29 46/.35);transition:all .25s ease}\n.arrow{position:fixed;left:0;top:0;z-index:2147482999;width:30px;height:44px;pointer-events:none;transition:left .25s ease,top .25s ease}\n.arrow .rotate{width:100%;height:100%} .arrow.top .rotate{transform:rotate(180deg)}\n.arrow .sway{width:100%;height:100%;animation:sway .8s ease-in-out infinite alternate} @keyframes sway{from{transform:translateY(-8px)}to{transform:translateY(0)}}\n.arrow path{fill:var(--guide);stroke:var(--white)} .arrow svg{display:block;width:100%;height:100%;filter:drop-shadow(0 2px 3px rgb(0 0 0/.35))}\n.card{position:fixed;left:0;top:0;z-index:2147483000;width:max-content;min-width:260px;max-width:min(340px,calc(100vw - 16px));padding:10px 12px;border:2px solid var(--guide);border-radius:10px;\n  background:var(--white);box-shadow:0 6px 20px rgb(0 0 0/.2);transition:left .25s ease,top .25s ease}\n.instruction{margin:0;font-size:14px;font-weight:600} .note{margin:4px 0 0;color:var(--gray-dark)}\n.bar{display:flex;align-items:center;gap:4px;margin-top:8px} .step-number{margin-right:auto;padding-right:8px;color:var(--gray);font-size:12px;white-space:nowrap}\n/* --- Componenta Button (ca shadcn/ui): variante default / outline / ghost / ghost-inverse, marimi, iconita --- */\n.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;flex:none;height:28px;padding:0 10px;border:1px solid transparent;border-radius:6px;\n  font-family:var(--font);font-size:12px;font-weight:500;line-height:1;white-space:nowrap;cursor:pointer;transition:background-color .15s,border-color .15s,color .15s}\n.btn:focus-visible{outline:2px solid var(--primary);outline-offset:2px}\n.btn:disabled{opacity:.45;cursor:default;pointer-events:none}\n.btn-default{background:var(--text);color:var(--white)} .btn-default:hover{background:#3d4349}\n.btn-outline{background:var(--white);border-color:var(--border);color:var(--text)} .btn-outline:hover{background:var(--light-bg);border-color:#ced4da}\n.btn-ghost{background:transparent;color:var(--gray)} .btn-ghost:hover{background:var(--light-bg);color:var(--text)}\n.btn-ghost-inverse{background:transparent;color:var(--white)} .btn-ghost-inverse:hover{background:rgb(255 255 255/.16)} .btn-ghost-inverse:focus-visible{outline-color:var(--white);outline-offset:-2px}\n.btn-icon{width:28px;padding:0} .btn-md{height:30px} .btn-md.btn-icon{width:30px} .btn-round{border-radius:50%}\n.btn-outline.btn-round:hover{border-color:var(--primary-dark);color:var(--primary-dark);background:var(--white)}\n/* Varianta plata: fara umbre si gradiente, ca restul site-ului */\n.demo.flat .circle{box-shadow:none} .demo.flat .window{box-shadow:none;border:1px solid #d5d8dc} .demo.flat .header{background:var(--primary-dark)}\n.demo.flat .card{box-shadow:none} .demo.flat .border{box-shadow:0 0 0 2px #fff} .demo.flat .arrow svg{filter:none}\n@media (prefers-reduced-motion:reduce){.demo *{animation:none!important;transition:none!important}}\n";
  const QUESTION = "<svg class=\"q\" viewBox=\"-6 -6 36 36\" aria-hidden=\"true\">\n  <g class=\"q-lines\"><path d=\"M-2 10 H3\"/><path d=\"M-4 13.5 H2\"/><path d=\"M-2 17 H3\"/></g>\n  <path class=\"q-hook\" pathLength=\"1\" d=\"M8.6 8.7 A3.5 3.5 0 1 1 13.6 11.9 C12.6 12.5 12 13.2 12 14.4 V15\"/>\n  <g class=\"q-mascot\">\n    <g class=\"q-feet\"><ellipse class=\"q-foot1\" cx=\"9.6\" cy=\"19.6\" rx=\"1.7\" ry=\"1.05\"/><ellipse class=\"q-foot2\" cx=\"14.4\" cy=\"19.6\" rx=\"1.7\" ry=\"1.05\"/></g>\n    <circle cx=\"12\" cy=\"12.5\" r=\"6.8\"/>\n    <g class=\"q-face\"><g class=\"q-eyes\"><circle cx=\"9.8\" cy=\"11.8\" r=\"1.15\"/><circle cx=\"14.2\" cy=\"11.8\" r=\"1.15\"/></g><path class=\"q-smile\" d=\"M10.2 14.6 Q12 16 13.8 14.6\"/></g>\n  </g>\n</svg>", MARK = "<svg class=\"mark\" viewBox=\"7 16 106 106\" aria-hidden=\"true\">\n  <g fill=\"none\" stroke=\"currentColor\" stroke-width=\"7\" stroke-linecap=\"round\" opacity=\"0.9\"><path d=\"M18 50 H36\"/><path d=\"M12 66 H32\"/><path d=\"M18 82 H36\"/></g>\n  <g transform=\"translate(76 66) skewX(-10)\"><g transform=\"scale(4.7) translate(-12 -12.5)\" fill=\"currentColor\">\n    <ellipse cx=\"9.6\" cy=\"19.6\" rx=\"1.7\" ry=\"1.05\"/><ellipse cx=\"14.4\" cy=\"19.6\" rx=\"1.7\" ry=\"1.05\"/><circle cx=\"12\" cy=\"12.5\" r=\"6.8\"/>\n    <circle class=\"mark-eye\" cx=\"9.8\" cy=\"11.8\" r=\"1.35\"/><circle class=\"mark-eye\" cx=\"14.2\" cy=\"11.8\" r=\"1.35\"/>\n    <path class=\"mark-smile\" d=\"M10.2 14.6 Q12 16 13.8 14.6\"/>\n  </g></g>\n</svg>", CROSS = "<svg class=\"cross\" viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 6l12 12M18 6L6 18\"/></svg>", ARROW = "<svg viewBox=\"0 0 30 44\" aria-hidden=\"true\">\n  <path d=\"M10 1 H20 V26 H28 L15 43 L2 26 H10 Z\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n</svg>", DOC = "<svg class=\"doc\" viewBox=\"0 0 16 16\" aria-hidden=\"true\"><path d=\"M4 1.5h5.5L13 5v9.5H4z\"/><path d=\"M9.5 1.5V5H13M6.5 8.5h4M6.5 11h4\"/></svg>", PLAY = "<svg viewBox=\"0 0 12 12\" aria-hidden=\"true\"><path d=\"M2 1l9 5-9 5z\"/></svg>";
  const script = document.currentScript;
  const flat = script && script.dataset.style === 'flat';

  const host = document.createElement('div');
  host.id = 'sprintstep-demo';
  const root = host.attachShadow({ mode: 'open' });
  const rows = ACTIONS.map((a, i) => `<div class="row"><svg class="doc" viewBox="0 0 16 16" aria-hidden="true"><path d="M4 1.5h5.5L13 5v9.5H4z"/><path d="M9.5 1.5V5H13M6.5 8.5h4M6.5 11h4"/></svg>
    <span class="main"><b>${a.name}</b><small>${a.steps.length} ${a.steps.length === 1 ? 'pas' : 'pași'} · demo</small></span>
    <button type="button" class="btn btn-outline btn-icon btn-md btn-round play" data-i="${i}" aria-label="Pornește ghidul «${a.name}»" title="Pornește">${PLAY}</button></div>`).join('');
  root.innerHTML = `<style>${CSS}</style><div class="demo${flat ? ' flat' : ''}">
    <span class="bubble" hidden>Încearcă demo-ul</span>
    <section class="window" role="dialog" aria-label="Ajutor" hidden>
      <div class="header">${MARK}<div class="title"><strong>Ajutor</strong><span class="site">${location.hostname || 'site-ul tău'}</span></div>
        <button type="button" class="btn btn-ghost-inverse btn-icon btn-md close" aria-label="Închide" title="Închide">${CROSS}</button></div>
      <div class="body"><p class="hint">Ghidurile acestui site. Apasă ▶ ca să pornești unul.</p>${rows}</div>
      <p class="foot">Demo: așa arată butonul de ajutor al extensiei, pe site-urile unde îl pornești.</p>
    </section>
    <div class="border" hidden></div>
    <div class="arrow" hidden><div class="rotate"><div class="sway">${ARROW}</div></div></div>
    <section class="card" role="dialog" aria-label="Ghid" hidden>
      <p class="instruction"></p><p class="note" hidden></p>
      <div class="bar"><span class="step-number"></span><button type="button" class="btn btn-outline back">‹ Înapoi</button><button type="button" class="btn btn-default skip">Următorul ›</button><button type="button" class="btn btn-ghost btn-icon stop" aria-label="Închide ghidul" title="Închide ghidul">✕</button></div>
    </section>
    <button type="button" class="circle" aria-label="Ajutor: ghidurile acestui site" title="Ajutor" aria-expanded="false">${QUESTION}</button>
  </div>`;
  document.body.append(host);

  const $ = (s) => root.querySelector(s);
  const circle = $('.circle'), win = $('.window'), border = $('.border'), arrow = $('.arrow'), card = $('.card'), bubble = $('.bubble');
  const instruction = $('.instruction'), note = $('.note'), stepNumber = $('.step-number'), back = $('.back'), skip = $('.skip'), stop = $('.stop');

  // Mascota vine in fuga la prima vizita din sesiune, apoi ramane „?” (ca la pornirea butonului in extensie).
  const seen = sessionStorage.getItem('sprintstep-demo');
  if (!seen) {
    sessionStorage.setItem('sprintstep-demo', '1');
    circle.classList.add('intro');
    setTimeout(() => circle.classList.remove('intro'), 2700);
    setTimeout(() => { bubble.hidden = false; setTimeout(() => (bubble.hidden = true), 4000); }, 2700);
  }

  let open = false;
  function setOpen(value) {
    open = value;
    win.hidden = !open;
    bubble.hidden = true;
    circle.innerHTML = open ? CROSS : QUESTION;
    circle.setAttribute('aria-expanded', String(open));
  }
  circle.addEventListener('click', () => { if (guide) end(); setOpen(!open); });
  $('.close').addEventListener('click', () => setOpen(false));
  root.querySelectorAll('.play').forEach((b) => b.addEventListener('click', () => start(ACTIONS[+b.dataset.i])));

  // --- Ghidul ---
  let guide = null; // { action, index, el, onClick, raf }
  function start(action) {
    setOpen(false);
    guide = { action, index: 0 };
    show();
  }
  function show() {
    const { action, index } = guide;
    detach();
    if (index >= action.steps.length) {
      guide.el = null;
      border.hidden = arrow.hidden = true;
      instruction.textContent = 'Gata! Ai parcurs toți pașii.';
      note.hidden = false;
      note.textContent = 'Cu extensia, la fel îi duci pe colegi prin aplicațiile voastre.';
      stepNumber.textContent = '';
      back.hidden = skip.hidden = true;
      stop.textContent = 'Închide';
      stop.className = 'btn btn-default stop final';
      card.hidden = false;
      placeCorner();
      return;
    }
    const step = action.steps[index];
    let el = document.querySelector(step.el);
    // Elementul nu se vede (ex. meniul de sus, ascuns pe telefon): un link duce direct la sectiunea lui.
    if (el && !el.getClientRects().length) {
      if (step.click && el.hash) {
        const section = document.querySelector(el.hash);
        if (section) section.scrollIntoView({ block: 'start' });
        guide.index++;
        show();
        return;
      }
      el = null;
    }
    guide.el = el;
    instruction.textContent = step.text;
    note.hidden = !step.note;
    note.textContent = step.note || '';
    stepNumber.textContent = `Pasul ${index + 1} din ${action.steps.length}`;
    back.hidden = skip.hidden = false;
    back.disabled = index === 0;
    stop.textContent = '✕';
    stop.className = 'btn btn-ghost btn-icon stop';
    border.hidden = arrow.hidden = !el;
    card.hidden = false;
    if (!el) placeCorner();
    if (el) {
      el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
      if (step.click) {
        guide.onClick = () => setTimeout(() => { if (guide) { guide.index++; show(); } }, 700);
        el.addEventListener('click', guide.onClick);
      }
    }
    follow();
  }
  function detach() {
    if (guide && guide.el && guide.onClick) guide.el.removeEventListener('click', guide.onClick);
    if (guide) guide.onClick = null;
  }
  function end() {
    detach();
    if (guide && guide.raf) cancelAnimationFrame(guide.raf);
    guide = null;
    border.hidden = arrow.hidden = card.hidden = true;
  }
  back.addEventListener('click', () => { if (guide && guide.index > 0) { guide.index--; show(); } });
  skip.addEventListener('click', () => { if (guide) { guide.index++; show(); } });
  stop.addEventListener('click', end);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { if (guide) end(); else if (open) setOpen(false); } });

  // Chenarul, sageata si cardul urmaresc elementul (si la derulare).
  function follow() {
    if (!guide) return;
    if (guide.raf) cancelAnimationFrame(guide.raf);
    const tick = () => { if (!guide) return; if (guide.el) place(guide.el); guide.raf = requestAnimationFrame(tick); };
    tick();
  }
  function place(el) {
    const r = el.getBoundingClientRect(), pad = 6, vw = innerWidth, vh = innerHeight;
    Object.assign(border.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.width + 2 * pad}px`, height: `${r.height + 2 * pad}px` });
    const below = r.top < 170; // prea sus: sageata sub element, cu varful in sus
    arrow.classList.toggle('top', below);
    const ax = Math.min(Math.max(r.left + Math.min(r.width / 2, 120) - 15, 8), vw - 38);
    const ay = below ? r.bottom + pad + 4 : r.top - pad - 48;
    Object.assign(arrow.style, { left: `${ax}px`, top: `${ay}px` });
    const cw = card.offsetWidth, ch = card.offsetHeight;
    const cx = Math.min(Math.max(ax - 24, 8), vw - cw - 8);
    const cy = below ? ay + 46 : ay - ch - 2;
    Object.assign(card.style, { left: `${cx}px`, top: `${Math.min(Math.max(cy, 8), vh - ch - 8)}px` });
  }
  function placeCorner() {
    Object.assign(card.style, { left: `${innerWidth - card.offsetWidth - 20}px`, top: `${innerHeight - card.offsetHeight - 76}px` });
  }
  addEventListener('resize', () => { if (guide && !guide.el) placeCorner(); });

})();
