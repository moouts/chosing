/* CHOSING© — Projetos: filters (GSAP Flip), Grade ↔ Lista (Flip), floating preview, toggle visibility. */
(function () {
  'use strict';
  var list = document.getElementById('pj-list'); if (!list) return;
  var items = [].slice.call(list.querySelectorAll('.pj-i')), pills = [].slice.call(document.querySelectorAll('.pj-pill'));
  var count = document.getElementById('pj-count'), tg = document.getElementById('pj-tg'), empty = document.getElementById('pj-empty');
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, mqM = matchMedia('(max-width: 767px)');
  var F = window.Flip && window.gsap ? window.Flip : null, anim = F && !RM;
  if (F) gsap.registerPlugin(Flip);
  var busy = false;

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function match(el, cat) { return cat === 'all' || (el.getAttribute('data-cat') || '').split(' ').indexOf(cat) > -1; }
  function setCount(n) { if (count) count.textContent = pad(n); if (empty) empty.hidden = n > 0; }

  /* ---------- filters ---------- */
  function filter(cat, instant) {
    if (busy) return;
    pills.forEach(function (p) { p.setAttribute('aria-pressed', p.getAttribute('data-filter') === cat ? 'true' : 'false'); });
    var out = items.filter(function (el) { return !el.hidden && !match(el, cat); }), keep = items.filter(function (el) { return match(el, cat); });
    setCount(keep.length);
    if (!anim || instant) { items.forEach(function (el) { el.hidden = !match(el, cat); }); if (window.ScrollTrigger) ScrollTrigger.refresh(); return; }
    busy = true;
    function relayout() {
      var state = Flip.getState(items.filter(function (el) { return !el.hidden; }).concat(keep));
      var entering = keep.filter(function (el) { return el.hidden; });
      out.forEach(function (el) { el.hidden = true; gsap.set(el, { clearProps: 'opacity,scale' }); });
      keep.forEach(function (el) { el.hidden = false; });
      Flip.from(state, {
        duration: .6, ease: 'power3.inOut', absolute: false, nested: true,
        onEnter: function (els) { return gsap.fromTo(els, { opacity: 0, scale: .98 }, { opacity: 1, scale: 1, duration: .4, delay: .2, ease: 'power2.out', clearProps: 'opacity,scale' }); },
        onComplete: function () { busy = false; if (window.ScrollTrigger) ScrollTrigger.refresh(); }
      });
      if (!entering.length && !out.length) busy = false;
    }
    if (out.length) gsap.to(out, { opacity: 0, scale: .98, duration: .25, ease: 'power2.in', onComplete: relayout }); else relayout();
  }
  pills.forEach(function (p) { p.addEventListener('click', function () { filter(p.getAttribute('data-filter')); }); });
  var q = (location.search.match(/[?&]filter=([^&]+)/) || [])[1], map = { llm: 'llm', saas: 'saas', maritime: 'maritime' };
  filter(map[q] || 'all', true);

  /* ---------- Grade ↔ Lista ---------- */
  function setMode(m, instant) {
    if (mqM.matches) m = 'grid';
    var isList = m === 'list'; if (list.classList.contains('is-list') === isList) return;
    if (tg) [].forEach.call(tg.querySelectorAll('button'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-mode') === m ? 'true' : 'false'); });
    var vis = items.filter(function (el) { return !el.hidden; });
    if (!anim || instant) { list.classList.toggle('is-list', isList); return; }
    var state = Flip.getState(vis.concat(vis.map(function (el) { return el.querySelector('.pj-i__name'); }), vis.map(function (el) { return el.querySelector('.pj-i__ar'); })));
    list.classList.toggle('is-list', isList);
    Flip.from(state, { duration: .6, ease: 'power3.inOut', nested: true, absolute: false, onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
    var fresh = vis.map(function (el) { return isList ? [el.querySelector('.pj-i__n'), el.querySelector('.pj-i__sec'), el.querySelector('.pj-i__type')] : [el.querySelector('.pj-i__m'), el.querySelector('.pj-i__tags')]; });
    gsap.fromTo([].concat.apply([], fresh), { opacity: 0 }, { opacity: 1, duration: .4, delay: .35, ease: 'power2.out', clearProps: 'opacity' });
    if (isList) gsap.fromTo(vis, { '--ln': 0 }, { '--ln': 1, duration: .8, ease: 'expo.inOut', stagger: .06, delay: .1 });
  }
  if (tg) [].forEach.call(tg.querySelectorAll('button'), function (b) { b.addEventListener('click', function () { setMode(b.getAttribute('data-mode')); }); });
  (mqM.addEventListener ? mqM.addEventListener('change', function () { if (mqM.matches) setMode('grid', true); }) : mqM.addListener(function () { if (mqM.matches) setMode('grid', true); }));

  /* toggle shows while the index is on screen */
  if (tg && window.IntersectionObserver) new IntersectionObserver(function (es) { es.forEach(function (e) { tg.classList.toggle('is-in', e.isIntersecting); }); }, { rootMargin: '-30% 0px -30% 0px' }).observe(document.getElementById('pj-idx'));

  /* ---------- floating preview (list mode, fine pointers) ---------- */
  var fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (fine) {
    var pv = document.createElement('div'); pv.className = 'pj-prev'; pv.setAttribute('aria-hidden', 'true'); document.body.appendChild(pv);
    var rx = 0, ry = 0, cx = 0, cy = 0, raf = 0, hot = null;
    function tick() { cx += (rx - cx) * .18; cy += (ry - cy) * .18; pv.style.transform = 'translate(' + (cx + 24) + 'px,' + (cy - 100) + 'px)'; raf = (hot || Math.abs(rx - cx) > .5) ? requestAnimationFrame(tick) : 0; }
    function show(el) {
      if (hot === el) return; if (hot) hot.classList.remove('is-hot'); hot = el;
      list.classList.toggle('is-hovering', !!el);
      if (!el) { pv.classList.remove('active'); var ov = pv.querySelector('video'); if (ov) ov.pause(); return; }
      el.classList.add('is-hot');
      var src = el.getAttribute('data-video'), po = el.getAttribute('data-poster'), v = pv.querySelector('video');
      if (!v) { v = document.createElement('video'); v.muted = true; v.loop = true; v.playsInline = true; v.setAttribute('playsinline', ''); pv.appendChild(v); }
      if (v.getAttribute('src') !== (src || null)) { v.poster = po; if (src) v.src = src; else { v.removeAttribute('src'); v.load(); } }
      if (src && !RM) { var p = v.play(); if (p && p.catch) p.catch(function () {}); }
      pv.classList.add('active');
    }
    list.addEventListener('mousemove', function (e) {
      rx = e.clientX; ry = e.clientY;
      if (!list.classList.contains('is-list')) { show(null); return; }
      var el = e.target.closest('.pj-i'); if (el && !hot) { cx = rx; cy = ry; }
      show(el || null); if (!raf) raf = requestAnimationFrame(tick);
    });
    list.addEventListener('mouseleave', function () { show(null); });
    addEventListener('scroll', function () { if (hot) show(null); }, { passive: true });
  }
})();
