/* Marram: shared behaviour. No framework: three static pages do not justify one. */
(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Theme: system by default, user choice remembered */
  const saved = localStorage.getItem('marram-theme');
  if (saved) root.setAttribute('data-theme', saved);
  document.querySelectorAll('.theme-btn').forEach(b => b.addEventListener('click', () => {
    const dark = root.getAttribute('data-theme') === 'dark' ||
      (!root.getAttribute('data-theme') && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const next = dark ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    localStorage.setItem('marram-theme', next);
  }));

  /* Scroll reveal: IntersectionObserver, never a scroll listener */
  const items = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    items.forEach(el => io.observe(el));
  }

  const money = n => '$' + n.toLocaleString('en-US');
  /* Count-up: feedback that a value changed (skipped under reduced motion) */
  const tween = (el, from, to, fmt, ms = 500) => {
    if (reduce || from === to) { el.textContent = fmt(to); return; }
    const id = (el._tw = (el._tw || 0) + 1), t0 = performance.now();
    const step = now => {
      if (el._tw !== id) return;
      const k = Math.min(1, (now - t0) / ms), e = 1 - Math.pow(1 - k, 3);
      el.textContent = fmt(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    setTimeout(() => { if (el._tw === id) el.textContent = fmt(to); }, ms + 60); /* exact value even if frames are throttled */
  };

  /* Home: module builder (sample prices) */
  const builder = document.querySelector('[data-builder]');
  if (builder) {
    const total = builder.querySelector('[data-total]');
    const count = builder.querySelector('[data-count]');
    let last = null;
    const update = () => {
      let sum = 0, n = 0;
      builder.querySelectorAll('.module').forEach(m => {
        const q = +m.querySelector('output').value;
        sum += q * +m.dataset.price; n += q;
      });
      if (last === null) total.textContent = money(sum); else tween(total, last, sum, money);
      last = sum;
      count.textContent = n + (n === 1 ? ' module' : ' modules');
    };
    builder.querySelectorAll('.stepper').forEach(s => {
      const out = s.querySelector('output');
      s.querySelector('[data-minus]').addEventListener('click', () => { out.value = Math.max(0, +out.value - 1); update(); });
      s.querySelector('[data-plus]').addEventListener('click', () => { out.value = Math.min(8, +out.value + 1); update(); });
    });
    update();
  }

  /* Collection: filter chips + sort */
  const grid = document.querySelector('[data-grid]');
  if (grid) {
    const chips = document.querySelectorAll('[data-filter]');
    const sort = document.querySelector('[data-sort]');
    const results = document.querySelector('[data-results]');
    const empty = document.querySelector('[data-empty]');
    const cards = () => [...grid.querySelectorAll('.card')];
    const apply = () => {
      const active = document.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter || 'all';
      let shown = 0;
      cards().forEach(c => {
        const ok = active === 'all' || c.dataset.cat === active;
        c.classList.toggle('hidden', !ok); if (ok) shown++;
      });
      const promo = grid.querySelector('.promo');
      if (promo) promo.style.display = active === 'all' ? '' : 'none';
      results.textContent = shown + (shown === 1 ? ' piece' : ' pieces');
      empty.hidden = shown !== 0;
      const by = sort.value;
      const list = cards().filter(c => !c.classList.contains('hidden'));
      list.sort((a, b) => by === 'low' ? a.dataset.price - b.dataset.price : by === 'high' ? b.dataset.price - a.dataset.price : a.dataset.order - b.dataset.order);
      list.forEach(c => grid.appendChild(c));
      if (promo && active === 'all' && list[4]) grid.insertBefore(promo, list[4]);
    };
    chips.forEach(ch => ch.addEventListener('click', () => {
      chips.forEach(c => c.setAttribute('aria-pressed', 'false'));
      ch.setAttribute('aria-pressed', 'true'); apply();
    }));
    sort.addEventListener('change', apply);
    /* URL reflects state, so a filtered view can be shared */
    const params = new URLSearchParams(location.search);
    const t = params.get('type'), so = params.get('sort');
    if (t) chips.forEach(c => c.setAttribute('aria-pressed', String(c.dataset.filter === t)));
    if (so) sort.value = so;
    const sync = () => {
      const q = new URLSearchParams();
      const active = document.querySelector('[data-filter][aria-pressed="true"]')?.dataset.filter || 'all';
      if (active !== 'all') q.set('type', active);
      if (sort.value !== 'featured') q.set('sort', sort.value);
      history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : ''));
    };
    chips.forEach(ch => ch.addEventListener('click', sync));
    sort.addEventListener('change', sync);
    apply();
  }

  /* Product: gallery, fabric, configuration, quantity */
  const pdp = document.querySelector('[data-pdp]');
  if (pdp) {
    const main = pdp.querySelector('[data-main]');
    pdp.querySelectorAll('.thumbs button').forEach(b => b.addEventListener('click', () => {
      pdp.querySelectorAll('.thumbs button').forEach(x => x.setAttribute('aria-current', 'false'));
      b.setAttribute('aria-current', 'true');
      main.src = b.dataset.src; main.alt = b.querySelector('img').alt;
    }));
    const fabricOut = pdp.querySelector('[data-fabric-name]');
    pdp.querySelectorAll('.swatch').forEach(s => s.addEventListener('click', () => {
      pdp.querySelectorAll('.swatch').forEach(x => x.setAttribute('aria-checked', 'false'));
      s.setAttribute('aria-checked', 'true'); fabricOut.textContent = s.dataset.name;
    }));
    const priceOuts = document.querySelectorAll('[data-price]');
    const qty = pdp.querySelector('[data-qty]');
    const recalc = () => {
      const base = +pdp.querySelector('input[name="config"]:checked').dataset.price;
      const q = +qty.value;
      priceOuts.forEach(o => o.textContent = money(base * q));
      pdp.querySelector('[data-fin]').textContent = 'or ' + money(Math.round(base * q / 12)) + '/mo for 12 months';
    };
    pdp.querySelectorAll('input[name="config"]').forEach(r => r.addEventListener('change', recalc));
    pdp.querySelector('[data-minus]').addEventListener('click', () => { qty.value = Math.max(1, +qty.value - 1); recalc(); });
    pdp.querySelector('[data-plus]').addEventListener('click', () => { qty.value = Math.min(6, +qty.value + 1); recalc(); });
    recalc();
    document.body.classList.add('has-sticky');
  }

  /* Home: 3D collection switcher, one WebGL context for six pieces. Reduced motion stops auto-rotate. */
  if (reduce) document.querySelectorAll('model-viewer').forEach(m => m.removeAttribute('auto-rotate'));
  /* Numbers band: count up once when it scrolls into view */
  const band = document.querySelector('.nums');
  if (band && !reduce && 'IntersectionObserver' in window) {
    const nums = [...band.querySelectorAll('.n')].map(el => { const m = el.textContent.match(/^(\d+)(.*)$/); if (!m) return null; el.textContent = '0' + m[2]; return { el, to: +m[1], rest: m[2] }; }).filter(Boolean);
    const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { nums.forEach(n => tween(n.el, 0, n.to, v => v + n.rest, 900)); io.disconnect(); } }, { threshold: .25 });
    io.observe(band);
  }

  const mv = document.getElementById('coll-model');
  if (mv) {
    const viewer = mv.closest('.viewer');
    const name = document.querySelector('[data-name]'), meta = document.querySelector('[data-meta]'), priceOut = document.querySelector('.viewer [data-price]');
    document.querySelectorAll('.piece').forEach(b => b.addEventListener('click', () => {
      document.querySelectorAll('.piece').forEach(x => x.setAttribute('aria-pressed', 'false'));
      b.setAttribute('aria-pressed', 'true');
      viewer.classList.add('swapping');
      mv.src = b.dataset.src; mv.alt = b.dataset.name + ', turnable in 3D';
      mv.cameraOrbit = b.dataset.orbit; mv.jumpCameraToGoal?.();
      setTimeout(() => { name.textContent = b.dataset.name; meta.textContent = b.dataset.meta; priceOut.textContent = b.dataset.price; viewer.classList.remove('swapping'); }, 220);
    }));
  }
})();
