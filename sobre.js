/* CHOSING© — Sobre: video controls, agent card (typing + timer), film scrub, hairlines, pixel glyphs. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, G = !!(window.gsap && window.ScrollTrigger);
  var v = document.getElementById('ab-video');

  /* ---------- video controls ---------- */
  if (v) {
    var snd = document.querySelector('[data-snd]'), ply = document.querySelector('[data-play]');
    function syncCtl() {
      if (snd) { snd.textContent = v.muted ? 'Ativar som ↗' : 'Silenciar'; snd.setAttribute('aria-pressed', v.muted ? 'false' : 'true'); }
      if (ply) ply.textContent = v.paused ? 'Reproduzir' : 'Pausar';
    }
    if (snd) snd.addEventListener('click', function () { v.muted = !v.muted; if (!v.muted && v.paused) v.play().catch(function () {}); syncCtl(); });
    if (ply) ply.addEventListener('click', function () { if (v.paused) { v.__user = 0; v.play().catch(function () {}); } else { v.__user = 1; v.pause(); } syncCtl(); });
    ['play', 'pause', 'volumechange'].forEach(function (e) { v.addEventListener(e, syncCtl); });
    syncCtl();
    /* pause off-screen, resume on return (unless the visitor paused it) */
    if (window.IntersectionObserver) new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { if (!v.__user && v.__started) v.play().catch(function () {}); } else if (!v.paused) v.pause(); });
    }, { threshold: .15 }).observe(v);
    v.addEventListener('play', function () { v.__started = 1; });
    /* no loader on this visit (reduced motion / no JS loader): leave it paused until the visitor plays it */
  }

  /* ---------- agent card: timer + typed lines ---------- */
  var timer = document.querySelector('[data-timer]');
  if (v && timer) {
    var last = -1;
    var upd = function () { var s = Math.floor(v.currentTime || 0); if (s === last) return; last = s; timer.textContent = ('0' + Math.floor(s / 60)).slice(-2) + ':' + ('0' + s % 60).slice(-2); };
    v.addEventListener('timeupdate', upd); v.addEventListener('seeked', upd);
  }
  var type = document.querySelector('[data-type]');
  if (type) {
    var lines = ['Estruturando processos, contratos e preços…', 'E como esse corpus de IA atua no meu negócio?'], li = 0;
    if (RM) type.textContent = lines[0];
    else (function cycle() {
      var txt = lines[li], i = 0;
      (function add() { type.textContent = txt.slice(0, ++i); if (i < txt.length) setTimeout(add, 38 + Math.random() * 40); else setTimeout(del, 2600); })();
      function del() { type.textContent = txt.slice(0, --i); if (i > 0) setTimeout(del, 16); else { li = (li + 1) % lines.length; setTimeout(cycle, 380); } }
    })();
  }

  /* ---------- pixel glyphs (6×6) ---------- */
  var GL = {
    a: '..##....##..############..##....##..',
    b: '##..####..##............##..####..##',
    c: '#......#......#......#.#....##...###',
    d: '#######....##.##.##.##.##....#######'
  };
  [].forEach.call(document.querySelectorAll('[data-glyph]'), function (el) {
    var p = GL[el.getAttribute('data-glyph')] || GL.a, h = '';
    for (var i = 0; i < 36; i++) h += '<i' + (p[i] === '#' ? '' : ' class="o"') + '></i>';
    el.innerHTML = h;
  });

  if (!G || RM) return;
  var FX = window.ChosingFX || {};

  /* ---------- film: scale .94 → 1 while it enters, agent card rises 24px ---------- */
  var film = document.querySelector('.ab-film__m'), agent = document.querySelector('.ab-agent');
  if (film) gsap.fromTo(film, { scale: .94 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: film, start: 'top bottom', end: 'top 25%', scrub: .6 } });
  if (agent) gsap.fromTo(agent, { y: 24 }, { y: 0, ease: 'none', scrollTrigger: { trigger: film || agent, start: 'top bottom', end: 'top 25%', scrub: .6 } });

  /* ---------- hairlines draw left → right as each list enters ---------- */
  [['.ab-rows', '.ab-rows li'], ['.ab-def__g', '.ab-def__i']].forEach(function (p) {
    var box = document.querySelector(p[0]); if (!box) return;
    var rows = [].slice.call(document.querySelectorAll(p[1]));
    gsap.set(rows, { '--ln': 0 });
    var kids = rows.map(function (r) { return [].slice.call(r.children); });
    kids.forEach(function (k) { gsap.set(k, { y: 14, opacity: 0 }); });
    ScrollTrigger.batch(rows, { start: 'top 85%', once: true, onEnter: function (b) {
      gsap.to(b, { '--ln': 1, duration: .9, ease: 'expo.inOut', stagger: .08 });
      b.forEach(function (r, i) { gsap.to([].slice.call(r.children), { y: 0, opacity: 1, duration: .8, ease: 'expo.out', stagger: .05, delay: .2 + i * .08, clearProps: 'transform,opacity' }); });
    } });
  });
})();
