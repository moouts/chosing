/* CHOSING© DEPT. — home motion (GSAP 3.12.5 + ScrollTrigger). Animates transform / opacity / clip-path only. */
(function () {
  'use strict';
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var FINE = matchMedia('(hover: hover) and (pointer: fine)').matches;
  var G = !!(window.gsap && window.ScrollTrigger);
  if (G) gsap.registerPlugin(ScrollTrigger);
  var A = G && !RM, START = 'top 82%', XO = 'expo.out';
  var dpr = function () { return Math.min(window.devicePixelRatio || 1, 2); };
  var B8 = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21].map(function (v) { return (v + .5) / 64; });
  function bay(x, y) { return B8[(y & 7) * 8 + (x & 7)]; }
  function $$(s, r) { return [].slice.call((r || document).querySelectorAll(s)); }
  function $(s, r) { return (r || document).querySelector(s); }
  function lum(p, o) { return (p[o] * .3 + p[o + 1] * .59 + p[o + 2] * .11) / 255 * (p[o + 3] / 255); }
  var html = document.documentElement;
  function afterIntro(fn) {
    if (!html.classList.contains('intro-lock')) return fn();
    var mo = new MutationObserver(function () { if (!html.classList.contains('intro-lock')) { mo.disconnect(); fn(); } });
    mo.observe(html, { attributes: true, attributeFilter: ['class'] });
  }
  function once(el, fn, start) { if (G && el) ScrollTrigger.create({ trigger: el, start: start || START, once: true, onEnter: fn }); else fn(); }
  /* tween helper: will-change only while running, inline props cleared at the end */
  function rise(els, y, o) {
    els = [].concat(els).filter(Boolean); if (!els.length) return null; o = o || {};
    return gsap.fromTo(els, { y: y, opacity: 0 }, {
      y: 0, opacity: 1, duration: o.d || .8, ease: XO, stagger: o.s || 0, delay: o.delay || 0, paused: !!o.paused, immediateRender: true,
      onStart: function () { gsap.set(els, { willChange: 'transform,opacity' }); },
      onComplete: function () { gsap.set(els, { clearProps: 'transform,opacity,willChange' }); }
    });
  }

  /* ---------- media "enters in resolution": 16 → 8 → 4 → 2px on a GSAP timeline, then the canvas is removed ---------- */
  function resInit(box) {
    var srcAttr = box.getAttribute('data-res-src'), media = srcAttr ? new Image() : box.querySelector('video,img'); if (!media) return;
    if (srcAttr) media.src = srcAttr;
    var posY = parseFloat(box.getAttribute('data-res-y') || '.5'), zoom = parseFloat(box.getAttribute('data-res-zoom') || '1'), zoy = parseFloat(box.getAttribute('data-res-zoy') || posY);
    var cv = document.createElement('canvas'); cv.className = 'res-cv'; cv.setAttribute('aria-hidden', 'true'); box.appendChild(cv);
    var ctx = cv.getContext('2d'), off = document.createElement('canvas'), oc = off.getContext('2d', { willReadFrequently: true }), poster = null;
    if (media.tagName === 'VIDEO' && media.poster) { poster = new Image(); poster.src = media.poster; }
    function source() {
      if (media.tagName === 'VIDEO') {
        if (media.readyState >= 2 && media.videoWidth) return [media, media.videoWidth, media.videoHeight];
        if (poster && poster.naturalWidth) return [poster, poster.naturalWidth, poster.naturalHeight];
        return null;
      }
      return media.naturalWidth ? [media, media.naturalWidth, media.naturalHeight] : null;
    }
    function draw(cell) {
      var r = box.getBoundingClientRect(), d = dpr(); cv.width = Math.round(r.width * d); cv.height = Math.round(r.height * d);
      ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
      var s = source(); if (!s) return;
      var cols = Math.max(1, Math.ceil(r.width / cell)), rows = Math.max(1, Math.ceil(r.height / cell)), ar = cols / rows, sr = s[1] / s[2], sw, sh, sx, sy;
      if (sr > ar) { sh = s[2]; sw = sh * ar; sx = (s[1] - sw) / 2; sy = 0; } else { sw = s[1]; sh = sw / ar; sx = 0; sy = (s[2] - sh) * posY; }
      if (zoom > 1) { var nw = sw / zoom, nh = sh / zoom; sx += (sw - nw) * .5; sy += (sh - nh) * zoy; sw = nw; sh = nh; }
      off.width = cols; off.height = rows;
      var px; try { oc.drawImage(s[0], sx, sy, sw, sh, 0, 0, cols, rows); px = oc.getImageData(0, 0, cols, rows).data; } catch (e) { return; }
      var cs = cell * d; ctx.fillStyle = '#fff';
      for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) if (lum(px, (y * cols + x) * 4) > bay(x, y)) ctx.fillRect(Math.floor(x * cs), Math.floor(y * cs), Math.ceil(cs), Math.ceil(cs));
    }
    box.__res = { cv: cv, draw: draw, source: source };
  }
  function resPlay(box) {
    var r = box && box.__res; if (!r || r.on) return; r.on = true;
    var waited = 0;
    function go() {
      var tl = gsap.timeline({ onComplete: function () { r.cv.remove(); box.__res = null; } });
      [16, 8, 4, 2].forEach(function (c, i) { tl.call(r.draw, [c], i * .175); });
      tl.to(r.cv, { opacity: 0, duration: .3, ease: 'power3.inOut' }, 4 * .175);
    }
    (function poll() { if (r.source() || waited >= 1.5) go(); else { waited += .1; gsap.delayedCall(.1, poll); } })();
  }
  if (A) $$('[data-res]').forEach(resInit);
  window.ChosingFX = { resPlay: resPlay, once: once, rise: rise, afterIntro: afterIntro };

  /* ---------- videos only play while visible ---------- */
  var vio = new IntersectionObserver(function (es) {
    es.forEach(function (e) { var v = e.target; if (e.isIntersecting) { v.preload = 'auto'; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else v.pause(); });
  }, { threshold: 0.01 });
  var wio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.preload = 'auto'; wio.unobserve(e.target); } }); }, { rootMargin: '900px 0px' });
  $$('video[data-auto]').forEach(function (v) { v.muted = true; v.loop = true; v.playsInline = true; vio.observe(v); wio.observe(v); });

  /* ---------- text: split into words / mask lines, two-tone scrub ---------- */
  function tokens(el) {
    var out = [];
    (function walk(n, cls) {
      [].slice.call(n.childNodes).forEach(function (c) {
        if (c.nodeType === 3) {
          c.textContent.split(/(\s+)/).forEach(function (part) {
            if (!part) return;
            if (/^\s+$/.test(part)) { out.push({ sp: 1 }); return; }
            var s = document.createElement('span'); s.className = 'w' + (cls ? ' ' + cls : ''); s.textContent = part; out.push({ w: s });
          });
        } else if (c.nodeType === 1) {
          if (c.tagName === 'BR') { out.push({ br: 1, c: c.className }); return; }
          if (c.matches('.inv,.atom')) { var s = document.createElement('span'); s.className = 'w w--atom' + (cls ? ' ' + cls : ''); s.appendChild(c); out.push({ w: s }); return; }
          var k = c.classList.contains('t-hi') ? 'w--hi' : c.classList.contains('t-lo') ? 'w--lo' : cls, blk = c.classList.contains('dl') || c.classList.contains('br');
          if (blk) out.push({ br: 1 });
          walk(c, k);
          if (blk) out.push({ br: 1 });
        }
      });
    })(el, '');
    return out;
  }
  function build(el, tk) {
    el.textContent = ''; var words = [], last = 'br', pend = '';
    tk.forEach(function (t) {
      if (t.sp) { if (last === 'w') { el.appendChild(document.createTextNode(' ')); last = 'sp'; } }
      else if (t.br) { if (last !== 'br') { var b = document.createElement('br'); if (t.c) b.className = t.c; el.appendChild(b); last = t.c ? 'sp' : 'br'; if (t.c) pend = t.c; } }
      else { if (pend) { t.w.dataset.brb = pend; pend = ''; } el.appendChild(t.w); words.push(t.w); last = 'w'; }
    });
    return words;
  }
  function overlay(w) {
    var txt = w.textContent; w.textContent = '';
    var b = document.createElement('span'); b.className = 'w__b'; b.textContent = txt;
    var o = document.createElement('span'); o.className = 'w__o'; o.setAttribute('aria-hidden', 'true'); o.textContent = txt;
    w.appendChild(b); w.appendChild(o); w.classList.add('w--o');
  }
  function toLines(el, words) {
    var lines = [], cur = null, top = null;
    words.forEach(function (w) { var t = w.offsetTop; if (top === null || Math.abs(t - top) > 4) { cur = []; lines.push(cur); top = t; } cur.push(w); });
    el.textContent = '';
    return lines.map(function (ws, li) {
      var ln = document.createElement('span'), i = document.createElement('span'); ln.className = 'ln'; i.className = 'ln__i';
      ws.forEach(function (w, k) { if (k) i.appendChild(document.createTextNode(' ')); i.appendChild(w); });
      ln.appendChild(i); if (li) { el.appendChild(document.createTextNode(' ')); if (ws[0].dataset.brb) { var b = document.createElement('br'); b.className = ws[0].dataset.brb; el.appendChild(b); } } el.appendChild(ln); return i;
    });
  }
  var splits = [];
  function Split(el) {
    this.el = el; this.mode = el.hasAttribute('data-words') ? 'words' : 'lines'; this.played = false; this.dead = false;
    this.src = [].slice.call(el.childNodes).map(function (n) { return n.cloneNode(true); });
    el.setAttribute('data-split', ''); this.build(); splits.push(this);
  }
  Split.prototype.build = function () {
    var el = this.el, all = el.hasAttribute('data-scrub-all'), noScrub = el.hasAttribute('data-noscrub');
    var words = build(el, tokens(el));
    if (!noScrub) words.forEach(function (w) { if (w.classList.contains('w--atom')) return; if (all || w.classList.contains('w--hi')) overlay(w); });
    if (this.played) { this.targets = []; el.classList.add('is-done'); }
    else if (this.mode === 'lines') { this.targets = toLines(el, words); gsap.set(this.targets, { yPercent: 105 }); }
    else {
      this.targets = words.map(function (w) { var m = document.createElement('span'); m.className = 'wm'; w.parentNode.insertBefore(m, w); m.appendChild(w); return w; });
      gsap.set(this.targets, { yPercent: 110 });
    }
    el.classList.add('is-split');
    this.scrub();
  };
  Split.prototype.scrub = function () {
    var os = $$('.w__o', this.el), n = os.length; if (!n) return;
    this.st = gsap.to(os, { opacity: 1, ease: 'none', duration: 1 / n, stagger: 1 / n, scrollTrigger: { trigger: this.el, start: 'top 78%', end: 'bottom 38%', scrub: true } });
  };
  Split.prototype.kill = function () {
    if (this.st) { if (this.st.scrollTrigger) this.st.scrollTrigger.kill(); this.st.kill(); this.st = null; }
    if (this.tw) { this.tw.kill(); this.tw = null; }
  };
  Split.prototype.play = function () {
    if (this.played || this.dead) return; this.played = true;
    var self = this, el = this.el, t = this.targets, words = this.mode === 'words';
    this.tw = gsap.to(t, {
      yPercent: 0, duration: 1, ease: XO, stagger: words ? .05 : .07,
      onStart: function () { gsap.set(t, { willChange: 'transform' }); },
      onComplete: function () {
        gsap.set(t, { clearProps: 'transform,willChange' }); el.classList.add('is-done'); self.tw = null;
        if (words) t.forEach(function (w) { var m = w.parentNode; if (m && m.classList.contains('wm')) m.parentNode.replaceChild(w, m); });
      }
    });
  };
  Split.prototype.resplit = function () {
    if (this.dead) return;
    var el = this.el, src = this.src, wasRunning = !!this.tw;
    this.kill(); if (wasRunning) this.played = true;
    el.classList.remove('is-done'); el.textContent = ''; src.forEach(function (n) { el.appendChild(n.cloneNode(true)); });
    this.build();
  };
  /* clicking / focusing a split heading hands back the original markup (text selection, editing) */
  function restore(el) {
    var s = splits.filter(function (x) { return x.el === el; })[0]; if (!s || s.dead) return;
    s.kill(); s.dead = true; el.textContent = ''; s.src.forEach(function (n) { el.appendChild(n.cloneNode(true)); });
    el.classList.add('is-done', 'is-split'); el.removeAttribute('data-split');
  }
  document.addEventListener('pointerdown', function (e) { var el = e.target.closest && e.target.closest('[data-split]'); if (el) restore(el); }, true);
  document.addEventListener('focusin', function (e) { var el = e.target.closest && e.target.closest('[data-split]'); if (el) restore(el); }, true);

  /* ---------- choreography: title → text (+.12) → media (+.2) → buttons (+.3) ---------- */
  function choreo(o) {
    var tl = gsap.timeline({ paused: true });
    if (o.title) tl.call(function () { o.title.play(); }, null, 0);
    var tx = rise(o.texts || [], 14, { paused: true }); if (tx) tl.add(function () { tx.play(); }, .12);
    if (o.media && o.media.length) tl.call(function () { o.media.forEach(resPlay); }, null, .2);
    var bt = rise(o.buttons || [], 12, { s: .06, paused: true }); if (bt) tl.add(function () { bt.play(); }, o.btnAt || .3);
    if (o.extra) o.extra(tl);
    if (o.when) o.when(function () { tl.play(); }); else once(o.trigger, function () { tl.play(); });
    return tl;
  }
  function S(sel) { var el = $(sel); return el ? (el.__split || (el.__split = new Split(el))) : null; }

  function setup() {
    /* hero: h1 lines start with the loader's pixel exit, photo settles 1.06 → 1 */
    var heroImg = $('.b-hero__img img');
    choreo({
      title: S('.b-hero__t'), texts: $$('.b-hero__side .t-body'), buttons: $$('.b-hero__ctas > a'), when: afterIntro,
      extra: function (tl) { if (heroImg && heroImg.animate) tl.call(function () { heroImg.animate([{ scale: '1.06' }, { scale: '1' }], { duration: 1600, easing: 'cubic-bezier(.16,1,.3,1)' }); }, null, 0); }
    });
    /* na mídia */
    var eco = $('.b-eco__l'); choreo({ texts: eco ? [eco] : [], trigger: eco });
    var logos = $$('.b-logos__track img');
    if (logos.length) {
      gsap.set(logos, { y: 10, opacity: 0 });
      ScrollTrigger.batch(logos, { start: START, once: true, onEnter: function (b) { rise(b, 10, { s: .04 }); } });
    }
    /* projetos */
    var ph = $('.b-proj__head');
    if (ph) choreo({ title: S('.b-proj__head [data-lines]'), buttons: $$('.tlink', ph), trigger: ph });
    var cards = $$('.b-work__i');
    if (cards.length) {
      var metas = cards.map(function (c) { return $('.b-work__meta', c); }).filter(Boolean); gsap.set(metas, { y: 14, opacity: 0 });
      ScrollTrigger.batch(cards, {
        start: START, once: true, onEnter: function (b) {
          b.forEach(function (c, i) {
            gsap.delayedCall(i * .1, resPlay, [$('[data-res]', c)]);
            rise($('.b-work__meta', c), 14, { delay: i * .1 + .2 });
          });
        }
      });
    }
    /* para quem: audience cards enter through the same pixel resolution as the project media */
    var pqc = $$('.pq__card[data-res]');
    if (pqc.length) once($('.pq__grid'), function () { pqc.forEach(function (c, i) { gsap.delayedCall(i * .12, resPlay, [c]); }); });
    /* geração: words by mask, button, background scale on a smooth scrub */
    var gen = $('.b-gen');
    if (gen) {
      choreo({ title: S('.b-gen__t'), buttons: $$('.b-gen__btn'), btnAt: .45, trigger: $('.b-gen__foot') });
      var bg = $('.b-gen__bg'); if (bg) gsap.fromTo(bg, { scale: 1.06 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: gen, start: 'top bottom', end: 'top top', scrub: .8 } });
    }
    /* o que criamos: each row draws in from the left, its content rises */
    var svc = $('.b-svc'); if (svc) { var fig = $('.b-acc__fig[data-res]'); choreo({ title: S('.b-acc__l [data-lines]'), trigger: $('.b-acc__l h2') }); if (fig) once(fig, function () { resPlay(fig); }); }
    var rows = $$('.b-acc__i');
    if (rows.length) {
      gsap.set(rows, { '--rv': 0 });
      var heads = rows.map(function (r) { return $('.b-acc__b', r); }); gsap.set(heads, { y: 14, opacity: 0 });
      ScrollTrigger.batch(rows, {
        start: START, once: true, onEnter: function (b) {
          gsap.to(b, { '--rv': 1, duration: .8, ease: 'expo.inOut', stagger: .06, onComplete: function () { gsap.set(b, { clearProps: '--rv' }); } });
          rise(b.map(function (r) { return $('.b-acc__b', r); }), 14, { s: .06, delay: .2 });
        }
      });
    }
    /* contato */
    var cta = $('.b-cta');
    if (cta) choreo({ title: S('.b-cta__t'), texts: $$('.b-cta__main > .t-body'), media: $$('.b-cta__m[data-res]'), buttons: $$('.b-cta__act > a'), trigger: $('.b-cta__main') });
    /* footer columns */
    var ft = $('footer.ft'); if (ft) { var cols = $$('.ft__side, .ft__col', ft); var tw = rise(cols, 12, { s: .05, paused: true }); if (tw) once($('.ft__main', ft), function () { tw.play(); }); }
    /* any remaining [data-lines] / [data-words] / [data-fade] */
    /* inside the page's first section ([data-hdr-hero]) they wait for the loader instead of the scroll */
    function when(el, fn) { if (el.closest('[data-hdr-hero]')) afterIntro(fn); else once(el, fn); }
    $$('[data-lines]:not([data-split]),[data-words]:not([data-split])').forEach(function (el) { var s = el.__split = new Split(el); when(el, function () { s.play(); }); });
    $$('[data-fade]').forEach(function (el) { var tw = rise(el, 14, { paused: true, delay: +(el.dataset.fade || 0) }); when(el, function () { tw.play(); }); });
    $$('[data-res][data-res-auto]').forEach(function (el) { when(el, function () { resPlay(el); }); });
  }

  function reveal() { $$('[data-lines],[data-words],[data-decl],.pq__t').forEach(function (el) { el.classList.add('is-split'); }); }
  if (!G) reveal();
  else if (RM) {
    reveal();
    $$('[data-lines],[data-words],[data-fade],.b-hero__side,.b-eco__l,.b-cta__main > .t-body,.b-cta__act').forEach(function (el) { gsap.set(el, { opacity: 0 }); once(el, function () { gsap.to(el, { opacity: 1, duration: .2, clearProps: 'opacity' }); }, 'top 90%'); });
  } else {
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () { setup(); ScrollTrigger.refresh(); });
  }

  /* ---------- project cards: cursor label ---------- */
  var cur = document.getElementById('case-cursor');
  (function () {
    if (!cur || !FINE) return;
    var active = false, rx = -999, ry = -999, cx = 0, cy = 0, raf = 0, sec = document.getElementById('projetos');
    /* bubble is clipped to the projects section so it never spills over neighbouring sections */
    function clip() {
      if (!sec) return; var s = sec.getBoundingClientRect(), w = cur.offsetWidth, h = cur.offsetHeight, l = cx - w / 2, t = cy - h / 2;
      cur.style.clipPath = 'inset(' + Math.max(0, s.top - t) + 'px ' + Math.max(0, l + w - s.right) + 'px ' + Math.max(0, t + h - s.bottom) + 'px ' + Math.max(0, s.left - l) + 'px)';
    }
    function tick() { cx += (rx - cx) * .2; cy += (ry - cy) * .2; cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; clip(); raf = (active || Math.abs(rx - cx) > .5 || Math.abs(ry - cy) > .5) ? requestAnimationFrame(tick) : 0; }
    function set(on) {
      if (on === active) return; active = on;
      if (on) { cur.textContent = 'Ver case'; cx = rx; cy = ry; cur.classList.remove('svc'); cur.classList.add('active'); if (!raf) raf = requestAnimationFrame(tick); }
      else cur.classList.remove('active', 'svc');
    }
    /* state comes from what is actually under the pointer (mouseleave doesn't fire when the page scrolls under a still mouse) */
    function sync() { var el = rx > -999 && document.elementFromPoint(rx, ry); set(!!(el && el.closest('.b-card'))); }
    document.addEventListener('mousemove', function (e) { rx = e.clientX; ry = e.clientY; sync(); if (active && !raf) raf = requestAnimationFrame(tick); }, { passive: true });
    window.addEventListener('scroll', sync, { passive: true });
    document.documentElement.addEventListener('mouseleave', function () { rx = ry = -999; set(false); });
    window.addEventListener('blur', function () { set(false); });
  })();

  /* ---------- width changes: undo + redo the line split (height-only changes, e.g. mobile toolbars, are ignored) ---------- */
  var lastW = innerWidth, rt;
  window.addEventListener('resize', function () {
    clearTimeout(rt); rt = setTimeout(function () {
      if (Math.abs(innerWidth - lastW) < 2) return; lastW = innerWidth;
      if (A) { splits.forEach(function (s) { s.resplit(); }); document.dispatchEvent(new CustomEvent('chosing:resplit')); }
      if (G) ScrollTrigger.refresh();
    }, 200);
  });
  window.addEventListener('load', function () { if (G) ScrollTrigger.refresh(); });
  /* refresh only after the loader has fully gone (a refresh mid-exit re-measures every trigger and the hero entry jumps) */
  afterIntro(function () { if (G) setTimeout(function () { ScrollTrigger.refresh(); }, 900); });
})();

(function () {
  var aux = document.querySelector('.nav-aux'), cta = aux && aux.querySelector('.nav__cta'); if (!cta) return;
  var raf = 0;
  function check() {
    raf = 0; var r = cta.getBoundingClientRect(), y = Math.max(2, r.top + r.height / 2), x = Math.max(2, r.left - 8), light = null;
    var hits = document.elementsFromPoint ? document.elementsFromPoint(x, y) : [];
    for (var i = 0; i < hits.length && light === null; i++) {
      var el = hits[i]; if (el.closest('.nav,.nav-aux,.mo,.hdr-bg,#intro-loader')) continue;
      for (; el && el !== document.documentElement; el = el.parentElement) {
        if (el.classList.contains('s-light')) { light = true; break; }
        if (el.classList.contains('s-dark')) { light = false; break; }
        var m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
        if (m && (m.length < 4 || +m[3] > .5)) { light = (m[0] * .299 + m[1] * .587 + m[2] * .114) > 140; break; }
      }
    }
    if (light === null) { var bb = getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g); light = !!bb && (bb[0] * .299 + bb[1] * .587 + bb[2] * .114) > 140; }
    var lb = document.getElementById('nav-lang-btn'), open = !!lb && lb.getAttribute('aria-expanded') === 'true';
    aux.classList.toggle('is-open', open);
    if (light !== cand) { cand = light; hits2 = 1; } else hits2++;
    if (cur === null) hits2 = 2;
    if (hovering || hits2 < 2 || light === cur) return;
    cur = light; aux.classList.toggle('on-light', light); document.documentElement.classList.toggle('hdr-on-light', light);
  }
  var cur = null, cand = null, hits2 = 0, hovering = false;
  aux.addEventListener('pointerenter', function () { hovering = true; });
  aux.addEventListener('pointerleave', function () { hovering = false; q(); });
  function q() { if (!raf) raf = requestAnimationFrame(check); }
  window.addEventListener('scroll', q, { passive: true }); window.addEventListener('resize', q); window.addEventListener('load', q); setInterval(q, 400); check();
  var lbtn = document.getElementById('nav-lang-btn'); if (lbtn && window.MutationObserver) new MutationObserver(check).observe(lbtn, { attributes: true, attributeFilter: ['aria-expanded'] });
})();

(function () {
  var wrap = document.getElementById('nav-mb'), ov = document.getElementById('nav-overlay'); if (!wrap || !ov) return;
  var btn = wrap.querySelector('.nav__mb-btn'), nav = document.getElementById('nav'), root = document.documentElement;
  function setOpen(o) {
    btn.setAttribute('aria-expanded', o ? 'true' : 'false'); btn.setAttribute('aria-label', o ? 'Fechar menu' : 'Abrir menu');
    ov.classList.toggle('open', o); ov.setAttribute('aria-hidden', o ? 'false' : 'true'); root.classList.toggle('mo-lock', o);
  }
  btn.addEventListener('click', function (e) { e.stopPropagation(); setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  ov.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  if (nav && window.MutationObserver) new MutationObserver(function () { if (!nav.classList.contains('scrolled') && !root.classList.contains('mo-lock')) setOpen(false); }).observe(nav, { attributes: true, attributeFilter: ['class'] });
})();

(function () {
  var box = document.getElementById('mo-lang'), main = document.getElementById('nav-lang'); if (!box || !main) return;
  var lb = document.getElementById('nav-lang-btn'), nav = document.getElementById('nav');
  var opts = [].slice.call(box.querySelectorAll('button[data-lang]'));
  function sync() { var s = main.querySelector('.nav__lang-menu button[aria-selected="true"]'), l = s && s.getAttribute('data-lang'); opts.forEach(function (o) { o.setAttribute('aria-selected', o.getAttribute('data-lang') === l ? 'true' : 'false'); }); }
  opts.forEach(function (o) { o.addEventListener('click', function (e) { e.stopPropagation(); var t = main.querySelector('.nav__lang-menu button[data-lang="' + o.getAttribute('data-lang') + '"]'); if (t) t.click(); if (lb) lb.setAttribute('aria-expanded', 'false'); var m = main.querySelector('.nav__lang-menu'); if (m) m.classList.remove('open'); sync(); }); });
  if (window.MutationObserver) {
    new MutationObserver(sync).observe(main, { subtree: true, attributes: true, attributeFilter: ['aria-selected'] });
    if (nav && lb) new MutationObserver(function () { if (nav.classList.contains('scrolled') && lb.getAttribute('aria-expanded') === 'true') { lb.setAttribute('aria-expanded', 'false'); var m = main.querySelector('.nav__lang-menu'); if (m) m.classList.remove('open'); } }).observe(nav, { attributes: true, attributeFilter: ['class'] });
  }
  sync();
})();
