(() => {
  const root = document.documentElement;
  const store = {
    get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  };
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Home's Selected work shows the Portfolio cards marked data-selected, so a project is added in one place ----
  const selectedCopy = document.querySelector('[data-selected-copy]');
  if (selectedCopy) {
    document.querySelectorAll('[data-page="portfolio"] .proj[data-selected]').forEach(card => {
      const copy = card.cloneNode(true);
      copy.removeAttribute('data-selected');
      copy.querySelectorAll('[id]').forEach(n => { n.id += '-home'; });
      if (copy.hasAttribute('aria-labelledby')) copy.setAttribute('aria-labelledby', copy.getAttribute('aria-labelledby') + '-home');
      selectedCopy.append(copy);
    });
  }

  // ---- pages: #home, #portfolio, #portfolio/<project>, #about ----
  // Old addresses keep working: #work… became #portfolio…, and Hear Them Out is now part of Why Members Are Unhappy.
  const aliases = { 'portfolio/hear-them-out': 'portfolio/why-members-are-unhappy' };
  // The site opens on Portfolio, and Home and About me are hidden: their content stays in index.html, and an address that asks for
  // them shows the default page. To bring them back, empty hiddenPages, set defaultPage to 'home', and show the nav (index.html).
  const defaultPage = 'portfolio';
  const hiddenPages = ['home', 'about'];
  const baseTitle = document.title;
  const dialog = document.querySelector('dialog.doc');
  let openDeepLink = null;  // (set by the pop-up part when the address asks for a pop-up; run after the first route(), which closes any open pop-up)
  function route(e) {
    if (dialog && dialog.open) dialog.close();
    let key = location.hash.slice(1) || defaultPage;
    if (key === 'work' || key.startsWith('work/')) key = 'portfolio' + key.slice(4);
    if (aliases[key]) key = aliases[key];
    if (hiddenPages.includes(key.split('/')[0])) key = defaultPage;
    if ('#' + key !== location.hash && location.hash) history.replaceState(null, '', '#' + key);
    const target = document.querySelector(`[data-page="${CSS.escape(key)}"]`) ? key : defaultPage;
    document.querySelectorAll('[data-page]').forEach(n => { n.hidden = n.dataset.page !== target; });
    const section = target.split('/')[0];
    document.querySelectorAll('[data-nav]').forEach(a => {
      if (a.dataset.nav === section) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
    const page = document.querySelector(`[data-page="${CSS.escape(target)}"]`);
    document.title = page.dataset.title ? `${page.dataset.title} · Son Duong` : baseTitle;
    window.scrollTo(0, 0);  // smooth via CSS scroll-behavior, instant with reduced motion
    if (target === 'about') about.enter(); else about.leave();
    if (e) {  // on navigation (not first load), put keyboard and screen reader focus on the new page
      page.tabIndex = -1;
      page.focus({ preventScroll: true });
    }
  }
  window.addEventListener('hashchange', route);

  // ---- pop-up: documents in a frame (data-frame, the only place they open), pictures (data-image), templates (data-doc) ----
  if (dialog) {
    const title = dialog.querySelector('[data-doc-title]');
    const kicker = dialog.querySelector('[data-doc-kicker]');
    const body = dialog.querySelector('[data-doc-body]');
    const vi = () => root.lang === 'vi';

    // Previous and next: the pictures and documents of the same section as the button that opened the pop-up (its group).
    const nav = dialog.querySelector('[data-doc-nav]');
    const prev = dialog.querySelector('[data-doc-prev]');
    const next = dialog.querySelector('[data-doc-next]');
    const count = dialog.querySelector('[data-doc-count]');
    const tools = dialog.querySelector('[data-doc-tools]');  // (previous and next, and zoom, in the middle of the bar)
    const say = document.createElement('div');  // inside the dialog: the page behind a modal dialog is inert, so a region there is not read
    say.className = 'sr-only';
    say.setAttribute('aria-live', 'polite');
    dialog.append(say);
    let group = [], at = 0, opener = null;

    function open({ heading, label, wide, picture, bare }) {
      title.textContent = heading || '';
      kicker.textContent = label || '';
      dialog.classList.toggle('doc-wide', !!wide);
      dialog.classList.toggle('doc-pic', !!picture);  // (a picture floats under the bar, fitted whole: styles.css)
      dialog.classList.toggle('doc-bare', !!bare);  // (a page with no frame around it, and only a round close button: styles.css)
      body.scrollTop = 0;
      if (!dialog.open) dialog.showModal();
    }

    // A document from work/ (same site): links inside it are kept tidy, so the pop-up behaves like one page.
    function wireFrame(frame) {
      let doc, win;
      try { doc = frame.contentDocument; win = frame.contentWindow; } catch (e) { return; }
      if (!doc || !win) return;
      // The pop-up's body color shows around the document's card: its own page color (dark, for when it is opened on its own) is cleared.
      const see = doc.createElement('style');
      see.textContent = 'html, body, :not(article, article *):has(article) { background: transparent !important; }';
      doc.head.append(see);
      frame.classList.add('is-ready');
      const name = (doc.title || '').split(' · ')[0].trim();
      if (name) { title.textContent = name; frame.title = name; }  // the frame's name follows the document it shows
      // A document can name where focus starts (data-start-focus, as the one-page summary does with its video), so Enter does not
      // close the pop-up straight away; only while focus still sits on Close or the dialog, never after the visitor has moved it.
      const start = doc.querySelector('[data-start-focus]');
      const close = dialog.querySelector('[data-doc-close]');
      if (start && [close, dialog, document.body].includes(document.activeElement)) start.focus({ preventScroll: true });
      doc.addEventListener('click', e => {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        const url = new URL(a.getAttribute('href'), win.location.href);
        if (url.origin !== location.origin) {  // sources and the live course: a new tab, never inside the pop-up (documents never leave it)
          e.preventDefault();
          window.open(url.href, '_blank', 'noopener');
        } else if (url.pathname === win.location.pathname && url.hash) {  // contents links: scroll, no history entry
          e.preventDefault();
          const to = doc.getElementById(decodeURIComponent(url.hash.slice(1)));
          if (to) to.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
        } else {  // another document of the project: replace, so browser Back still leaves the project page
          e.preventDefault();
          frame.classList.remove('is-ready');  // the loading screen shows until the next document is wired
          win.location.replace(url.href);
        }
      }, true);
      doc.addEventListener('keydown', e => {  // Escape closes the pop-up, Left and Right move through the section; not while the document's own figure viewer is open
        if (doc.querySelector('[aria-modal="true"]')) return;
        if (e.key === 'Escape') { e.preventDefault(); shut(); } else arrowKey(e);
      }, true);
    }

    function openFrame(btn) {
      const href = new URL(btn.dataset.frame, location.href).href;
      open({ heading: btn.dataset.title || btn.textContent.trim(), label: btn.dataset.kicker, wide: true, bare: btn.hasAttribute('data-bare') });
      const loading = document.createElement('div');
      loading.className = 'doc-loading';
      loading.textContent = vi() ? 'Đang mở tài liệu…' : 'Opening the document…';
      const frame = document.createElement('iframe');
      frame.className = 'doc-frame';
      frame.title = btn.dataset.title || 'Document';
      frame.addEventListener('load', () => wireFrame(frame));
      frame.src = href;
      body.replaceChildren(loading, frame);
    }

    function openImage(btn) {
      const img = btn.querySelector('img');
      const src = new URL(btn.dataset.image, location.href).href;
      open({ heading: btn.dataset.title, label: btn.dataset.kicker, wide: true, picture: true });
      const wrap = document.createElement('div');
      wrap.className = 'doc-picture';
      const big = document.createElement('img');
      big.src = src;
      big.alt = img ? img.alt : (btn.dataset.alt || '');  // (a View button has no picture inside, so it carries the description)
      big.draggable = false;  // (a drag pans a zoomed picture instead of lifting it out)
      wrap.append(big);
      body.replaceChildren(wrap);
      zoom = 0;  // every picture opens whole, unless its button says data-zoom="width" (a tall picture, like a one-page checklist)
      if (btn.dataset.zoom === 'width') {
        const toWidth = () => {  // zoom in to the pop-up's width, from the top of the picture
          const r = big.getBoundingClientRect();
          if (!r.width) return;
          let step = 0;  // the biggest step that still fits the width, so nothing is cut off at the sides
          STEPS.forEach((k, i) => { if (r.width * k <= wrap.clientWidth) step = i; });
          setZoom(step);
          wrap.scrollTop = 0; wrap.scrollLeft = 0;
        };
        if (big.complete && big.naturalWidth) toWidth(); else big.addEventListener('load', toWidth, { once: true });
      }
    }

    // Zoom, for a picture: out, back to the whole picture, and in, by steps of its fitted size. Zoomed in, the picture takes
    // its new size and the room around it scrolls (a mouse drags it, a finger pans it); the spot in the middle of the view
    // stays in the middle as it grows or shrinks.
    const zoomBox = dialog.querySelector('[data-doc-zoom]');
    const zoomOut = dialog.querySelector('[data-zoom-out]');
    const zoomFit = dialog.querySelector('[data-zoom-fit]');
    const zoomIn = dialog.querySelector('[data-zoom-in]');
    const STEPS = [1, 1.5, 2, 3, 4];
    let zoom = 0, fitted = null;  // the step (0 is the whole picture), and the picture's size when whole
    function zoomState() {
      zoomOut.setAttribute('aria-label', vi() ? 'Thu nhỏ' : 'Zoom out');
      zoomFit.setAttribute('aria-label', vi() ? 'Cả bức ảnh' : 'Whole picture');
      zoomIn.setAttribute('aria-label', vi() ? 'Phóng to' : 'Zoom in');
      zoomOut.setAttribute('aria-disabled', String(zoom === 0));
      zoomFit.setAttribute('aria-disabled', String(zoom === 0));
      zoomIn.setAttribute('aria-disabled', String(zoom === STEPS.length - 1));
    }
    function setZoom(to) {
      const wrap = body.querySelector('.doc-picture');
      const img = wrap && wrap.querySelector('img');
      to = Math.max(0, Math.min(STEPS.length - 1, to));
      if (!img || !img.naturalWidth || to === zoom) return;
      if (zoom === 0) { const r = img.getBoundingClientRect(); fitted = { w: r.width, h: r.height }; }
      const view = wrap.getBoundingClientRect();
      const was = img.getBoundingClientRect();
      // where the middle of the view is on the picture, as a share of its width and height
      const fx = (view.left + wrap.clientWidth / 2 - was.left) / was.width;
      const fy = (view.top + wrap.clientHeight / 2 - was.top) / was.height;
      zoom = to;
      wrap.classList.toggle('is-zoomed', zoom > 0);
      img.style.width = zoom ? `${Math.round(fitted.w * STEPS[zoom])}px` : '';
      img.style.height = zoom ? `${Math.round(fitted.h * STEPS[zoom])}px` : '';
      if (zoom) {
        const now = img.getBoundingClientRect();
        wrap.scrollLeft += now.left + fx * now.width - (view.left + wrap.clientWidth / 2);
        wrap.scrollTop += now.top + fy * now.height - (view.top + wrap.clientHeight / 2);
      }
      zoomState();
      say.textContent = zoom ? `${Math.round(STEPS[zoom] * 100)}%` : (vi() ? 'Cả bức ảnh' : 'Whole picture');
    }
    zoomOut.addEventListener('click', () => setZoom(zoom - 1));
    zoomFit.addEventListener('click', () => setZoom(0));
    zoomIn.addEventListener('click', () => setZoom(zoom + 1));
    // + and - zoom, 0 shows the whole picture (with Ctrl or Cmd, the browser's own zoom stays the browser's)
    function zoomKey(e) {
      if (!dialog.classList.contains('doc-pic') || e.altKey || e.ctrlKey || e.metaKey) return;
      const by = { '+': 1, '=': 1, '-': -1, '_': -1 }[e.key];
      if (by) { e.preventDefault(); setZoom(zoom + by); } else if (e.key === '0') { e.preventDefault(); setZoom(0); }
    }
    // a mouse drags a zoomed picture around
    let drag = null;
    body.addEventListener('pointerdown', e => {
      const wrap = e.target.closest && e.target.closest('.doc-picture.is-zoomed');
      if (!wrap || e.pointerType !== 'mouse' || e.button !== 0) return;
      e.preventDefault();
      drag = { x: e.clientX, y: e.clientY, left: wrap.scrollLeft, top: wrap.scrollTop, wrap };
      wrap.classList.add('is-dragging');
    });
    window.addEventListener('pointermove', e => {
      if (!drag) return;
      drag.wrap.scrollLeft = drag.left - (e.clientX - drag.x);
      drag.wrap.scrollTop = drag.top - (e.clientY - drag.y);
    });
    window.addEventListener('pointerup', () => {
      if (!drag) return;
      drag.wrap.classList.remove('is-dragging');
      drag = null;
    });

    function openTemplate(btn) {
      const tpl = document.getElementById(btn.dataset.doc);
      if (!tpl) return;
      open({ heading: tpl.dataset.title || btn.textContent.trim(), label: tpl.dataset.kicker || '' });
      body.replaceChildren(tpl.content.cloneNode(true));
      if (vi()) body.querySelectorAll('[data-vi]').forEach(n => { n.innerHTML = n.dataset.vi; });
    }

    const items = '[data-frame], [data-image], [data-doc]';

    // Show one item and the controls around it. A move keeps the dialog open: the new body fades in, and screen readers hear where they are.
    function present(btn, moved) {
      if (btn.matches('[data-frame]')) openFrame(btn);
      else if (btn.matches('[data-image]')) openImage(btn);
      else openTemplate(btn);
      if (!dialog.open) return;
      body.scrollTop = 0;  // a move starts at the top of the picture or document
      nav.hidden = group.length < 2;  // a lone item, or one outside a section, has nothing to move to
      zoomBox.hidden = !dialog.classList.contains('doc-pic');  // zoom is for pictures
      tools.hidden = nav.hidden && zoomBox.hidden;
      zoomState();
      prev.setAttribute('aria-label', vi() ? 'Trước' : 'Previous');
      next.setAttribute('aria-label', vi() ? 'Tiếp theo' : 'Next');
      count.textContent = `${at + 1} / ${group.length}`;
      if (!moved) return;
      if (!reduceMotion()) body.animate({ opacity: [0, 1] }, { duration: 250, easing: 'ease-out' });
      say.textContent = `${title.textContent}, ${at + 1} ${vi() ? 'trên' : 'of'} ${group.length}`;
    }
    // The ends wrap round, so the buttons are never disabled.
    function move(by) {
      if (group.length < 2 || !dialog.open || dialog.classList.contains('is-closing')) return;
      at = (at + by + group.length) % group.length;
      // focus inside the old body (a document's frame, a picture) goes with it: it moves to the matching step button instead
      const lost = body.contains(document.activeElement);
      present(group[at], true);
      if (lost) (by > 0 ? next : prev).focus({ preventScroll: true });
    }
    // Left and Right, from the page or from inside a document's frame (wireFrame passes its own key events here).
    function arrowKey(e) {
      const by = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!by || e.repeat || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey || group.length < 2) return;
      const t = e.target;
      if (t.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(t.tagName)) return;  // arrows belong to the field
      e.preventDefault();
      move(by);
    }
    document.addEventListener('keydown', e => { if (dialog.open) { arrowKey(e); zoomKey(e); } });
    // A swipe across a picture moves too: sideways by 50px or more, and more sideways than up or down.
    let swipe = null;
    // (not while zoomed in: then a finger pans the picture)
    body.addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' && !zoom && body.querySelector('.doc-picture')) swipe = { x: e.clientX, y: e.clientY }; });
    body.addEventListener('pointerup', e => {
      if (!swipe) return;
      const dx = e.clientX - swipe.x, dy = e.clientY - swipe.y;
      swipe = null;
      if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) move(dx < 0 ? 1 : -1);
    });
    body.addEventListener('pointercancel', () => { swipe = null; });
    prev.addEventListener('click', () => move(-1));
    next.addEventListener('click', () => move(1));

    document.addEventListener('click', e => {
      const el = e.target.closest(items);
      if (!el) return;
      const section = el.closest('section.cs, [data-group]');  // folds count too: a closed fold's buttons are still in the section
      // a button marked data-no-step opens a picture that another button in the section already shows, so the steps skip it
      group = section ? [...section.querySelectorAll(items)].filter(b => !b.hasAttribute('data-no-step') || b === el) : [el];
      if (el.hasAttribute('data-no-step')) group = group.filter(b => b === el || b.dataset.image !== el.dataset.image);
      at = group.indexOf(el);
      opener = el;
      present(el, false);
    });
    // Closing fades out over .2s (styles.css, .is-closing), then the dialog closes and focus goes back; at once with reduced motion.
    let closeTimer = 0;
    function shut() {
      if (!dialog.open || dialog.classList.contains('is-closing')) return;
      if (reduceMotion()) { dialog.close(); return; }
      dialog.classList.add('is-closing');
      closeTimer = setTimeout(() => dialog.close(), 300);  // in case the animation does not run
    }
    dialog.addEventListener('animationend', e => { if (e.animationName === 'doc-out') dialog.close(); });
    dialog.addEventListener('cancel', e => {  // Escape
      if (reduceMotion()) return;
      e.preventDefault();
      shut();
    });
    dialog.querySelector('[data-doc-close]').addEventListener('click', shut);
    // A click on the dimmed area around the box closes it, but only if the press started there too
    // (so selecting text and letting go outside the box keeps it open).
    // (around a picture, the dimmed page shows through the pop-up itself, so a press there counts as outside too)
    const outside = e => {
      // (zoomed in, the picture's room is for panning, so only the space around it counts)
      if (dialog.classList.contains('doc-pic') && e.target.matches && e.target.matches(zoom ? '.doc-inner, .doc-body' : '.doc-inner, .doc-body, .doc-picture')) return true;
      const r = dialog.getBoundingClientRect();
      return e.target === dialog && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom);
    };
    let pressedOutside = false;
    dialog.addEventListener('pointerdown', e => { pressedOutside = outside(e); });
    dialog.addEventListener('click', e => {
      if (pressedOutside && outside(e)) shut();
      pressedOutside = false;
    });
    dialog.addEventListener('close', () => {
      clearTimeout(closeTimer);
      dialog.classList.remove('is-closing', 'doc-wide', 'doc-pic', 'doc-bare');
      body.replaceChildren();
      // After moves, focus goes to the item last shown if it is on screen (not in a closed fold or a hidden page);
      // if not, it stays where the browser put it, on the button that opened the pop-up.
      const last = group[at];
      if (last && last !== opener && !last.closest('[hidden], details:not([open])')) last.focus({ preventScroll: true });
      group = [];
      at = 0;
      opener = null;
      zoom = 0;
      say.textContent = '';
    });
    // /1-page (vercel.json serves this page there) opens the one-page summary in the pop-up; closing it puts the address back to /
    const onePage = document.querySelector('[data-frame][data-bare]');
    if (onePage && /^\/1-page\/?$/.test(location.pathname)) openDeepLink = () => {
      group = [onePage];
      at = 0;
      opener = onePage;
      present(onePage, false);
      dialog.addEventListener('close', () => history.replaceState(null, '', '/' + location.hash), { once: true });
    };
  }

  // ---- language: English is in the markup, Vietnamese in data-vi ----
  let greetRun = null;  // (the greeting's decoding, below; a switch ends it first)
  function setLang(lang) {
    if (greetRun) greetRun.halt();
    document.querySelectorAll('[data-vi]').forEach(n => {
      if (n.dataset.en === undefined) n.dataset.en = n.innerHTML;
      n.innerHTML = lang === 'vi' ? n.dataset.vi : n.dataset.en;
    });
    root.lang = lang;
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    store.set('lang', lang);
  }

  // ---- theme: light unless the visitor picks dark ----
  // On a switch, theme-fading on <html> fades every color for 400ms (styles.css); not on the first paint, nor with reduced motion.
  let fadeTimer;
  function setTheme(theme, fade) {
    if (fade && !reduceMotion() && (root.dataset.theme === 'dark') !== (theme === 'dark')) {
      root.classList.add('theme-fading');
      clearTimeout(fadeTimer);
      fadeTimer = setTimeout(() => root.classList.remove('theme-fading'), 400);
    }
    if (theme === 'dark') root.dataset.theme = 'dark'; else delete root.dataset.theme;
    document.querySelectorAll('[data-theme-set]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.themeSet === theme)));
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = theme === 'dark' ? '#131211' : '#ffffff';
  }

  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', () => setLang(b.dataset.lang)));
  document.querySelectorAll('[data-theme-set]').forEach(b => b.addEventListener('click', () => {
    setTheme(b.dataset.themeSet, true);
    store.set('theme', b.dataset.themeSet);
  }));

  // Vietnamese only applies while its button is shown (it is hidden in index.html for now; the list of what is still English in the
  // markup is there, at the button). Still English only in this script, and to do before the button goes back on:
  // - the email note, 'Email copied' and 'Copy did not work' (the copy button below);
  // - the pop-up's heading and label: openFrame, openImage and openTemplate take them from data-title and data-kicker as they are,
  //   so each needs a Vietnamese attribute (for example data-title-vi) and a test of vi() like the ones for the loading text and the
  //   Previous and Next buttons;
  // - the page title in route() (data-title).
  // Both lists leave out the documents in work/, which are English only.
  const viButton = document.querySelector('[data-lang="vi"]');
  if (viButton && !viButton.hidden && store.get('lang') === 'vi') setLang('vi');
  setTheme(root.dataset.theme === 'dark' ? 'dark' : 'light');
  // ---- the greeting: once per page load, its letters are decoded like the About intro's; then "I'm Son." takes its color with a press ----
  // While the letters settle, the whole line is in the text color; then, like a pressed key, the color runs to a hot orange and
  // settles into the accent as the key comes back up, over about three seconds (styles.css, gr-press).
  const greeting = document.querySelector('.side h1');
  if (greeting && !reduceMotion()) {
    greeting.classList.add('is-decoding', 'gr-wait');
    (document.fonts ? document.fonts.ready : Promise.resolve()).then(() => setTimeout(() => {
      greetRun = decode([greeting], () => {  // (about 2 seconds, slower than the About intro's)
        greetRun = null;
        setTimeout(() => {
          greeting.classList.remove('gr-wait');
          const accent = greeting.querySelector('.accent');
          if (accent) accent.classList.add('gr-press');
        }, 260);
      }, 2.2);
    }, 250));
  }
  // ---- copy the email: the button shows a tick and a short note for a moment ----
  document.querySelectorAll('[data-copy]').forEach(btn => {
    const note = btn.parentElement.querySelector('.copy-note');
    let timer;
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; } catch (e) {
        const t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.append(t); t.select();
        try { ok = document.execCommand('copy'); } catch (e2) { ok = false; }
        t.remove();
      }
      btn.classList.toggle('is-done', ok);
      if (note) { note.textContent = ok ? 'Email copied' : 'Copy did not work'; note.classList.add('is-shown'); }
      clearTimeout(timer);
      timer = setTimeout(() => { btn.classList.remove('is-done'); if (note) { note.classList.remove('is-shown'); note.textContent = ''; } }, 1800);
    });
  });

  // ---- decoding: a paragraph's letters flicker through other characters and settle, like an old terminal ----
  // The real paragraph keeps its place with transparent text (.is-decoding). On top of it an aria-hidden layer holds one element per
  // letter, put where the real letter is (measured once), so nothing moves and the lines break as they do. The layer is removed at the end.
  const HEAD = 4, STEP = 110, HEAD_MS = (HEAD - 1) * STEP + 150;  // the first characters go one after another; the rest follows together
  const pool = { n: 'il|!.,:;', m: 'aceonsuvxz0123456789#%&*+=?', w: 'mwMW@%&' };  // by width, so a flicker looks like the letter it hides
  function layer(p) {
    const nodes = [], walk = document.createTreeWalker(p, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (walk.currentNode.data.trim()) nodes.push(walk.currentNode);
    if (!nodes.length) return null;
    const box = p.getBoundingClientRect(), em = parseFloat(getComputedStyle(p).fontSize) || 15;
    const range = document.createRange(), el = document.createElement('span'), list = [];
    el.className = 'dc';
    el.setAttribute('aria-hidden', 'true');
    const add = (ch, r, w, k) => {
      const i = document.createElement('i');
      i.style.cssText = `left:${(r.left - box.left).toFixed(2)}px;top:${(r.top - box.top).toFixed(2)}px;width:${w.toFixed(2)}px;height:${r.height.toFixed(2)}px;line-height:${r.height.toFixed(2)}px`;
      el.append(i);
      list.push({ i, ch, k, cls: w < em * .4 ? 'n' : w > em * .78 ? 'w' : 'm', start: 0, end: 0, swap: 0, head: k < HEAD, done: false });
    };
    let before = null, base = 0;  // the letter just before this one, when no space is between them; where this text starts in the whole
    for (const node of nodes) {
      const text = node.data;
      for (let k = 0; k < text.length; k++) {
        if (/\s/.test(text[k])) { before = null; continue; }
        range.setStart(node, k);
        range.setEnd(node, k + 1);
        const r = range.getBoundingClientRect();
        // the line broke inside the word: the hyphen the browser draws at the end of the line above is drawn too
        if (before && k && r.top > before.top + r.height / 2 && text[k - 1] !== '-') add('-', { left: before.right, top: before.top, height: before.height }, em * .34, base + k - 1);
        add(text[k], r, r.width, base + k);
        before = r;
      }
      base += text.length;
    }
    p.append(el);
    return { p, el, list };
  }
  function decode(paragraphs, end, pace = 1) {  // the paragraphs one after another: the next one starts as the rest of the last one begins
    // (pace stretches every time in it: 2 is twice as slow, the flicker included; the greeting uses 2.2)
    const layers = paragraphs.map(layer).filter(Boolean);
    const all = [];
    layers.forEach((L, n) => {
      const at = n * HEAD_MS * pace;
      L.list.forEach(g => {
        if (g.head) { g.start = at + g.k * STEP * pace; g.end = g.start + 150 * pace; }
        else { g.start = at + (HEAD_MS + Math.random() * 80) * pace; g.end = at + (HEAD_MS + 180 + Math.random() * 240) * pace; }
        all.push(g);
      });
    });
    let id = 0, t0 = 0, left = all.length;
    function halt() {
      cancelAnimationFrame(id);
      layers.forEach(L => { L.el.remove(); L.p.classList.remove('is-decoding'); });
      end();
    }
    function tick(now) {
      t0 = t0 || now;
      const t = now - t0;
      for (const g of all) {
        if (g.done || t < g.start) continue;
        if (t >= g.end) { g.i.textContent = g.ch; g.i.className = ''; g.done = true; left--; continue; }
        if (t >= g.swap) {
          const set = pool[g.cls];
          g.i.textContent = set[Math.floor(Math.random() * set.length)];
          g.i.className = g.head ? 'h' : 'r';
          g.swap = t + (50 + Math.random() * 30) * pace;
        }
      }
      if (left) id = requestAnimationFrame(tick); else halt();
    }
    id = requestAnimationFrame(tick);
    return { halt };
  }

  // ---- About: two stages and a scroll bar ----
  // The intro ("So, what is this page about?", in three parts) and the four periods are plain content in the markup. While the About page
  // is open, and the visitor has not yet scrolled past one of them, it becomes a stage (.is-stage, styles.css): a card that sticks to the
  // window while its track gives it scroll, shows one part at a time, and is as tall as the part it shows. The intro's words are decoded
  // letter by letter; the periods' years turn over on a split-flap board. Scrolling is never touched: one passive scroll listener only
  // reads the position (in a requestAnimationFrame). Past its last part a stage turns back into plain content for good (until the page
  // is loaded again), once the scrolling has settled. With reduced motion, or in a window under 480px high (a phone on its side), there
  // are no stages. A thin bar along the top of the window fills with the page's scroll position. While the page is closed nothing runs,
  // and the listeners go with it.
  const about = (() => {
    const page = document.querySelector('[data-page="about"]');
    const none = { enter() {}, leave() {} };
    if (!page) return none;
    const main = page.closest('.main');
    const fill = page.querySelector('.scroll-bar i');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    const tight = matchMedia('(max-height: 479px)');  // too little room for a stage: plain content reads better
    let open = false, frameId = 0, again = 0, maxY = 1, drawn = '', hold = 0;
    let moved = false;  // (the visitor has scrolled since the page opened: until then only the welcome shows, with its arrow)
    // (guarded like the piles' observer below: without ResizeObserver the sizes are measured once, when the page opens)
    const resizes = 'ResizeObserver' in window ? new ResizeObserver(() => remeasure()) : { observe() {}, disconnect() {} };

    const jump = y => {  // an instant scroll (the page scrolls smoothly otherwise)
      root.style.scrollBehavior = 'auto';
      window.scrollTo(0, y);
      root.style.scrollBehavior = '';
    };

    // ---- the intro: the first part's words are decoded, the second part fades in ----
    // A part read before comes back with a short fade instead (it would be tiring to see it decoded again).
    const words = part => [...part.querySelectorAll('p')];
    const decodes = i => i === 0;
    function introKind(track, items, wait) {
      const frame = track.querySelector('.stage-frame');
      const seen = new Set();
      const sign = () => frame.clientWidth + ':' + items.map(p => p.offsetHeight).join();
      let run = null, sig = '';
      const calm = () => { if (run) run.halt(); };
      return {
        start() {},
        stop() {
          calm();
          seen.clear();
          items.forEach(p => { p.classList.remove('soft', 'fade'); p.querySelectorAll('p').forEach(q => q.classList.remove('is-decoding')); });
        },
        change(to, from) {  // the old part fades out while the card moves to the height of the new one
          calm();
          if (from >= 0) items[from].classList.remove('soft', 'fade');
          if (!seen.has(to) && decodes(to)) words(items[to]).forEach(p => p.classList.add('is-decoding'));
          return from < 0 ? Promise.resolve() : wait(300);
        },
        shown(to, alive) {
          if (seen.has(to)) { items[to].classList.add('soft'); return; }
          seen.add(to);
          if (!decodes(to)) { items[to].classList.add('fade'); return; }  // (a slow fade, styles.css)
          // (after the fonts are in: the letters are put where the real ones are)
          Promise.resolve(document.fonts && document.fonts.ready).then(() => {
            if (!alive()) return;
            sig = sign();
            run = decode(words(items[to]), () => { run = null; });
          });
        },
        relayout() { if (run && sign() !== sig) run.halt(); },  // the real text moved (a resize, a font): show it as it is
        anchor: i => items[i],
        keepsTop: true
      };
    }

    // ---- the periods: the years on a split-flap board, one cell per character ----
    function periodsKind(track, items) {
      const board = track.querySelector('.board');
      const labels = items.map(p => p.querySelector('.period-years').textContent.trim());
      const size = Math.max(...labels.map(l => l.length));
      const cells = [];
      let flaps = [];

      // A cell flips to its new character: the top flap folds down, the bottom flap drops.
      function build() {
        board.replaceChildren();
        cells.length = 0;
        for (let k = 0; k < size; k++) {
          const el = document.createElement('span');
          el.className = 'bd-cell';
          el.innerHTML = ['top', 'bot', 'fold', 'drop'].map(n => `<span class="bd-half bd-${n}"><i></i></span>`).join('');
          board.append(el);
          const c = { ch: ' ' };
          ['top', 'bot', 'fold', 'drop'].forEach(n => { c[n] = el.querySelector(`.bd-${n}`); });
          cells.push(c);
        }
      }
      const put = (c, ch, halves) => halves.forEach(n => {
        const i = c[n].firstChild;
        i.textContent = ch.trim();
        i.classList.toggle('bd-letter', /\p{L}/u.test(ch));
      });
      function flip(to) {  // resolves when the whole board shows period `to` (-1: blank); the cells start 45ms apart, about 0.85s in all
        const label = to < 0 ? '' : labels[to];
        flaps = [];
        cells.forEach((c, k) => {
          const next = label[k] || ' ';
          if (c.ch === ' ' && next === ' ') return;
          put(c, next, ['top', 'drop']);  // the new character waits under the top flap and on the bottom flap; the old one stays on the rest
          const d = k * 45;
          flaps.push(
            c.fold.animate([{ transform: 'rotateX(0)', filter: 'brightness(1)' }, { transform: 'rotateX(-90deg)', filter: 'brightness(.55)' }], { duration: 180, delay: d, easing: 'ease-in', fill: 'both' }),
            c.drop.animate([{ transform: 'rotateX(90deg)', filter: 'brightness(.55)' }, { transform: 'rotateX(0)', filter: 'brightness(1)' }], { duration: 220, delay: d + 180, easing: 'ease-out', fill: 'both' })
          );
        });
        const mine = flaps;
        return Promise.all(mine.map(a => a.finished.catch(() => {}))).then(() => {
          cells.forEach((c, k) => { c.ch = label[k] || ' '; put(c, c.ch, ['top', 'bot', 'fold', 'drop']); });
          mine.forEach(a => a.cancel());
        });
      }
      return {
        start: build,
        stop() { flaps.forEach(a => a.cancel()); board.replaceChildren(); items.forEach(p => p.classList.remove('is-pic')); },
        change(to, from) {  // the old words fade out, the board flips (the picture changes with it), then the new words fade in
          if (from >= 0) items[from].classList.remove('is-pic');
          items[to].classList.add('is-pic');
          fetchPhotos(items[to]);  // (its photos start loading as the board flips)
          return flip(to);
        },
        shown() {},
        relayout() {},
        anchor: i => items[i].querySelector('.period-body')
      };
    }

    // ---- a stage ----
    function stage(track) {
      const pinEl = track.querySelector('.stage-pin'), card = track.querySelector('.stage-card'), frame = track.querySelector('.stage-frame');
      const items = [...track.querySelectorAll('.stage-item')];
      const timers = new Set();
      const wait = ms => new Promise(r => { const t = setTimeout(() => { timers.delete(t); r(); }, ms); timers.add(t); });
      const kind = (track.dataset.stage === 'path' ? periodsKind : introKind)(track, items, wait);
      let running = false, done = false, armed = false;
      let stick = 0, top0 = 0, travel = 0, plan = [];  // measured: where the card sticks, where the track starts, how far it travels, each part's stretch of scroll
      let shown = -1, want = -1, busy = false, turn = 0, calm = 0;
      // The rail: one short bar per part along the top of the card; a bar fills when its part comes in (one step at a time).
      const rail = document.createElement('div');
      rail.className = 'stage-rail';
      rail.setAttribute('aria-hidden', 'true');
      const bars = items.map(() => { const bar = document.createElement('i'), fill = document.createElement('b'); bar.append(fill); rail.append(bar); return fill; });
      const filled = items.map(() => -1);
      card.append(rail);

      // ---- the scroll: where the stage sticks and how far it travels (measured when the page opens or changes size) ----
      // A part gets a short stretch of scroll (a quarter of the window, 140 to 240px), so one light scroll brings the next part; a part
      // taller than the room the card has gets the extra it needs, and its words scroll up with the finger until its end, then the next
      // part comes. The card is as tall as its part and what is around it (chrome), but never taller than the window gives it.
      const fit = i => track.style.setProperty('--card-h', plan[i].card + 'px');
      function measure() {
        if (!running) return;
        const full = pinEl.offsetHeight, chrome = card.offsetHeight - frame.clientHeight, room = full - chrome;
        const screen = Math.min(240, Math.max(140, innerHeight * .24));
        let at = 0;
        plan = items.map(p => {
          const h = p.offsetHeight, over = Math.max(0, Math.ceil(h - room));
          const one = { start: at, over, card: Math.min(full, Math.ceil(chrome + h)) };
          at += screen + over;
          return one;
        });
        travel = at;
        track.style.setProperty('--travel', travel + 'px');
        stick = parseFloat(getComputedStyle(pinEl).top) || 0;
        top0 = track.getBoundingClientRect().top + scrollY - stick;
        fit(Math.max(0, want));
        kind.relayout();
      }
      function update() {
        if (!running) return;
        clearTimeout(calm);
        const far = scrollY - top0;  // how far the card has been stuck
        const s = Math.min(far, travel);  // (past the end it keeps showing the last part as it scrolls away)
        // Past the last part, the plain content takes over as soon as the scrolling pauses (nothing for 120ms: switching mid-glide would
        // cancel a smooth scroll that is still on its way, a key press or a link that takes focus).
        if (far > travel + 2) calm = setTimeout(() => finish(items.length - 1), 120);
        if (!armed) {  // the first part shows once the visitor has scrolled a little and the stage is well into the window
          if (!moved || s < stick - innerHeight * .6) return;
          armed = true;
        }
        let i = items.length - 1;
        while (i > 0 && s < plan[i].start) i--;
        // a part taller than its room moves with the scroll until its end; a short one stays still
        const shift = Math.min(plan[i].over, Math.max(0, s - plan[i].start));
        const px = shift.toFixed(1);
        if (items[i].style.getPropertyValue('--shift') !== px) items[i].style.setProperty('--shift', px);
        bars.forEach((fill, k) => {
          const v = k <= i ? 1 : 0;
          if (filled[k] !== v) { filled[k] = v; fill.style.transform = `scaleX(${v})`; }
        });
        go(i);
      }

      // Go to part i: the old one goes out, the card moves to the height of the new one, then the new one comes in.
      // If the visitor moves on meanwhile, the stage settles on the latest part when it is done.
      function go(i) {
        want = i;
        if (!busy) settle();
      }
      function settle() {
        if (want === shown) return;
        const to = want, from = shown, mine = ++turn;
        busy = true;
        if (from >= 0) items[from].classList.remove('is-on');
        fit(to);
        track.classList.add('is-live');
        kind.change(to, from).then(() => {
          if (mine !== turn) return;
          busy = false;
          shown = to;
          if (want === shown) {
            items[shown].classList.add('is-on');
            kind.shown(shown, () => mine === turn);
          } else settle();
        });
      }

      // ---- start and stop ----
      function start() {
        if (done || running) return;
        running = true;
        shown = want = -1;
        armed = false;
        track.classList.add('is-stage', 'no-tween');
        kind.start();
        measure();
        void card.offsetHeight;  // (the card takes its first height without moving to it)
        track.classList.remove('no-tween');
      }
      function stop() {
        if (!running) return;
        running = false;
        turn++;
        busy = false;
        clearTimeout(calm);
        timers.forEach(clearTimeout);
        timers.clear();
        kind.stop();
        track.classList.remove('is-stage', 'is-live', 'no-tween');
        track.style.removeProperty('--travel');
        track.style.removeProperty('--card-h');
        items.forEach(p => { p.classList.remove('is-on'); p.style.removeProperty('--shift'); });
        bars.forEach((fill, k) => { filled[k] = -1; fill.style.removeProperty('transform'); });
      }
      // Back to plain content for good. What is on screen stays where it is: the block after the stage when the card has scrolled out
      // or the page is at its end (the stage's empty room under the card goes, and what is after it must not move), otherwise the part
      // that was showing, or, when the stage is out of sight, the block above it.
      function finish(i) {
        const r = track.getBoundingClientRect(), c = card.getBoundingClientRect();
        const part = i >= 0 ? kind.anchor(i) : null;
        const end = scrollY >= root.scrollHeight - root.clientHeight - 2;
        const seen = c.bottom > 0 && c.top < innerHeight;
        // the intro: its heading stays at the top and the whole block shows under it, so the visitor sees all of it before going on
        const top = kind.keepsTop && seen;
        const mark = top ? card
          : r.bottom <= 0 || c.bottom <= 0 || end ? track.nextElementSibling
          : part && r.top < innerHeight ? part
          : track.previousElementSibling;
        const edge = el => top ? el.getBoundingClientRect().top : el.getBoundingClientRect().bottom;
        // (the intro's heading goes back to where the card stuck, in case the page moved on a little before the scrolling paused)
        const before = top ? stick : edge(mark);
        done = true;
        stop();
        fetchPhotos(track, false);  // (plain content now: every photo of this stage gets its file, and loads as it nears the window)
        const after = edge(mark);  // (measured first: it lays the page out, and the scroll position settles)
        const goal = Math.max(0, scrollY + after - before);
        // The page is shorter now. With a tall window the scroll position that keeps the words where they were can be lower than the new
        // bottom of the page; the page then gets the missing height as space under the footer (hold), until the visitor scrolls up past it or leaves.
        const lack = goal - (root.scrollHeight - root.clientHeight);
        if (lack > 0) {
          hold += Math.ceil(lack);
          main.style.paddingBottom = hold + 'px';
        }
        jump(goal);
        track.classList.add('just-done');
        track.classList.toggle('fresh', mark !== part);  // (when no part kept its place, all of them come in softly)
        setTimeout(() => track.classList.remove('just-done', 'fresh'), 700);
        measureAll();  // (the stages after this one now start higher on the page)
        track.dispatchEvent(new Event('stagedone'));  // (what waits for this stage can come in now)
      }
      return { track, items, start, stop, measure, update, finish, running: () => running, wanted: () => want };
    }

    // ---- the periods' photos ----
    // A photo shows when its file loads; if it does not, the print keeps its placeholder and the img is dropped.
    // The first period's photo has its src in the markup. The others keep it in data-src, because a stage stacks the periods in one
    // grid cell, so lazy loading would see them all at once: fetchPhotos sets the src when a period comes in (periodsKind.change),
    // and for all of them at once when there is no stage (enter) or the stage is over (finish). In a stage they load now; in a plain
    // list, lazy loading works again, so they load by position.
    page.querySelectorAll('.period-pic img').forEach(img => {
      const ok = () => img.parentElement.classList.add('has-photo');
      const no = () => img.remove();
      img.addEventListener('load', ok);
      img.addEventListener('error', no);
      if (img.getAttribute('src') && img.complete) (img.naturalWidth ? ok : no)();  // (no src yet: complete is true, and it would be dropped)
    });
    function fetchPhotos(scope, now = true) {
      scope.querySelectorAll('.period-pic img').forEach(img => {
        if (now) img.loading = 'eager';  // (a lazy img with its src waits until it is near the window; a stage's are wanted now)
        if (!img.dataset.src) return;
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    }
    // A pile opens as far as the words beside it are tall: the room under the top print is shared between the others
    // (at least 18px each, so a short period still shows its photos apart, and at most about half a print, so a long period's
    // pile does not spread too far). styles.css, .period-pics and --fan.
    const piles = [...page.querySelectorAll('.period-pics')].filter(p => p.children.length > 1);
    const fan = () => piles.forEach(pile => {
      const words = pile.closest('.period').querySelector('.period-body');
      const room = Math.max(0, words.offsetHeight - pile.offsetHeight);
      const most = Math.round(pile.offsetHeight * .45);
      pile.style.setProperty('--fan', Math.min(most, Math.max(18, Math.round(room / (pile.children.length - 1)))) + 'px');
    });
    if (piles.length && 'ResizeObserver' in window) {
      const sizes = new ResizeObserver(fan);
      piles.forEach(pile => { sizes.observe(pile); sizes.observe(pile.closest('.period').querySelector('.period-body')); });
    }

    const stages = [...page.querySelectorAll('[data-stage]')].map(stage);

    // ---- coming into view: the fun fact and the block after the periods come in once each, the first time they are seen ----
    // (styles.css, data-reveal; once per page load, nothing with reduced motion). One with data-after waits for that stage to finish
    // first, so it comes in after the stage above it has turned into its plain block, not unseen at the bottom of a tall window.
    const reveals = [...page.querySelectorAll('[data-reveal]')];
    // One with data-nudge (the fun fact) waits longer: once its stage has finished, for the visitor to scroll on (see nudge)
    const waiting = [];  // { el, track, from: the scroll position when its stage finished }
    if (reveals.length && 'IntersectionObserver' in window && !motion.matches) {
      page.classList.add('reveal-on');
      const above = el => el.dataset.after && page.querySelector(`[data-stage="${el.dataset.after}"]`);
      const free = el => { const t = above(el); return !t || !t.classList.contains('is-stage'); };
      const watch = new IntersectionObserver(list => list.forEach(e => {
        if (!e.isIntersecting || !free(e.target)) return;
        e.target.classList.add('is-in');
        watch.unobserve(e.target);
      }), { threshold: .25 });
      reveals.forEach(el => {
        watch.observe(el);
        const t = above(el);  // when that stage finishes, look again (the observer reports where the element is now)
        if (t) t.addEventListener('stagedone', () => {
          if (el.classList.contains('is-in')) return;
          watch.unobserve(el);
          if (!('nudge' in el.dataset)) { watch.observe(el); return; }
          t.classList.add('after-hint', 'wants-more');  // (the stage's arrow comes back: there is more below)
          waiting.push({ el, track: t, from: scrollY });
        });
      });
    }

    // It comes in once the visitor has scrolled on (40px or more) and it is well up the window, and the arrow goes.
    function nudge() {
      for (let k = waiting.length - 1; k >= 0; k--) {
        const w = waiting[k];
        if (scrollY < w.from + 40 || w.el.getBoundingClientRect().top > innerHeight * .72) continue;
        w.el.classList.add('is-in');
        w.track.classList.remove('wants-more');
        waiting.splice(k, 1);
      }
    }

    // ---- the page: the scroll bar, the sizes, start and stop ----
    function unhold() {
      if (!hold) return;
      hold = 0;
      main.style.removeProperty('padding-bottom');
    }
    function measureAll() {
      stages.forEach(s => s.measure());
      maxY = Math.max(1, root.scrollHeight - root.clientHeight);
    }
    function remeasure() {
      cancelAnimationFrame(again);
      again = requestAnimationFrame(() => { if (open) { measureAll(); render(); } });
    }
    function render() {
      frameId = 0;
      if (hold && scrollY <= maxY - hold) { unhold(); maxY = Math.max(1, root.scrollHeight - root.clientHeight); }
      if (!moved && scrollY > 8) moved = true;
      stages.forEach(s => s.update());
      if (waiting.length) nudge();
      const p = Math.min(1, Math.max(0, scrollY / maxY)).toFixed(4);
      if (fill && p !== drawn) { drawn = p; fill.style.transform = `scaleX(${p})`; }
      arrow();
    }
    // The page's own arrow (index.html, .page-more): shown while there is more below and none of the other arrows (the welcome's,
    // a stage's) is in view, so there is always one until the page's end. Looked at as the page scrolls, and now and then, since a
    // stage's arrow also comes and goes on its own.
    const pageMore = page.querySelector('.page-more');
    const arrows = [...page.querySelectorAll('.hero-more, .stage-more')];
    let arrowTimer = 0;
    function arrow() {
      if (!pageMore) return;
      // (a stage's arrow counts by what it is going to: shown while its stage is live, or while the intro asks for one more scroll)
      const on = a => a.classList.contains('hero-more') ? +getComputedStyle(a).opacity >= .4 : a.closest('.stage-track').matches('.is-stage.is-live, .after-hint.wants-more');
      const other = arrows.some(a => {
        const r = a.getBoundingClientRect();
        return r.height > 0 && r.bottom > 0 && r.top < innerHeight && on(a);
      });
      pageMore.classList.toggle('is-shown', open && scrollY < maxY - 48 && !other);
    }
    const onScroll = () => { if (!frameId) frameId = requestAnimationFrame(render); };
    const bail = e => { if (e.matches && open) stages.forEach(s => s.running() && s.finish(s.wanted())); };  // reduced motion turned on, or the window got too short: plain content, with the part being read kept in place
    function enter() {
      if (open) return;
      open = true;
      drawn = '';
      moved = false;
      jump(0);
      waiting.forEach(w => { w.from = -Infinity; });  // (back on the page later, it comes in as soon as it is well up the window)
      if (!motion.matches && !tight.matches) stages.forEach(s => s.start());
      else stages.forEach(s => fetchPhotos(s.track, false));  // no stage: the periods are a plain list, and each photo loads as it nears the window
      measureAll();
      render();
      addEventListener('scroll', onScroll, { passive: true });
      motion.addEventListener('change', bail);
      tight.addEventListener('change', bail);
      [page, ...stages.flatMap(s => [s.track.querySelector('.stage-pin'), ...s.items])].forEach(n => resizes.observe(n));
      arrowTimer = setInterval(arrow, 400);
    }
    function leave() {
      unhold();
      if (!open) return;
      open = false;
      stages.forEach(s => s.stop());
      removeEventListener('scroll', onScroll);
      motion.removeEventListener('change', bail);
      tight.removeEventListener('change', bail);
      resizes.disconnect();
      cancelAnimationFrame(frameId);
      cancelAnimationFrame(again);
      frameId = again = 0;
      clearInterval(arrowTimer);
      if (pageMore) pageMore.classList.remove('is-shown');
    }
    return { enter, leave };
  })();

  route();
  if (openDeepLink) openDeepLink();
})();
