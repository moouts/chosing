/* Header + language + lead modal behaviour (shared by the home, Sobre and Projetos). */
// ---------- Header: CTA swap at 80px (back under 40px — hysteresis, no blink at the edge) + solid band after the hero
const nav = document.getElementById('nav');
(function () {
  if (!nav) return;
  var root = document.documentElement, aux = document.querySelector('.nav-aux');
  if (!document.querySelector('.hdr-bg')) { var bg = document.createElement('div'); bg.className = 'hdr-bg'; bg.setAttribute('aria-hidden', 'true'); nav.parentNode.insertBefore(bg, nav); }
  var hero = document.querySelector('[data-hdr-hero]') || document.querySelector('.b-hero') || document.querySelector('main section, body > section');
  var raf = 0, on = false, solid = false, end = 80;
  function measure() {
    end = hero ? hero.getBoundingClientRect().bottom + scrollY - nav.offsetHeight : 80;
    /* links end 28px before "Contato" (it sits right-aligned inside the reserved CTA slot), so measure to Contato's left edge */
    if (aux) {
      var ct = aux.querySelector('.nav__slot-l'), pr = parseFloat(getComputedStyle(nav).paddingRight) || 0, vw = document.documentElement.clientWidth;
      var w = ct && ct.offsetParent ? vw - ct.getBoundingClientRect().left - pr : aux.getBoundingClientRect().width - (parseFloat(getComputedStyle(aux).paddingRight) || 0);
      if (!nav.classList.contains('scrolled') || !root.style.getPropertyValue('--aux-w')) root.style.setProperty('--aux-w', Math.ceil(w) + 'px');
    }
  }
  function update() {
    raf = 0; var y = scrollY;
    if (!on && y > 80) { on = true; nav.classList.add('scrolled'); } else if (on && y < 40) { on = false; nav.classList.remove('scrolled'); setTimeout(measure, 320); }
    var s = y >= Math.max(80, end); if (s !== solid) { solid = s; root.classList.toggle('hdr-solid', s); }
  }
  /* logo contrast: sampled under the logo itself (the shared header colour is sampled under the CTA on the right,
     so over split sections — dark hero text / light photo, CTA image… — the logo could end up on the wrong side) */
  var logo = nav.querySelector('.nav__logo'), lraf = 0, lcur = null;
  function lum(el) {
    for (; el && el !== document.documentElement; el = el.parentElement) {
      if (el.classList.contains('s-light')) return true;
      if (el.classList.contains('s-dark')) return false;
      var m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g);
      if (m && (m.length < 4 || +m[3] > .5)) return (m[0] * .299 + m[1] * .587 + m[2] * .114) > 140;
    }
    return null;
  }
  function logoCheck() {
    lraf = 0; if (!logo || !document.elementsFromPoint) return;
    var r = logo.getBoundingClientRect(), x = r.left + Math.min(r.width, 44) / 2, y = r.top + r.height / 2, light = null;
    var hits = document.elementsFromPoint(Math.max(1, x), Math.max(1, y));
    for (var i = 0; i < hits.length && light === null; i++) { if (hits[i].closest('.nav,.nav-aux,.hdr-bg,#intro-loader,.bw-layer,.mo,.lead-modal')) continue; light = lum(hits[i]); }
    if (root.classList.contains('mo-lock')) light = false;
    if (light === null) light = root.classList.contains('hdr-on-light');
    if (light !== lcur) { lcur = light; root.classList.toggle('logo-on-light', light); }
  }
  function lq() { if (!lraf) lraf = requestAnimationFrame(logoCheck); }
  addEventListener('scroll', lq, { passive: true }); addEventListener('resize', lq); addEventListener('load', lq);
  new MutationObserver(function () { lq(); setTimeout(lq, 420); }).observe(root, { attributes: true, attributeFilter: ['class'] });
  var moEl = document.getElementById('nav-overlay'); if (moEl) moEl.addEventListener('transitionend', lq);
  logoCheck();
  function q() { update(); }
  /* logo → icon swap as a single reversible timeline (CSS delays on two elements could desync when the threshold was crossed mid-transition) */
  var word = nav.querySelector('.nav__logo-word'), ic = nav.querySelector('.nav__logo-ic'), ltl = null, mqL = matchMedia('(min-width: 768px)');
  var RML = matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (window.gsap && word && ic) {
    root.classList.add('logo-tl');
    ltl = gsap.timeline({ paused: true, defaults: { overwrite: 'auto' } })
      .fromTo(word, { clipPath: 'inset(-2px 0% -2px 0%)', x: 0 }, { clipPath: 'inset(-2px 100% -2px 0%)', x: -10, duration: .5, ease: 'power4.inOut' }, 0)
      .fromTo(ic, { clipPath: 'inset(0% 100% 0% 0%)', x: -6 }, { clipPath: 'inset(0% 0% 0% 0%)', x: 0, duration: .45, ease: 'power4.inOut' }, .22);
    var logoSync = function () {
      var want = mqL.matches && nav.classList.contains('scrolled') && !root.classList.contains('mo-lock');
      if (!mqL.matches) { ltl.pause(0); return; }
      if (RML) { ltl.pause(want ? ltl.duration() : 0); return; }
      if (want && (ltl.reversed() || ltl.progress() < 1)) ltl.timeScale(1).play();
      else if (!want && ltl.progress() > 0) ltl.timeScale(1.15).reverse();
    };
    new MutationObserver(logoSync).observe(nav, { attributes: true, attributeFilter: ['class'] });
    new MutationObserver(logoSync).observe(root, { attributes: true, attributeFilter: ['class'] });
    (mqL.addEventListener ? mqL.addEventListener('change', logoSync) : mqL.addListener(logoSync));
    logoSync();
  }
  measure(); update();
  addEventListener('scroll', q, { passive: true });
  addEventListener('resize', function () { measure(); q(); });
  addEventListener('load', function () { measure(); q(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
  if (window.ResizeObserver) { var ro = new ResizeObserver(function () { measure(); q(); }); ro.observe(document.body); if (aux) ro.observe(aux); }
})();

// ---------- B&W photo normalisation: one tone curve per photo (black 10/255, white 232/255) + one shared grain layer
(function () {
  var T = {
    'hero': '0.039 0.087 0.152 0.216 0.280 0.344 0.409 0.473 0.537 0.601 0.665 0.730 0.794 0.858 0.910 0.910 0.910',
    'pq-empresas': '0.039 0.075 0.160 0.231 0.301 0.365 0.425 0.482 0.537 0.589 0.640 0.690 0.738 0.785 0.831 0.876 0.910',
    'pq-governo-4': '0.039 0.039 0.150 0.236 0.309 0.375 0.436 0.494 0.549 0.602 0.652 0.701 0.749 0.796 0.841 0.885 0.910',
    'pq-governo-3': '0.039 0.141 0.238 0.323 0.403 0.478 0.549 0.618 0.685 0.750 0.814 0.876 0.910 0.910 0.910 0.910 0.910',
    'poster-cta': '0.039 0.052 0.100 0.152 0.207 0.264 0.322 0.381 0.441 0.502 0.564 0.626 0.689 0.753 0.817 0.882 0.910',
    'como-trabalhamos': '0.039 0.044 0.066 0.098 0.137 0.181 0.231 0.286 0.345 0.408 0.475 0.546 0.620 0.697 0.778 0.862 0.910',
    'generico': '0.039 0.910',
    'cta-meeting': '0.039 0.080 0.132 0.186 0.240 0.295 0.350 0.406 0.462 0.518 0.575 0.631 0.688 0.745 0.802 0.860 0.910'
  };
  /* new B&W photos: add a curve here that lands black at 10/255 and white at 232/255 */
  if (!document.getElementById('g-hero')) {
    var s = '<svg xmlns="http://www.w3.org/2000/svg" width="0" height="0" aria-hidden="true" focusable="false" style="position:absolute;width:0;height:0;overflow:hidden">';
    for (var k in T) {
      var fn = ' type="table" tableValues="' + T[k] + '"/>';
      s += '<filter id="g-' + k + '" color-interpolation-filters="sRGB">' + (k === 'como-trabalhamos' || k === 'poster-cta' || k === 'generico' ? '<feColorMatrix type="saturate" values="0"/>' : '') + '<feComponentTransfer><feFuncR' + fn + '<feFuncG' + fn + '<feFuncB' + fn + '</feComponentTransfer></filter>';
    }
    document.body.insertAdjacentHTML('afterbegin', s + '</svg>');
  }
  [].forEach.call(document.querySelectorAll('[data-tone]'), function (el) {
    if (el.querySelector(':scope > .grain')) return;
    var g = document.createElement('span'); g.className = 'grain'; g.setAttribute('aria-hidden', 'true'); el.appendChild(g);
  });
})();

// ---------- Lazy background videos: poster + src attached when within 600px of the viewport (muted, inline, loop)
(function () {
  var vs = document.querySelectorAll('video[data-src]'); if (!vs.length || !window.IntersectionObserver) return;
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return; var v = e.target; io.unobserve(v);
      var s = v.getAttribute('data-src'), p = v.getAttribute('data-poster'); if (!s) return;
      v.muted = true; v.loop = true; v.playsInline = true; if (p) v.poster = p; v.preload = 'auto'; v.src = s;
      var pr = v.play(); if (pr && pr.catch) pr.catch(function () {});
    });
  }, { rootMargin: '600px 0px' });
  [].forEach.call(vs, function (v) { io.observe(v); });
})();

// ---------- Smooth anchor scrolling (fluid eased scroll for the in-page menu)
(function () {
  const navEl = document.getElementById('nav');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let anim = null;

  // gentle ease-in-out so the page glides to rest instead of snapping
  function ease(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }

  function scrollToY(destY) {
    if (anim) cancelAnimationFrame(anim);
    const startY = window.scrollY || window.pageYOffset;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const target = Math.max(0, Math.min(destY, max));
    const dist = target - startY;
    if (Math.abs(dist) < 2) return;
    // scale duration with distance so short hops feel snappy and long ones cinematic
    const dur = Math.min(1200, Math.max(620, Math.abs(dist) * 0.5));
    const t0 = performance.now();
    function frame(now) {
      const p = Math.min(1, (now - t0) / dur);
      window.scrollTo(0, startY + dist * ease(p));
      if (p < 1) anim = requestAnimationFrame(frame);
      else anim = null;
    }
    anim = requestAnimationFrame(frame);
  }

  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    if (a.hasAttribute('data-open-lead') || a.classList.contains('skip')) return;          // leave modal triggers + skip link alone
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      const navH = navEl ? navEl.getBoundingClientRect().height : 0;
      const top = target.getBoundingClientRect().top + (window.scrollY || window.pageYOffset) - navH - 18;
      if (reduce) window.scrollTo(0, Math.max(0, top));
      else scrollToY(top);
      history.pushState(null, '', id);
    });
  });

  // a manual scroll gesture cancels the tween so the user stays in control
  ['wheel', 'touchstart'].forEach((ev) =>
    window.addEventListener(ev, () => { if (anim) { cancelAnimationFrame(anim); anim = null; } }, { passive: true }));
})();

// ---------- Fullscreen vs. windowed detection (drives hero type tweaks)
(function () {
  const root = document.documentElement;
  function sync() {
    const apiFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
    const s = window.screen || {};
    const sh = typeof s.height === 'number' ? s.height : 0;
    // Browser fullscreen: window very nearly fills the screen. Check outer size
    // (works for top windows) AND an inner-height ratio (works inside a preview frame).
    const outerFs = sh > 0 && window.outerHeight > 0
      && Math.abs(window.outerHeight - sh) <= 4
      && Math.abs(window.outerWidth - s.width) <= 4;
    const innerFs = sh > 0 && window.innerHeight >= sh * 0.9;
    const fs = apiFs || outerFs || innerFs;
    root.classList.toggle('is-fullscreen', fs);
    root.classList.toggle('is-windowed', !fs);
  }
  sync();
  window.addEventListener('resize', sync);
  window.addEventListener('focus', sync);
  document.addEventListener('fullscreenchange', sync);
  document.addEventListener('webkitfullscreenchange', sync);
})();

// ---------- Language switcher
(() => {
  const wrap = document.getElementById('nav-lang');
  if (!wrap) return;
  const btn = wrap.querySelector('.nav__lang-btn');
  const menu = wrap.querySelector('.nav__lang-menu');
  const current = wrap.querySelector('.nav__lang-current');
  const labels = { 'pt-BR': 'PT-BR', 'en-US': 'EN-US', 'es-ES': 'ES-ES', 'it-IT': 'IT-IT', 'fr-FR': 'FR-FR' };

  function setOpen(open) {
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menu.classList.toggle('open', open);
  }
  function setFlag(opt) {
    const f = opt && opt.querySelector('.lang-flag'); if (!f) return;
    let slot = btn.querySelector('.nav__lang-flag');
    if (!slot) { slot = document.createElement('span'); slot.className = 'nav__lang-flag'; slot.setAttribute('aria-hidden', 'true'); btn.insertBefore(slot, current); }
    slot.innerHTML = f.innerHTML.replace(/id="([^"]+)"/g, 'id="$1-cur"').replace(/url\(#([^)]+)\)/g, 'url(#$1-cur)');
  }
  setFlag(menu.querySelector('button[aria-selected="true"]') || menu.querySelector('button[data-lang]'));

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  menu.querySelectorAll('button[data-lang]').forEach((opt) => {
    opt.addEventListener('click', (e) => {
      e.stopPropagation();
      const lang = opt.getAttribute('data-lang');
      current.textContent = labels[lang];
      setFlag(opt);
      menu.querySelectorAll('button[data-lang]').forEach((o) => {
        o.setAttribute('aria-selected', o === opt ? 'true' : 'false');
      });
      document.documentElement.setAttribute('lang', lang);
      setOpen(false);
    });
  });

  document.addEventListener('click', (e) => {
    if (!wrap.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
})();
