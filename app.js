/* Marram: shared behaviour. No framework: three pages and one catalogue do not justify one. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const money = n => '$' + n.toLocaleString('en-US');
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  /* ---------- Catalogue (sample data). One source for home, collection and product. ---------- */
  const FABRICS = [
    { id: 'olive', name: 'Olive wool', hex: '#6B6F3A' }, { id: 'pebble', name: 'Pebble bouclé', hex: '#B9B4A6' },
    { id: 'teal', name: 'Deep teal linen', hex: '#1F5A5E' }, { id: 'sand', name: 'Sand weave', hex: '#C9B48E' }, { id: 'cognac', name: 'Cognac leather', hex: '#8A4B2A' }
  ];
  const WOOD = [{ id: 'walnut', name: 'Walnut', hex: '#5A3A26' }, { id: 'oak', name: 'Oak', hex: '#C8A16B' }];
  const LEATHER = [{ id: 'cognac', name: 'Cognac leather', hex: '#8A4B2A' }, { id: 'black', name: 'Black leather', hex: '#1E1E1E' }];
  const DUNE_LAYOUTS = [
    { id: 'three', name: 'Three-seat', d: '3 seats, 2 backrests. 285 cm wide', price: 3290 },
    { id: 'chaise', name: 'Three-seat with chaise', d: '3 seats, 1 chaise. 285 × 160 cm', price: 4630 },
    { id: 'corner', name: 'Corner', d: '4 seats, 1 corner. 285 × 190 cm', price: 4780 },
    { id: 'daybed', name: 'Daybed', d: '6 modules, backrests off. 285 × 190 cm', price: 5420 }
  ];
  const DUNE_SPECS = [['95 cm', 'Module width', 'Every seat, corner and chaise shares it, so layouts stay square.'], ['42 cm', 'Seat height', 'Easy to get out of, matched across the whole collection.'], ['60 cm', 'Seat depth', 'Deep enough to curl up, shallow enough to sit and talk.'], ['38 kg', 'Per module', 'Two people move one. No tools to connect them.']];
  const CATALOG = {
    'dune-three-seat': { name: 'Dune three-seat sofa', sub: 'Modular, five fabrics', price: 3290, cat: 'sofas', wide: true, tag: 'Bestseller', img: 'dune-three-seat', imgs: ['dune-three-seat', 'dune-corner', 'dune-person', 'dune-low'], dune: true, layout: 'three', finishes: FABRICS, specs: DUNE_SPECS,
      about: 'Three seats and two backrests on the Dune frame. Add a corner or a chaise later and it still reads as one sofa.' },
    'tarn': { name: 'Tarn lounge chair', sub: 'Walnut, cognac leather', price: 1190, cat: 'armchairs', img: '3d-tarn-light', imgs: ['3d-tarn-light'], model: 'mid_century_lounge_chair', orbit: '-25deg 78deg 108%', meta: '82 × 86 × 74 cm', finishes: LEATHER, finishLabel: 'Leather',
      specs: [['82 cm', 'Width', 'Fits beside a Dune two-seat with room for a side table.'], ['42 cm', 'Seat height', 'Same as every seat in the collection.'], ['360°', 'Swivel', 'Steel base, returns to centre.'], ['18 kg', 'Weight', 'One person carries it.']],
      about: 'A bent-walnut shell, a loose leather cushion and a steel swivel base. The leather is aniline, so it marks and darkens with use. That is the point.' },
    'strand': { name: 'Strand side table', sub: 'Solid oak, two shelves', price: 420, cat: 'tables', img: '3d-strand-light', imgs: ['3d-strand-light'], model: 'side_table_01', orbit: '-35deg 75deg 110%', meta: '45 × 45 × 55 cm', finishes: WOOD, finishLabel: 'Wood',
      specs: [['45 cm', 'Footprint', 'Square, so it sits flush against any Dune arm.'], ['55 cm', 'Height', 'Level with the Dune armrest.'], ['2', 'Shelves', 'Books below, cup on top.'], ['7 kg', 'Weight', 'Light enough to move with one hand.']],
      about: 'Finger-jointed solid oak, oiled by hand. Two open shelves and nothing else.' },
    'dune-corner': { name: 'Dune corner sofa', sub: 'Modular, five fabrics', price: 4780, cat: 'sofas', img: 'dune-corner', imgs: ['dune-corner', 'dune-three-seat', 'dune-low', 'dune-person'], dune: true, layout: 'corner', finishes: FABRICS, specs: DUNE_SPECS,
      about: 'Four seats and a corner module. The corner works left or right, so you never order the wrong hand.' },
    'reed': { name: 'Reed armchair', sub: 'Oak frame, black leather', price: 980, cat: 'armchairs', img: '3d-reed-light', imgs: ['3d-reed-light'], model: 'modern_arm_chair_01', orbit: '-30deg 78deg 108%', meta: '64 × 70 × 80 cm', finishes: LEATHER, finishLabel: 'Leather',
      specs: [['64 cm', 'Width', 'Narrow enough for a hallway or a desk.'], ['42 cm', 'Seat height', 'Same as every seat in the collection.'], ['Oak', 'Frame', 'Solid, mortise and tenon joints.'], ['12 kg', 'Weight', 'Stacks two high for storage.']],
      about: 'A square oak frame with a leather sling seat and back. The leather tightens over the first month and then stays put.' },
    'haven': { name: 'Haven leather sofa', sub: 'Two-seat, cognac', price: 4150, cat: 'sofas', img: 'haven-leather-sofa', imgs: ['haven-leather-sofa'], meta: '180 × 90 × 76 cm', finishes: LEATHER, finishLabel: 'Leather',
      specs: [['180 cm', 'Width', 'A true two-seat, not a loveseat.'], ['42 cm', 'Seat height', 'Same as every seat in the collection.'], ['Steel', 'Legs', 'Powder-coated, felt-padded.'], ['48 kg', 'Weight', 'Two people, one doorway.']],
      about: 'A fixed two-seat in cognac aniline leather over a beech frame. Not modular, not meant to be.' },
    'moss': { name: 'Moss lounge chair', sub: 'Wool, walnut', price: 1120, cat: 'armchairs', img: 'moss-chair', imgs: ['moss-chair'], meta: '68 × 78 × 76 cm', finishes: FABRICS,
      specs: [['68 cm', 'Width', 'Low arms, easy to tuck under a table.'], ['40 cm', 'Seat height', 'Two centimetres lower than the sofas, for lounging.'], ['Walnut', 'Frame', 'Solid, oiled.'], ['11 kg', 'Weight', 'One hand on the backrest.']],
      about: 'A walnut frame with a wool seat and back. The cover zips off like every Marram piece.' },
    'ledge': { name: 'Ledge sideboard', sub: 'Slatted walnut, two doors', price: 1480, cat: 'tables', wide: true, img: '3d-ledge-light', imgs: ['3d-ledge-light'], model: 'modern_wooden_cabinet', orbit: '-20deg 80deg 112%', meta: '180 × 45 × 60 cm', finishes: WOOD, finishLabel: 'Wood',
      specs: [['180 cm', 'Width', 'Same width as a Dune three-seat, for a matched wall.'], ['60 cm', 'Height', 'Screen height for a seated eye line.'], ['2', 'Doors', 'Push to open, no handles.'], ['41 kg', 'Weight', 'Two people to position it.']],
      about: 'Slatted walnut doors on a solid frame, with an open shelf behind each door for cables and routers.' },
    'cove': { name: 'Cove sofa', sub: 'Fixed three-seat, olive', price: 2460, cat: 'sofas', img: 'hero-dune-olive', imgs: ['hero-dune-olive'], meta: '240 × 95 × 70 cm', finishes: FABRICS,
      specs: [['240 cm', 'Width', 'Three comfortable seats in a smaller room.'], ['42 cm', 'Seat height', 'Same as every seat in the collection.'], ['Beech', 'Frame', 'Kiln-dried, 10-year warranty.'], ['52 kg', 'Weight', 'Arrives in one piece.']],
      about: 'Our fixed sofa for people who know the room will not change. Same fabrics and seat height as Dune, one piece, lower price.' },
    'dune-daybed': { name: 'Dune daybed', sub: 'Six modules, five fabrics', price: 5420, cat: 'sofas', wide: true, img: 'dune-daybed', imgs: ['dune-daybed', 'dune-low', 'dune-person'], dune: true, layout: 'daybed', finishes: FABRICS, specs: DUNE_SPECS,
      about: 'Six seat modules with the backrests off. A sofa by day, a bed by night, and a corner sofa again when the guests leave.' },
    'lark': { name: 'Lark armchair', sub: 'Wool, ash', price: 890, cat: 'armchairs', img: 'reed-armchair', imgs: ['reed-armchair'], meta: '66 × 74 × 78 cm', finishes: FABRICS,
      specs: [['66 cm', 'Width', 'Our smallest seat.'], ['42 cm', 'Seat height', 'Same as every seat in the collection.'], ['Ash', 'Frame', 'Pale, straight grain.'], ['9 kg', 'Weight', 'Carry it to the window.']],
      about: 'An ash frame, a wool cushion, and a loose back pillow you can swap for any of the five fabrics.' }
  };
  const ORDER = Object.keys(CATALOG);
  const src = (n, s = '') => `img/${n}${s}.jpg`;
  const cardHTML = (slug, p, cls = '') => `
    <a class="card reveal ${p.wide ? 'wide' : ''} ${cls}" href="product.html?p=${slug}" data-cat="${p.cat}" data-price="${p.price}" data-order="${ORDER.indexOf(slug)}">
      <div class="frame zoom" style="view-transition-name:vt-${slug}">${p.model ? `<img class="only-light" src="${src(p.img, '-800')}" alt="${p.name}" loading="lazy"><img class="only-dark" src="${src(p.img.replace('-light', '-dark'), '-800')}" alt="${p.name}" loading="lazy">` : `<img src="${src(p.img, p.wide ? '' : '-800')}" alt="${p.name}" loading="lazy">${p.imgs[1] ? `<img class="alt" src="${src(p.imgs[1], '-800')}" alt="" loading="lazy">` : ''}`}${p.tag ? `<span class="tag">${p.tag}</span>` : ''}${p.model ? '<span class="tag tag-3d"><i aria-hidden="true" class="ph ph-cube"></i>3D</span>' : ''}</div>
      <div class="meta"><div><div class="name">${p.name}</div><div class="sub">${p.sub}</div></div><span class="price">${money(p.price)}</span></div>
    </a>`;

  /* ---------- Theme ---------- */
  const saved = localStorage.getItem('marram-theme');
  if (saved) root.setAttribute('data-theme', saved);
  $$('.theme-btn').forEach(b => b.addEventListener('click', e => {
    const dark = root.getAttribute('data-theme') === 'dark' || (!root.getAttribute('data-theme') && matchMedia('(prefers-color-scheme: dark)').matches);
    const next = dark ? 'light' : 'dark';
    const apply = () => { root.setAttribute('data-theme', next); localStorage.setItem('marram-theme', next); };
    /* the new theme grows in a circle from the button; browsers without view transitions just switch */
    if (reduce || !document.startViewTransition) { apply(); return; }
    const x = e.clientX || innerWidth - 80, y = e.clientY || 34;
    const r = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theme-swap');
    const t = document.startViewTransition(apply);
    t.ready.then(() => root.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${r}px at ${x}px ${y}px)`] }, { duration: 550, easing: 'cubic-bezier(.16,1,.3,1)', pseudoElement: '::view-transition-new(root)' }));
    t.finished.finally(() => root.classList.remove('theme-swap'));
  }));

  /* ---------- Reveal (IntersectionObserver, never a scroll listener) ---------- */
  const observeReveal = (scope = document) => {
    const items = $$('.reveal:not(.in)', scope);
    if (reduce || !('IntersectionObserver' in window)) { items.forEach(el => el.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(el => io.observe(el));
  };
  observeReveal();

  /* ---------- Count-up: feedback that a value changed ---------- */
  const tween = (el, from, to, fmt, ms = 500) => {
    if (reduce || from === to) { el.textContent = fmt(to); return; }
    const id = (el._tw = (el._tw || 0) + 1), t0 = performance.now();
    const step = now => { if (el._tw !== id) return; const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3); el.textContent = fmt(Math.round(from + (to - from) * e)); if (k < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
    setTimeout(() => { if (el._tw === id) el.textContent = fmt(to); }, ms + 60);
  };

  /* ---------- Drawers and modal (menu, cart, contact). One open at a time, Escape closes, focus returns. ---------- */
  let opener = null;
  const openLayer = id => {
    closeLayers();
    const el = document.getElementById(id); if (!el) return;
    opener = document.activeElement;
    el.hidden = false; setTimeout(() => el.classList.add('open'), 20);
    document.body.classList.add('locked');
    ($('[autofocus]', el) || $('button, a, input', el))?.focus();
  };
  const closeLayers = () => {
    $$('.layer.open').forEach(el => { el.classList.remove('open'); setTimeout(() => { el.hidden = true; }, 250); });
    document.body.classList.remove('locked');
    opener?.focus?.(); opener = null;
  };
  document.addEventListener('click', e => {
    const o = e.target.closest('[data-open]'); if (o) { e.preventDefault(); openLayer(o.dataset.open); return; }
    if (e.target.closest('[data-close]') || e.target.classList.contains('layer')) closeLayers();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLayers(); });
  $$('#menu a').forEach(a => a.addEventListener('click', closeLayers));

  /* ---------- Cart (localStorage) ---------- */
  const cart = { items: JSON.parse(localStorage.getItem('marram-cart') || '[]') };
  const saveCart = () => localStorage.setItem('marram-cart', JSON.stringify(cart.items));
  const renderCart = () => {
    const n = cart.items.reduce((s, i) => s + i.qty, 0);
    $$('.cart-count').forEach(c => { c.textContent = n; c.hidden = n === 0; });
    const list = $('#cart-items'); if (!list) return;
    const empty = $('#cart-empty'), foot = $('#cart-foot');
    list.innerHTML = cart.items.map((i, k) => `
      <li><img src="${src(i.img, '-800')}" alt=""><div><b>${i.name}</b><span>${i.option || ''}</span><div class="qty-row"><div class="stepper stepper-sm"><button data-cart-minus="${k}" aria-label="Decrease">−</button><output>${i.qty}</output><button data-cart-plus="${k}" aria-label="Increase">+</button></div><button class="link-btn" data-cart-remove="${k}">Remove</button></div></div><span class="price">${money(i.price * i.qty)}</span></li>`).join('');
    empty.hidden = n > 0; foot.hidden = n === 0;
    const sub = cart.items.reduce((s, i) => s + i.price * i.qty, 0);
    $('#cart-subtotal').textContent = money(sub);
    $('#cart-deposit').textContent = money(Math.round(sub / 2));
  };
  const addToCart = (slug, option, price) => {
    const p = CATALOG[slug]; if (!p) return;
    const key = slug + '|' + (option || '');
    const found = cart.items.find(i => i.key === key);
    if (found) found.qty++; else cart.items.push({ key, slug, name: p.name, img: p.img, option, price: price || p.price, qty: 1 });
    saveCart(); renderCart(); openLayer('cart');
  };
  document.addEventListener('click', e => {
    const t = e.target.closest('[data-cart-minus],[data-cart-plus],[data-cart-remove]'); if (!t) return;
    const k = +(t.dataset.cartMinus ?? t.dataset.cartPlus ?? t.dataset.cartRemove);
    if ('cartRemove' in t.dataset) cart.items.splice(k, 1);
    else if ('cartPlus' in t.dataset) cart.items[k].qty++;
    else if (--cart.items[k].qty <= 0) cart.items.splice(k, 1);
    saveCart(); renderCart();
  });
  $('#checkout')?.addEventListener('click', () => { $('#checkout-note').hidden = false; });
  renderCart();

  /* ---------- Contact form: inline validation, success state ---------- */
  const form = $('#contact-form');
  if (form) {
    form.addEventListener('submit', e => {
      e.preventDefault();
      let ok = true;
      $$('[required]', form).forEach(f => {
        const bad = !f.value.trim() || (f.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(f.value));
        f.setAttribute('aria-invalid', bad); $('#' + f.id + '-err').hidden = !bad; if (bad && ok) { f.focus(); ok = false; }
      });
      if (!ok) return;
      form.hidden = true; $('#contact-done').hidden = false;
    });
    $$('[required]', form).forEach(f => f.addEventListener('input', () => { f.removeAttribute('aria-invalid'); $('#' + f.id + '-err').hidden = true; }));
  }

  /* ---------- Home: Dune builder ---------- */
  const builder = $('[data-builder]');
  if (builder) {
    const total = $('[data-total]', builder), count = $('[data-count]', builder);
    let last = null;
    const update = () => {
      let sum = 0, n = 0;
      $$('.module', builder).forEach(m => { const q = +$('output', m).value; sum += q * +m.dataset.price; n += q; });
      if (last === null) total.textContent = money(sum); else tween(total, last, sum, money);
      last = sum; count.textContent = n + (n === 1 ? ' module' : ' modules');
      builder.dataset.sum = sum;
    };
    $$('.stepper', builder).forEach(s => {
      const out = $('output', s);
      $('[data-minus]', s).addEventListener('click', () => { out.value = Math.max(0, +out.value - 1); update(); });
      $('[data-plus]', s).addEventListener('click', () => { out.value = Math.min(8, +out.value + 1); update(); });
    });
    /* plan view: seats in a row, a corner turns the row, a chaise sticks out, the ottoman floats in front */
    const board = $('[data-plan]', builder), dim = $('[data-dim]', builder);
    const drawPlan = () => {
      const q = {}; $$('.module', builder).forEach(m => q[m.dataset.type] = +$('output', m).value);
      const items = [];
      const seats = q.seat, corners = Math.min(q.corner, 2), chaise = Math.min(q.chaise, 2), ott = Math.min(q.ottoman, 3);
      let c = 0, row = 1, width = 0, depth = 1;
      if (corners >= 1) { items.push({ t: 'corner', c: 0, r: 1, w: 1, h: 1 }); c = 1; }
      const downSeats = corners >= 1 ? Math.min(2, Math.floor(seats / 2)) : 0;
      for (let i = 0; i < seats - downSeats; i++) { items.push({ t: 'seat', c: c++, r: 1, w: 1, h: 1 }); }
      for (let i = 0; i < downSeats; i++) { items.push({ t: 'seat', c: 0, r: 2 + i, w: 1, h: 1, down: true }); depth = Math.max(depth, 2 + i); }
      if (corners >= 2) { items.push({ t: 'corner', c: c++, r: 1, w: 1, h: 1, flip: true }); }
      for (let i = 0; i < chaise; i++) { items.push({ t: 'chaise', c: c++, r: 1, w: 1, h: 2 }); depth = Math.max(depth, 2); }
      width = c;
      const bottom = Math.max(...items.map(i => i.r + i.h), 2);
      for (let i = 0; i < ott; i++) { items.push({ t: 'ottoman', c: (downSeats ? 1.2 : 0.2) + i * 1.15, r: bottom + 0.35, w: 1, h: 1 }); }
      /* centre the layout on a 6 x 4.5 grid (square cells on a 4:3 board) */
      const minR = Math.min(...items.map(i => i.r), 1);
      const maxC = Math.max(...items.map(i => i.c + i.w), 1), maxR = Math.max(...items.map(i => i.r + i.h), 2);
      const ox = (6 - maxC) / 2, oy = (4.5 - (maxR - minR)) / 2 - minR;
      const keys = items.map((it, i) => it.t + ':' + i);
      const existing = $$('.pm', board);
      existing.forEach((el, i) => { if (i >= items.length || el.dataset.t !== items[i].t) { el.classList.add('bye'); setTimeout(() => el.remove(), 300); } });
      let k = 0;
      items.forEach((it, i) => {
        let el = existing[i] && existing[i].dataset.t === it.t && !existing[i].classList.contains('bye') ? existing[i] : null;
        if (!el) { el = document.createElement('div'); el.className = 'pm ' + it.t + ' new'; el.dataset.t = it.t; board.appendChild(el); setTimeout(() => el.classList.remove('new'), 600); }
        el.classList.toggle('flip', !!it.flip);
        el.style.setProperty('--c', ox + it.c); el.style.setProperty('--r', oy + it.r); el.style.setProperty('--w', it.w); el.style.setProperty('--h', it.h);
      });
      const emptyEl = $('.plan-empty', board);
      if (!items.length) { if (!emptyEl) board.insertAdjacentHTML('beforeend', '<div class="plan-empty">Add a seat to start a layout.</div>'); } else emptyEl?.remove();
      const wcm = Math.max(width, 1) * 95, dcm = (depth > 1 ? depth : 1) * 95;
      dim.textContent = items.length ? `${wcm} × ${dcm} cm` : '';
    };
    builder.addEventListener('click', e => { if (e.target.closest('[data-minus],[data-plus]')) drawPlan(); });
    drawPlan();
    $('[data-add-layout]', builder)?.addEventListener('click', () => {
      const parts = $$('.module', builder).map(m => [+$('output', m).value, $('.n', m).textContent]).filter(([q]) => q > 0).map(([q, n]) => `${q} ${n.toLowerCase()}`).join(', ');
      addToCart('dune-three-seat', 'Custom layout: ' + parts, +builder.dataset.sum);
    });
    update();
  }

  /* ---------- Home: the hero piece follows the pointer, then goes back to its slow turn ---------- */
  const heroMv = $('#hero-model');
  if (heroMv && !reduce && matchMedia('(hover:hover)').matches) {
    const stage = heroMv.closest('.stage'); stage.classList.add('live');
    let raf = 0, idle = 0, px = 0, py = 0;
    const base = { yaw: -28, pitch: 80 };
    const paint = () => { raf = 0; heroMv.cameraOrbit = `${base.yaw + px * 22}deg ${base.pitch - py * 7}deg 105%`; };
    stage.addEventListener('pointermove', e => {
      const r = stage.getBoundingClientRect();
      px = ((e.clientX - r.left) / r.width - .5) * 2; py = ((e.clientY - r.top) / r.height - .5) * 2;
      heroMv.removeAttribute('auto-rotate');
      if (!raf) raf = requestAnimationFrame(paint);
      clearTimeout(idle); idle = setTimeout(() => heroMv.setAttribute('auto-rotate', ''), 1800);
    });
    stage.addEventListener('pointerleave', () => { clearTimeout(idle); idle = setTimeout(() => heroMv.setAttribute('auto-rotate', ''), 600); });
  }

  /* ---------- Home: manifesto words, so the scroll-driven ink-in has something to grab ---------- */
  const big = $('.c-man .say p.big');
  if (big) {
    let i = 0;
    const wrap = node => {
      [...node.childNodes].forEach(n => {
        if (n.nodeType === 3) {
          const frag = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach(part => {
            if (!part) return;
            if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
            const w = document.createElement('span'); w.className = 'w'; w.style.setProperty('--i', i++); w.textContent = part; frag.appendChild(w);
          });
          n.replaceWith(frag);
        } else if (n.nodeType === 1) wrap(n);
      });
    };
    wrap(big);
  }

  /* ---------- Home: materials rail. Pick a swatch, the close-up and caption follow. ---------- */
  const matBig = $('.mat-big');
  if (matBig) {
    const img = $('[data-mat-img]'), name = $('[data-mat-name]'), group = $('[data-mat-group]'), line = $('[data-mat-line]');
    $$('.sw').forEach(b => b.addEventListener('click', () => {
      $$('.sw').forEach(x => x.setAttribute('aria-checked', 'false'));
      b.setAttribute('aria-checked', 'true');
      matBig.classList.add('swap');
      setTimeout(() => {
        const alt = b.dataset.name + ' ' + b.dataset.group.toLowerCase() + ', close up';
        img.src = b.dataset.img; img.alt = alt;
        name.textContent = b.dataset.name; group.textContent = ' · ' + b.dataset.group; line.textContent = b.dataset.line;
        const done = () => matBig.classList.remove('swap');
        if (img.complete) done(); else img.addEventListener('load', done, { once: true });
      }, reduce ? 0 : 180);
    }));
  }

  /* ---------- Home: 3D switcher. One WebGL context for the band; reduced motion stops auto-rotate. ---------- */
  if (reduce) $$('model-viewer').forEach(m => m.removeAttribute('auto-rotate'));
  const mv = $('#coll-model');
  if (mv) {
    const viewer = mv.closest('.viewer');
    const name = $('[data-name]', viewer), meta = $('[data-meta]', viewer), priceOut = $('[data-price]', viewer), link = $('[data-view]', viewer);
    $$('.piece').forEach(b => b.addEventListener('click', () => {
      $$('.piece').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      const p = CATALOG[b.dataset.slug];
      viewer.classList.add('swapping');
      mv.src = `models/${p.model}/${p.model}_1k.gltf`; mv.alt = p.name + ', turnable in 3D';
      mv.cameraOrbit = p.orbit; mv.jumpCameraToGoal?.();
      setTimeout(() => { name.textContent = p.name; meta.textContent = p.sub + '. ' + p.meta; priceOut.textContent = money(p.price); link.href = 'product.html?p=' + b.dataset.slug; viewer.classList.remove('swapping'); }, 220);
    }));
    $('[data-add-piece]', viewer)?.addEventListener('click', () => addToCart($('.piece[aria-pressed="true"]').dataset.slug));
  }

  /* ---------- Collection: grid from the catalogue, filters and sort in the URL ---------- */
  const grid = $('[data-grid]');
  if (grid) {
    const promo = $('.promo', grid);
    ORDER.forEach(slug => grid.insertAdjacentHTML('beforeend', cardHTML(slug, CATALOG[slug])));
    const chips = $$('[data-filter]'), sort = $('[data-sort]'), results = $('[data-results]'), empty = $('[data-empty]');
    const cards = () => $$('.card', grid);
    const params = new URLSearchParams(location.search);
    if (params.get('type')) chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === params.get('type'))));
    if (params.get('sort')) sort.value = params.get('sort');
    const apply = () => {
      const active = $('[data-filter][aria-pressed="true"]')?.dataset.filter || 'all';
      let shown = 0;
      cards().forEach(c => { const ok = active === 'all' || c.dataset.cat === active; c.classList.toggle('hidden', !ok); if (ok) shown++; });
      results.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
      empty.hidden = shown !== 0;
      const by = sort.value, list = cards().filter(c => !c.classList.contains('hidden'));
      list.sort((a, b) => by === 'low' ? a.dataset.price - b.dataset.price : by === 'high' ? b.dataset.price - a.dataset.price : a.dataset.order - b.dataset.order);
      list.forEach(c => grid.appendChild(c));
      if (promo) { promo.style.display = active === 'all' && by === 'featured' ? '' : 'none'; if (list[4]) grid.insertBefore(promo, list[4]); }
      const q = new URLSearchParams(); if (active !== 'all') q.set('type', active); if (by !== 'featured') q.set('sort', by);
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
      observeReveal(grid);
    };
    chips.forEach(ch => ch.addEventListener('click', () => { chips.forEach(c => c.setAttribute('aria-pressed', 'false')); ch.setAttribute('aria-pressed', 'true'); apply(); }));
    sort.addEventListener('change', apply);
    apply();
  }

  /* ---------- Product: one template, filled from the catalogue (?p=slug) ---------- */
  const pdp = $('[data-pdp]');
  if (pdp) {
    const slug = new URLSearchParams(location.search).get('p');
    const key = CATALOG[slug] ? slug : 'dune-three-seat';
    const p = CATALOG[key];
    document.title = p.name + '. Marram';
    $('[data-crumb-cat]').textContent = { sofas: 'Sofas', armchairs: 'Armchairs', tables: 'Tables' }[p.cat];
    $('[data-crumb-cat]').href = 'collection.html?type=' + p.cat;
    $('[data-crumb]').textContent = p.name; $('[data-title]').textContent = p.name;
    $('[data-sticky-name]').textContent = p.name; $('[data-about]').textContent = p.about;
    /* gallery: 3D first when the piece has a model, then photos */
    const main = $('[data-main]'), thumbs = $('.thumbs');
    main.style.viewTransitionName = 'vt-' + key;
    const slides = [];
    if (p.model) slides.push({ model: p.model, orbit: p.orbit, alt: p.name + ', turnable in 3D', thumb: src(p.img, '-800') });
    p.imgs.forEach(i => slides.push({ img: src(i), alt: p.name, thumb: src(i, '-800') }));
    const show = k => {
      const s = slides[k];
      main.innerHTML = s.model
        ? `<model-viewer src="models/${s.model}/${s.model}_1k.gltf" alt="${s.alt}" camera-controls ${reduce ? '' : 'auto-rotate'} auto-rotate-delay="1500" rotation-per-second="14deg" disable-zoom interaction-prompt="none" touch-action="pan-y" shadow-intensity="1" exposure="1.05" environment-image="neutral" camera-orbit="${s.orbit}" field-of-view="26deg"></model-viewer><span class="hint"><i aria-hidden="true" class="ph ph-hand-grabbing"></i>Drag to turn</span>`
        : `<img src="${s.img}" alt="${s.alt}" ${k === 0 ? 'fetchpriority="high"' : ''}>`;
      $$('button', thumbs).forEach((b, i) => b.setAttribute('aria-current', String(i === k)));
    };
    thumbs.innerHTML = slides.map((s, k) => `<button aria-current="${k === 0}" aria-label="View ${k + 1}"><img src="${s.thumb}" alt="">${s.model ? '<span class="t3d">3D</span>' : ''}</button>`).join('');
    $$('button', thumbs).forEach((b, k) => b.addEventListener('click', () => show(k)));
    thumbs.hidden = slides.length < 2;
    show(0);
    /* finishes */
    const fin = $('[data-finishes]'); $('[data-finish-label]').textContent = p.finishLabel || 'Fabric';
    fin.innerHTML = p.finishes.map((f, i) => `<button class="swatch swatch-lg" role="radio" aria-checked="${i === 0}" data-name="${f.name}" aria-label="${f.name}"><span style="background:${f.hex}"></span></button>`).join('');
    const finOut = $('[data-finish-name]'); finOut.textContent = p.finishes[0].name;
    $$('.swatch', fin).forEach(s => s.addEventListener('click', () => { $$('.swatch', fin).forEach(x => x.setAttribute('aria-checked', 'false')); s.setAttribute('aria-checked', 'true'); finOut.textContent = s.dataset.name; }));
    /* layouts: Dune only */
    const lay = $('[data-layouts]');
    if (p.dune) {
      lay.hidden = false;
      $('.seg', lay).innerHTML = DUNE_LAYOUTS.map(l => `<label><input type="radio" name="config" value="${l.id}" data-price="${l.price}" ${l.id === p.layout ? 'checked' : ''}><span><span class="t">${l.name}</span><span class="d">${l.d}</span></span><span class="price">${money(l.price)}</span></label>`).join('');
    } else lay.hidden = true;
    $('[data-dune-story]').hidden = !p.dune;
    /* specs */
    $('[data-specs]').innerHTML = p.specs.map(([v, k, d], i) => `<div class="spec-tile reveal" data-delay="${i}"><span class="v">${v}</span><span class="k">${k}</span><p>${d}</p></div>`).join('');
    $('[data-spec-more]').hidden = !p.dune;
    /* price, quantity, cart */
    const priceOuts = $$('[data-price]'), qty = $('[data-qty]'), fine = $('[data-fin]');
    const base = () => p.dune ? +$('input[name="config"]:checked').dataset.price : p.price;
    const recalc = () => { const t = base() * +qty.value; priceOuts.forEach(o => o.textContent = money(t)); fine.textContent = 'or ' + money(Math.round(t / 12)) + '/mo for 12 months'; };
    $$('input[name="config"]').forEach(r => r.addEventListener('change', recalc));
    $('[data-minus]', pdp).addEventListener('click', () => { qty.value = Math.max(1, +qty.value - 1); recalc(); });
    $('[data-plus]', pdp).addEventListener('click', () => { qty.value = Math.min(6, +qty.value + 1); recalc(); });
    recalc();
    $$('[data-add]').forEach(b => b.addEventListener('click', () => {
      const opt = (p.dune ? $('input[name="config"]:checked').parentElement.querySelector('.t').textContent + ', ' : '') + finOut.textContent;
      for (let i = 0; i < +qty.value; i++) addToCart(key, opt, base());
    }));
    /* related: next four in the catalogue */
    const rel = $('[data-related]');
    const others = ORDER.filter(s => s !== key).slice(0, 8).sort((a, b) => (CATALOG[a].cat === p.cat) - (CATALOG[b].cat === p.cat)).slice(0, 4);
    rel.innerHTML = others.map(s => cardHTML(s, { ...CATALOG[s], wide: false })).join('');
    document.body.classList.add('has-sticky');
    observeReveal();
  }
})();
