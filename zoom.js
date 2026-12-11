/* CHOSING© — home: jornada de zoom (Geração + O que criamos). Ver zoom.css. Precisa de GSAP + ScrollTrigger. */
(function () {
  'use strict';
  var sec = document.querySelector('.zj'); if (!sec) return;
  var G = !!(window.gsap && window.ScrollTrigger);
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!G || RM) { sec.classList.add('zj--static'); return; }

  var $ = function (s, r) { return (r || sec).querySelector(s); }, $$ = function (s, r) { return [].slice.call((r || sec).querySelectorAll(s)); };
  var stage = $('.zj__stage'), layers = $$('.zj__l'), N = layers.length, F = 3;
  var cv = $('.zj__stars'), cx = cv.getContext('2d'), shade = $('.zj__shade'), world = $('.zj__world');
  var count = $('.zj__count'), ticks = $('.zj__ticks'), fill = $('.zj__rail-fill'), marks = $$('.zj__rail i');
  var bBr = $('.zj__blk--br'), bSplit = $('.zj__blk--split'), bSvc = $('.zj__svc'), gaps = $$('.zj__gap');
  var vw = 0, vh = 0, total = 1, mob = false, small = .3, A = { br: .2, zEnd: .4, split: .45, hold: .48, fade: .56, svc: .6 }, last = -1;

  /* ---------- letras: palavras em máscara, letras sobem ---------- */
  $$('[data-zj-split]').forEach(function (el) {
    var txt = el.textContent; el.setAttribute('aria-label', txt);
    el.innerHTML = txt.split(/(\s+)/).map(function (w) {
      if (/^\s+$/.test(w)) return ' ';
      return '<span class="zj__wd zj__mask" aria-hidden="true">' + w.split('').map(function (c) { return '<span class="zj__ch">' + c + '</span>'; }).join('') + '</span>';
    }).join('');
  });

  /* ---------- campo de pontos (quadrados, sem arredondar) ---------- */
  var S = [], seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
  for (var k = 0; k < 520; k++) S.push({ x: rnd() * 2 - 1, y: rnd() * 2 - 1, z: rnd(), b: .35 + rnd() * .65 });
  function stars(zo, a) {
    var d = Math.min(devicePixelRatio || 1, 2), w = cv.width, h = cv.height; cx.clearRect(0, 0, w, h); if (a <= 0) return;
    var cxp = w / 2, cyp = h / 2, R = Math.max(w, h) * .42;
    for (var i = 0; i < S.length; i++) {
      var s = S[i], z = s.z - zo; z = z - Math.floor(z); z = .04 + z * .96;
      var x = cxp + s.x / z * R * .35, y = cyp + s.y / z * R * .35; if (x < -4 || y < -4 || x > w + 4 || y > h + 4) continue;
      var near = 1 - z, sz = Math.max(1, Math.round((.6 + near * 2.4) * d));
      cx.globalAlpha = a * s.b * Math.min(1, near * 1.6 + .15); cx.fillStyle = '#F5F5F3'; cx.fillRect(Math.round(x), Math.round(y), sz, sz);
    }
    cx.globalAlpha = 1;
  }

  /* ---------- medidas: âncoras em progresso (0 a 1) a partir dos blocos ---------- */
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function at(el, f) { return clamp((el.offsetTop + el.offsetHeight * f - vh / 2) / total, 0, 1); }
  function measure() {
    vw = stage.clientWidth; vh = stage.clientHeight; total = Math.max(1, sec.offsetHeight - vh); mob = vw < 768;
    small = mob ? .3 : .32;
    A.br = at(bBr, .75); A.split = at(bSplit, .5);
    A.zEnd = clamp(A.split - vh * .95 / total, .05, A.split - .01);
    A.hold = A.split + vh * .35 / total; A.fade = A.hold + vh * 1.1 / total; A.svc = at(bSvc, .5);
    gaps.forEach(function (g) { if (mob) { g.style.height = Math.round(small * vh + 28) + 'px'; g.style.width = ''; } else { g.style.width = Math.round(small * vw + 48) + 'px'; g.style.height = ''; } });
    var mp = [0, A.br, A.split, A.svc]; marks.forEach(function (m, i) { m.style.top = (mp[i] * 100) + '%'; m.__p = mp[i]; });
    var d = Math.min(devicePixelRatio || 1, 2); cv.width = Math.round(vw * d); cv.height = Math.round(vh * d);
    last = -1;
  }

  function ease(x) { return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function pad(n) { n = Math.min(9999, Math.max(1, Math.round(n))); return ('000' + n).slice(-4); }

  /* ---------- quadro a quadro ---------- */
  function update(p) {
    if (Math.abs(p - last) < 1e-5) return; last = p;
    var t, k = 1, wa = 1;
    if (p <= A.zEnd) t = (p / A.zEnd) * (N - 1);
    else {
      t = N - 1;
      if (p <= A.split) k = 1 + (small - 1) * ease((p - A.zEnd) / (A.split - A.zEnd));
      else if (p <= A.hold) k = small;
      else { var q = clamp((p - A.hold) / (A.fade - A.hold), 0, 1); k = small * (1 - .94 * ease(q)); wa = 1 - ease(q); }
    }
    for (var i = 0; i < N; i++) {
      var sc = Math.pow(F, i - t) * k, L = layers[i];
      if (sc > F * 1.02 || sc < .004) { if (!L.__h) { L.style.visibility = 'hidden'; L.__h = 1; } continue; }
      if (L.__h) { L.style.visibility = ''; L.__h = 0; }
      L.style.transform = 'scale(' + sc.toFixed(5) + ')'; L.style.setProperty('--inv', (1 / sc).toFixed(4));
    }
    world.style.opacity = wa.toFixed(3);
    /* sombra para leitura sobre as fotos; some quando a foto vira um quadro pequeno */
    shade.style.opacity = (p <= A.zEnd ? .42 : .42 * (1 - clamp((p - A.zEnd) / (A.split - A.zEnd), 0, 1))).toFixed(3);
    /* pontos: aparecem quando o quadro se dissolve, avançam com o scroll e somem no fim */
    var sa = clamp((p - A.hold) / Math.max(.001, A.fade - A.hold), 0, 1) * (1 - clamp((p - .94) / .06, 0, 1));
    cv.style.opacity = sa ? 1 : 0; stars(Math.max(0, p - A.hold) * 2.2, sa);
    /* HUD */
    var esc = Math.pow(F, t) / k * (p > A.fade ? Math.pow(9, (p - A.fade) / (1 - A.fade)) : 1);
    count.textContent = '1:' + pad(esc);
    ticks.style.transform = 'translate3d(' + (-(p * total * .25 % 256)).toFixed(1) + 'px,0,0)';
    fill.style.transform = 'scaleY(' + p.toFixed(4) + ')';
    for (var m = 0; m < marks.length; m++) marks[m].classList.toggle('is-on', p >= marks[m].__p - .002);
  }

  measure();
  var st = ScrollTrigger.create({
    trigger: sec, start: 'top top', end: 'bottom bottom', scrub: .6,
    onRefreshInit: function () { }, onRefresh: function (self) { measure(); update(self.progress); },
    onUpdate: function (self) { update(self.progress); }
  });
  update(0);
  /* fotos carregadas mudam alturas? não (tamanhos fixos), mas o resize muda as âncoras */
  window.addEventListener('load', function () { ScrollTrigger.refresh(); });

  /* ---------- entradas do texto ---------- */
  $$('[data-zj-split]').forEach(function (el) {
    var ch = $$('.zj__ch', el);
    gsap.set(ch, { yPercent: 110, opacity: 0 });
    ScrollTrigger.create({
      trigger: el, start: 'top 82%', end: 'bottom 12%',
      onEnter: function () { gsap.to(ch, { yPercent: 0, opacity: 1, duration: .9, ease: 'expo.out', stagger: .016, overwrite: true }); },
      onLeaveBack: function () { gsap.to(ch, { yPercent: 110, opacity: 0, duration: .35, ease: 'power2.in', stagger: .004, overwrite: true }); }
    });
  });
  var rise = $$('[data-zj-fade], .zj__btn, .zj__n, .zj__sd, .zj__sf');
  rise.forEach(function (el) {
    gsap.set(el, { y: 24, opacity: 0 });
    ScrollTrigger.create({
      trigger: el, start: 'top 86%',
      onEnter: function () { gsap.to(el, { y: 0, opacity: 1, duration: .9, ease: 'expo.out', delay: el.classList.contains('zj__btn') ? .35 : .08, overwrite: true }); },
      onLeaveBack: function () { gsap.to(el, { y: 24, opacity: 0, duration: .3, ease: 'power2.in', overwrite: true }); }
    });
  });
})();
