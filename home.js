/* CHOSING© home — layout v2 motion + behaviour. GSAP 3.12.5 + ScrollTrigger. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const mqM = matchMedia('(max-width: 767px)');
const G = !!(window.gsap && window.ScrollTrigger);
const MOTION = G && !reduce;
if (reduce) root.classList.add('rm');
if (G) { gsap.registerPlugin(ScrollTrigger); ScrollTrigger.config({ ignoreMobileResize: true }); }
const debounce = (fn, ms) => { let t; return () => { clearTimeout(t); t = setTimeout(fn, ms); }; };

/* ---------- (b) decode effect for Geist Mono labels ---------- */
const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/\\_—';
const KEEP = /[\s()\/.,©%·]/;
function decode(el, text, dur = 500) {
  text = text != null ? text : (el.dataset.text || el.textContent);
  el.dataset.text = text;
  cancelAnimationFrame(el._raf);
  if (reduce) { el.textContent = text; return; }
  const ch = [...text], n = ch.length, t0 = performance.now();
  const seq = ch.map((c) => KEEP.test(c) ? null : Array.from({ length: 3 + (Math.random() * 3 | 0) }, () => GLYPHS[Math.random() * GLYPHS.length | 0]));
  const tick = (now) => {
    const p = Math.min(1, (now - t0) / dur);
    let out = '';
    for (let i = 0; i < n; i++) {
      const s = seq[i];
      if (!s) { out += ch[i]; continue; }
      const end = 0.35 + 0.65 * (i / Math.max(1, n - 1));
      out += p >= end ? ch[i] : s[Math.min(s.length - 1, Math.floor(p / end * s.length))];
    }
    el.textContent = out;
    if (p < 1) el._raf = requestAnimationFrame(tick);
  };
  el._raf = requestAnimationFrame(tick);
}

/* ---------- (h) rolling digits ---------- */
function makeRoll(el) {
  const v = el.textContent.trim();
  el.textContent = '';
  el._cols = [...v].map((d) => {
    const m = document.createElement('span'); m.className = 'dg';
    const c = document.createElement('span'); c.className = 'dg-c';
    c.innerHTML = '0123456789'.split('').map((x) => `<span>${x}</span>`).join('');
    c.style.transform = `translateY(${-10 * d}%)`;
    m.appendChild(c); el.appendChild(m); return c;
  });
}
function rollTo(el, n) {
  if (!el || !el._cols) return;
  const s = String(n).padStart(el._cols.length, '0');
  el._cols.forEach((c, i) => {
    const y = -10 * +s[i];
    if (MOTION) gsap.to(c, { yPercent: y, y: 0, duration: 0.4, ease: 'power3.out', overwrite: true });
    else c.style.transform = `translateY(${y}%)`;
  });
}

/* ---------- smooth anchor scrolling ---------- */
let anim = null;
const ease3 = (t) => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function scrollToY(destY) {
  if (anim) cancelAnimationFrame(anim);
  const startY = scrollY, max = document.documentElement.scrollHeight - innerHeight;
  const dist = Math.max(0, Math.min(destY, max)) - startY;
  if (Math.abs(dist) < 2) return;
  if (reduce) { scrollTo(0, startY + dist); return; }
  const dur = Math.min(1200, Math.max(620, Math.abs(dist) * 0.5)), t0 = performance.now();
  const frame = (now) => { const p = Math.min(1, (now - t0) / dur); scrollTo(0, startY + dist * ease3(p)); anim = p < 1 ? requestAnimationFrame(frame) : null; };
  anim = requestAnimationFrame(frame);
}
['wheel', 'touchstart'].forEach((ev) => addEventListener(ev, () => { if (anim) { cancelAnimationFrame(anim); anim = null; } }, { passive: true }));
$$('a[href^="#"]').forEach((a) => {
  if (a.hasAttribute('data-open-lead')) return;
  const id = a.getAttribute('href');
  if (!id || id === '#') return;
  a.addEventListener('click', (e) => {
    const t = document.querySelector(id); if (!t) return;
    e.preventDefault();
    scrollToY(id === '#top' ? 0 : t.getBoundingClientRect().top + scrollY);
    history.pushState(null, '', id);
  });
});

/* ---------- header: hide on scroll down, solid on scroll up ---------- */
(() => {
  const nav = $('#nav');
  let lastY = scrollY, ticking = false;
  const update = () => {
    ticking = false;
    const y = Math.max(0, scrollY), past = y > 80;
    root.classList.toggle('hdr-past', past);
    nav.classList.toggle('scrolled', past);
    if (!past || root.classList.contains('nav-open')) root.classList.remove('hdr-hidden');
    else if (y - lastY > 4) root.classList.add('hdr-hidden');
    else if (lastY - y > 4) root.classList.remove('hdr-hidden');
    if (Math.abs(y - lastY) > 4) lastY = y;
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
})();

/* ---------- language switcher ---------- */
(() => {
  const wrap = $('#nav-lang'); if (!wrap) return;
  const btn = $('.nav__lang-btn', wrap), menu = $('.nav__lang-menu', wrap), current = $('.nav__lang-current', wrap);
  const setOpen = (o) => { btn.setAttribute('aria-expanded', o ? 'true' : 'false'); menu.classList.toggle('open', o); };
  btn.addEventListener('click', (e) => { e.stopPropagation(); setOpen(btn.getAttribute('aria-expanded') !== 'true'); });
  $$('button[data-lang]', menu).forEach((opt) => opt.addEventListener('click', (e) => {
    e.stopPropagation();
    const lang = opt.getAttribute('data-lang');
    current.textContent = lang.toUpperCase();
    $$('button[data-lang]', menu).forEach((o) => o.setAttribute('aria-selected', o === opt ? 'true' : 'false'));
    root.setAttribute('lang', lang); setOpen(false);
  }));
  document.addEventListener('click', (e) => { if (!wrap.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setOpen(false); });
})();

/* ---------- lead modal ---------- */
(() => {
  const modal = $('#lead-modal'); if (!modal) return;
  let lastFocus = null;
  const open = () => { lastFocus = document.activeElement; modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; const f = $('input, select', modal); if (f) setTimeout(() => f.focus(), 60); };
  const close = () => { modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); };
  document.addEventListener('click', (e) => { const t = e.target.closest('[data-open-lead]'); if (t) { e.preventDefault(); open(); } });
  $$('[data-close]', modal).forEach((el) => el.addEventListener('click', close));
  modal.addEventListener('click', (e) => { if (e.target === modal) close(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && modal.classList.contains('open')) close(); });
  $$('.lead-modal__select', modal).forEach((s) => s.addEventListener('change', () => s.classList.toggle('filled', !!s.value)));
  const form = $('.lead-modal__form', modal);
  if (form) form.addEventListener('submit', (e) => { e.preventDefault(); if (!form.reportValidity || form.reportValidity()) location.href = 'obrigado.html'; });
})();

/* ---------- videos: play only while visible ---------- */
function playWhenVisible(v, opts) {
  if (!v) return;
  v.muted = true; v.playsInline = true;
  new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
  }), opts || { rootMargin: '200px 0px' }).observe(v);
}

/* ---------- spinning chrome C (sprite sheet loop, unchanged) ---------- */
(() => {
  const cv = $('.hero__c-canvas'); if (!cv) return;
  const ctx = cv.getContext('2d');
  const META = { count: 101, fs: 300, cols: 13 }, CROP = { x: 46, y: 36, s: 218 }, LOOP_MS = 3300;
  const img = new Image(); img.decoding = 'async';
  img.onload = () => {
    const frameMs = LOOP_MS / META.count;
    const blit = (k, a, op) => { ctx.globalAlpha = a; ctx.globalCompositeOperation = op; ctx.drawImage(img, (k % META.cols) * META.fs + CROP.x, Math.floor(k / META.cols) * META.fs + CROP.y, CROP.s, CROP.s, 0, 0, cv.width, cv.height); };
    const render = (f) => { const i0 = Math.floor(f) % META.count, i1 = (i0 + 1) % META.count, t = f - Math.floor(f); ctx.clearRect(0, 0, cv.width, cv.height); blit(i0, 1 - t, 'source-over'); blit(i1, t, 'lighter'); ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over'; };
    render(0);
    let raf = 0, t0 = 0, pausedAt = 0;
    const draw = (now) => { render(((now - t0) / frameMs) % META.count); raf = requestAnimationFrame(draw); };
    const play = () => { if (raf) return; const now = performance.now(); t0 = pausedAt ? t0 + (now - pausedAt) : now; pausedAt = 0; raf = requestAnimationFrame(draw); };
    const pause = () => { if (!raf) return; cancelAnimationFrame(raf); raf = 0; pausedAt = performance.now(); };
    new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting ? play() : pause()), { rootMargin: '120px' }).observe(cv);
  };
  img.src = 'assets/c-anim-v6.png';
})();

/* ---------- custom "Abrir projeto" cursor over the project panel ---------- */
(() => {
  const cur = $('#case-cursor'); if (!cur) return;
  let active = false, rx = 0, ry = 0, cx = 0, cy = 0, raf = null;
  const tick = () => { cx += (rx - cx) * 0.2; cy += (ry - cy) * 0.2; cur.style.left = cx + 'px'; cur.style.top = cy + 'px'; raf = (active || Math.abs(rx - cx) > 0.5 || Math.abs(ry - cy) > 0.5) ? requestAnimationFrame(tick) : null; };
  $$('.h-proj__panel').forEach((el) => {
    el.addEventListener('mouseenter', (e) => { rx = cx = e.clientX; ry = cy = e.clientY; active = true; cur.classList.add('active'); if (!raf) raf = requestAnimationFrame(tick); });
    el.addEventListener('mouseleave', () => { active = false; cur.classList.remove('active'); });
  });
  document.addEventListener('mousemove', (e) => { rx = e.clientX; ry = e.clientY; if (active && !raf) raf = requestAnimationFrame(tick); });
})();

/* ---------- (a) line split + mask rise ---------- */
function splitLines(el) {
  const txt = el.dataset.txt || (el.dataset.txt = el.textContent.trim().replace(/\s+/g, ' '));
  el.innerHTML = txt.split(' ').map((w) => `<span class="w">${w}</span>`).join(' ');
  const out = []; let top = null;
  $$('.w', el).forEach((w) => { const t = w.offsetTop; if (top === null || Math.abs(t - top) > 3) { out.push([]); top = t; } out[out.length - 1].push(w.textContent); });
  el.innerHTML = out.map((l) => `<span class="ln"><span class="ln-i">${l.join(' ')}</span></span>`).join('');
  return $$('.ln-i', el);
}
function initLines() {
  const els = $$('[data-lines]');
  els.forEach((el) => {
    const ls = splitLines(el);
    if (MOTION) gsap.from(ls, { yPercent: 100, duration: 1.1, ease: 'expo.out', stagger: 0.08, scrollTrigger: { trigger: el, start: 'top 88%', once: true } });
  });
  let w = innerWidth;
  addEventListener('resize', debounce(() => { if (innerWidth === w) return; w = innerWidth; els.forEach((el) => { if (G) gsap.killTweensOf($$('.ln-i', el)); splitLines(el); }); }, 200));
}

/* ---------- (c) media entrance ---------- */
function initMedia() {
  if (!MOTION) return;
  $$('[data-media]').forEach((el) => {
    const inner = $('.m-in', el) || el.firstElementChild;
    gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      .fromTo(el, { clipPath: 'inset(8% 8% 8% 8%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'expo.out' }, 0)
      .fromTo(inner, { scale: 1.08 }, { scale: 1, duration: 1.2, ease: 'expo.out' }, 0);
  });
}

function initDecodeLabels() {
  if (!MOTION) return;
  $$('[data-decode]').forEach((el) => ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => decode(el) }));
}

/* ---------- (d) hero: window grows to full screen ---------- */
function initHero() {
  const stage = $('.h-hero__stage'); if (!stage) return;
  const film = $('.h-hero__film'), mark = $('.h-hero__mark'), ui = $$('.h-hero__cta, .h-hero__role');
  playWhenVisible($('video', film), { threshold: 0 });
  if (!MOTION) return;
  const geo = () => {
    const W = stage.clientWidth, H = stage.clientHeight, m = mqM.matches;
    const fw = W * (m ? 0.56 : 0.28), fh = W * (m ? 0.32 : 0.16), cs = mark.offsetWidth;
    const top = (H - (cs + 32 + fh)) / 2 + cs + 32;
    return [top, (W - fw) / 2, Math.max(0, H - top - fh)];
  };
  const s = { p: 0 };
  const apply = () => { const g = geo(), k = 1 - s.p; film.style.clipPath = `inset(${(g[0] * k).toFixed(1)}px ${(g[1] * k).toFixed(1)}px ${(g[2] * k).toFixed(1)}px ${(g[1] * k).toFixed(1)}px)`; };
  apply();
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: stage, start: 'top top', end: () => '+=' + innerHeight * (mqM.matches ? 0.8 : 1.2), pin: true, scrub: true, invalidateOnRefresh: true, onRefresh: apply }
  });
  tl.to(s, { p: 1, duration: 1, onUpdate: apply }, 0)
    .fromTo($('video', film), { scale: 1.12 }, { scale: 1, duration: 1 }, 0)
    .to(mark, { yPercent: -150, opacity: 0, rotationY: 15, transformPerspective: 600, duration: 0.55 }, 0)
    .to(ui, { opacity: 0, duration: 0.2 }, 0);
}
function heroEntrance() {
  if (!MOTION) return;
  gsap.fromTo('.h-hero__mark .hero__c-stack', { opacity: 0, scale: 0.86 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'expo.out' });
  gsap.fromTo('.h-hero__cta > *', { opacity: 0, yPercent: 60 }, { opacity: 1, yPercent: 0, duration: 1.1, ease: 'expo.out', delay: 0.3, stagger: 0.06 });
  const role = $('.h-hero__role'); if (role) decode(role, null, 600);
}

/* ---------- manifesto: inline video opens and pushes "COM IA." ---------- */
function initManifesto() {
  const l2 = $('.h-mani__l2'); if (!l2) return;
  const media = $('.h-mani__media'), com = $('.h-mani__com'), pens = $('.h-mani__pens');
  playWhenVisible($('video', media), { threshold: 0.1 });
  let shift = 0;
  const measure = () => {
    media.style.width = '0px'; l2.classList.remove('is-wrap');
    const cs = getComputedStyle(l2), fs = parseFloat(cs.fontSize), gap = parseFloat(cs.columnGap) || 0, W = l2.clientWidth;
    let avail = W - pens.offsetWidth - com.offsetWidth - gap * 2;
    if (avail < fs * 1.1) { l2.classList.add('is-wrap'); avail = W - com.offsetWidth - gap; }
    const w = Math.max(0, Math.min(fs * 2.4, avail - 4));
    media.style.width = w.toFixed(1) + 'px'; shift = w + gap;
  };
  measure();
  if (!MOTION) { addEventListener('resize', debounce(measure, 150)); return; }
  ScrollTrigger.addEventListener('refreshInit', measure);
  gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: l2, start: 'top 85%', end: 'center 45%', scrub: true, invalidateOnRefresh: true } })
    .fromTo(media, { clipPath: 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)' }, 0)
    .fromTo(com, { x: () => -shift }, { x: 0 }, 0);
}

/* ---------- (e) words faint → lit ---------- */
function initWords() {
  $$('[data-words]').forEach((el) => {
    const txt = el.textContent.trim().replace(/\s+/g, ' ');
    el.innerHTML = txt.split(' ').map((w) => `<span class="wd">${w}</span>`).join(' ');
    if (MOTION) gsap.fromTo($$('.wd', el), { opacity: 0.3 }, { opacity: 1, ease: 'none', stagger: 0.1, scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true } });
  });
}

/* ---------- (f) brand rail: speed follows scroll velocity ---------- */
function initRail() {
  const track = $('.h-brands__track'); if (!track || !MOTION) return;
  let x = 0, half = 0, dir = 1, vis = false, last = 0, idle = true;
  const b = { v: 0 }, to = gsap.quickTo(b, 'v', { duration: 0.8, ease: 'power3.out' });
  const measure = () => { half = track.scrollWidth / 2; };
  measure(); addEventListener('resize', measure);
  $$('img', track).forEach((im) => { if (!im.complete) im.addEventListener('load', measure, { once: true }); });
  ScrollTrigger.create({ trigger: track, start: 'top bottom', end: 'bottom top', onToggle: (s) => { vis = s.isActive; },
    onUpdate: (s) => { dir = s.direction; to(Math.min(Math.abs(s.getVelocity()) * 0.3, 1600)); last = performance.now(); idle = false; } });
  gsap.ticker.add((t, dt) => {
    if (!vis || !half) return;
    if (!idle && performance.now() - last > 120) { idle = true; to(0); }
    x -= dir * (42 + b.v) * Math.min(dt, 50) / 1000;
    if (x <= -half) x += half; if (x > 0) x -= half;
    track.style.transform = `translate3d(${x.toFixed(2)}px,0,0)`;
  });
}

/* ---------- services: active row bound to scroll ---------- */
function initServices() {
  const sec = $('.h-svc'); if (!sec) return;
  const rows = $$('.h-svc__row', sec), imgs = $$('.h-svc__img', sec), more = $('.h-svc__more', sec), moreT = $('.tlink__t', more), cnt = $('.h-svc__count .roll', sec);
  makeRoll(cnt);
  let cur = -1, pinST = null;
  const set = (i) => {
    if (i === cur) return; cur = i;
    rows.forEach((r, k) => { r.classList.toggle('is-on', k === i); $('.h-svc__btn', r).setAttribute('aria-expanded', k === i ? 'true' : 'false'); });
    if (i < 0) return;
    imgs.forEach((im, k) => { if (G) gsap.to(im, { opacity: k === i ? 1 : 0, duration: reduce ? 0.2 : 0.6, ease: 'power3.inOut', overwrite: true }); else im.style.opacity = k === i ? 1 : 0; });
    rollTo(cnt, i + 1);
    more.href = rows[i].dataset.href; moreT.textContent = rows[i].dataset.cta;
  };
  set(0);
  rows.forEach((r, i) => $('.h-svc__btn', r).addEventListener('click', () => {
    if (mqM.matches) { set(cur === i ? -1 : i); if (G) setTimeout(() => ScrollTrigger.refresh(), 600); return; }
    if (pinST) scrollToY(pinST.start + (i + 0.5) / rows.length * (pinST.end - pinST.start));
    else { set(i); }
  }));
  if (!G) return;
  let mode = null, sts = [];
  const apply = () => {
    const m = mqM.matches ? 'm' : 'd';
    if (m === mode) return false;
    mode = m;
    sts.forEach((s) => s.kill(true)); sts = []; pinST = null;
    if (m === 'm') { set(-1); return true; }
    if (cur < 0) set(0);
    if (!reduce) {
      pinST = ScrollTrigger.create({ trigger: $('.h-svc__pin', sec), start: 'top top', end: () => '+=' + innerHeight * 0.5 * rows.length, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
        onUpdate: (s) => set(Math.min(rows.length - 1, Math.floor(s.progress * rows.length))) });
      sts.push(pinST);
    } else {
      rows.forEach((r, i) => sts.push(ScrollTrigger.create({ trigger: r, start: 'top 60%', end: 'bottom 60%', onToggle: (s) => { if (s.isActive) set(i); } })));
    }
    return true;
  };
  apply();
  svcMode = () => { if (apply()) { if (ScrollTrigger.sort) ScrollTrigger.sort(); ScrollTrigger.refresh(); } };
}
let svcMode = () => {};

/* ---------- marquee: scroll-scrubbed, outline row runs opposite ---------- */
function initMarquee() {
  const sec = $('.h-mq'); if (!sec || !MOTION) return;
  const [a, b] = $$('.h-mq__track', sec);
  const st = () => ({ trigger: sec, start: 'top bottom', end: 'bottom top', scrub: 0.8 });
  gsap.fromTo(a, { xPercent: 0 }, { xPercent: -12, ease: 'none', scrollTrigger: st() });
  gsap.fromTo(b, { xPercent: -12 }, { xPercent: 0, ease: 'none', scrollTrigger: st() });
}

/* ---------- projects: list ↔ panel ---------- */
function initProjects() {
  const sec = $('.h-proj'); if (!sec) return;
  const items = $$('.h-proj__name', sec), slides = $$('.h-proj__slide', sec), panel = $('.h-proj__panel', sec), list = $('.h-proj__list', sec);
  const meta = $('.h-proj__meta', sec), mName = $('.h-proj__mname', sec), mDesc = $('.h-proj__desc', sec), mTags = $('.h-proj__meta .h-proj__tags', sec), mLink = $('.h-proj__case', sec);
  const vid = (i) => $('video', slides[i]);
  let cur = 0, hover = false, vis = false, timer = null;
  const fill = (i) => {
    const d = items[i].dataset, href = items[i].getAttribute('href');
    mName.textContent = d.name; mDesc.textContent = '/ ' + d.desc;
    mTags.innerHTML = d.tags.split('|').map((t) => `<span class="project__tag">${t}</span>`).join('');
    mLink.href = panel.href = href;
  };
  const show = (i) => {
    if (i === cur) return;
    const next = slides[i]; cur = i;
    items.forEach((it, k) => it.classList.toggle('is-on', k === i));
    fill(i);
    if (G) gsap.fromTo(meta, { opacity: 0 }, { opacity: 1, duration: 0.45, ease: 'power3.inOut', overwrite: true });
    if (vis) { const v = vid(i); v.preload = 'auto'; v.play().catch(() => {}); }
    slides.forEach((s) => { s.style.zIndex = s === next ? 2 : (s.classList.contains('is-on') ? 1 : 0); });
    next.classList.add('is-on');
    const done = () => slides.forEach((s, k) => { if (k !== cur) { s.classList.remove('is-on'); s.style.zIndex = 0; vid(k).pause(); } });
    if (MOTION) gsap.fromTo(next, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.inOut', overwrite: true, onComplete: done });
    else if (G) gsap.fromTo(next, { opacity: 0 }, { opacity: 1, duration: 0.2, overwrite: true, onComplete: done });
    else done();
  };
  const loop = () => { clearTimeout(timer); if (!vis || hover || mqM.matches) return; timer = setTimeout(() => { show((cur + 1) % items.length); loop(); }, 4000); };
  items.forEach((it, i) => { it.addEventListener('mouseenter', () => show(i)); it.addEventListener('focus', () => show(i)); });
  [list, panel].forEach((el) => {
    el.addEventListener('mouseenter', () => { hover = true; clearTimeout(timer); });
    el.addEventListener('mouseleave', () => { hover = false; loop(); });
  });
  new IntersectionObserver((es) => es.forEach((e) => {
    vis = e.isIntersecting;
    const v = vid(cur);
    if (vis && !mqM.matches) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    loop();
  }), { threshold: 0.25 }).observe(panel);
  slides.forEach((s, k) => { const v = vid(k); v.muted = true; v.loop = true; v.playsInline = true; });
  $$('.h-proj__card video', sec).forEach((v) => playWhenVisible(v, { threshold: 0.5 }));
}

/* ---------- CTA + footer curtain ---------- */
function initCta() {
  const t = $('.h-cta__title'); if (!t) return;
  $$('.h-cta__line', t).forEach((line) => {
    line.innerHTML = line.textContent.trim().split(/\s+/).map((w) => `<span class="ch-w">${[...w].map((c) => `<span class="ch-m"><span class="ch-i">${c}</span></span>`).join('')}</span>`).join(' ');
  });
  playWhenVisible($('.h-cta__video'), { rootMargin: '600px 0px' });
  if (!MOTION) return;
  gsap.fromTo($$('.ch-i', t), { yPercent: 110 }, { yPercent: 0, ease: 'none', stagger: 0.06, scrollTrigger: { trigger: t, start: 'top 92%', end: 'bottom 50%', scrub: true } });
  gsap.fromTo('.h-cta__video', { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.h-cta__media', start: 'top bottom', end: 'bottom top', scrub: true } });
  ScrollTrigger.create({ trigger: '.h-cta', start: 'bottom bottom', end: 'max', pin: true, pinSpacing: false });
}
function initFooter() {
  playWhenVisible($('.footer__brand-video'));
  const veil = $('.footer__veil');
  if (!MOTION) { if (veil) veil.remove(); return; }
  if (veil) gsap.fromTo(veil, { clipPath: 'inset(0% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 100%)', ease: 'none', scrollTrigger: { trigger: '.h-foot__giant', start: 'top 95%', end: 'bottom bottom', scrub: true, once: true } });
  gsap.fromTo('.h-foot .footer__brand-mark', { rotationY: -15, transformPerspective: 400 }, { rotationY: 15, ease: 'none', scrollTrigger: { trigger: '.h-foot', start: 'top bottom', end: 'bottom bottom', scrub: true } });
}

/* ---------- header section indicator ---------- */
function initWhere() {
  const el = $('#nav-where'); if (!el || !G) return;
  let cur = null;
  const set = (l) => { if (l === cur) return; cur = l; el.classList.toggle('is-on', !!l); if (l) decode(el, l, 450); };
  $$('[data-sec]').forEach((s) => ScrollTrigger.create({ trigger: s, start: 'top 50%', end: 'bottom 50%', onToggle: (self) => { if (self.isActive) set(s.dataset.sec); } }));
}

/* ---------- boot (DOM order so pins measure correctly) ---------- */
initHero();
initManifesto();
initWords();
initLines();
initMedia();
initDecodeLabels();
initRail();
initServices();
initMarquee();
initProjects();
initCta();
initFooter();
initWhere();

if (G) {
  if (ScrollTrigger.sort) ScrollTrigger.sort();
  const refresh = debounce(() => ScrollTrigger.refresh(), 120);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(refresh);
  addEventListener('load', refresh);
  $$('video').forEach((v) => v.addEventListener('loadedmetadata', refresh, { once: true }));
  // Recover from loads in hidden/narrow frames: re-measure whenever the viewport really changes.
  let vw = innerWidth, vh = innerHeight;
  const onSize = debounce(() => {
    if (innerWidth === vw && Math.abs(innerHeight - vh) < 2) return;
    const widthChanged = innerWidth !== vw;
    vw = innerWidth; vh = innerHeight;
    if (mqM.matches && !widthChanged) return; // mobile URL-bar jitter
    svcMode(); ScrollTrigger.refresh();
  }, 150);
  addEventListener('resize', onSize);
  if (window.ResizeObserver) new ResizeObserver(onSize).observe(document.documentElement);
  (mqM.addEventListener ? mqM.addEventListener('change', svcMode) : mqM.addListener(svcMode));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { vw = -1; onSize(); } });
  if (!innerWidth || !innerHeight) requestAnimationFrame(function wait() { if (innerWidth && innerHeight) { vw = -1; onSize(); } else requestAnimationFrame(wait); });
}
const unlocked = () => { if (G) ScrollTrigger.refresh(); heroEntrance(); };
if (root.classList.contains('intro-lock')) {
  const mo = new MutationObserver(() => { if (!root.classList.contains('intro-lock')) { mo.disconnect(); unlocked(); } });
  mo.observe(root, { attributes: true, attributeFilter: ['class'] });
} else unlocked();

window.__home = { decode, scrollToY };
})();
