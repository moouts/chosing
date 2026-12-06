/* CHOSING© — hover system: fill layer + duplicated label, both driven by transform / clip-path only (see "Hovers" in brand.css). */
(function () {
  'use strict';
  /* only the cut-corner cards (footer + menu) keep the fill/label hover; every other button uses its original hover */
  var SPEC = [['.ft__box'], ['.mo__box']];
  function strip(n) { if (n.nodeType !== 1) return n; n.removeAttribute('id'); [].forEach.call(n.querySelectorAll('[id]'), function (x) { x.removeAttribute('id'); }); return n; }
  function init(el, mode, hostSel) {
    if (el.__hv) return; el.__hv = 1;
    var host = (hostSel && el.closest(hostSel)) || el, cs = getComputedStyle(el);
    var f = document.createElement('span'), o = document.createElement('span');
    f.className = 'hv__f'; f.setAttribute('aria-hidden', 'true');
    o.className = 'hv__o'; o.setAttribute('aria-hidden', 'true');
    [].forEach.call(el.childNodes, function (n) { o.appendChild(strip(n.cloneNode(true))); });
    if (!/flex|grid/.test(cs.display)) { var ta = cs.textAlign; o.style.alignItems = 'center'; o.style.justifyContent = ta === 'center' ? 'center' : (ta === 'right' || ta === 'end') ? 'flex-end' : 'flex-start'; }
    el.insertBefore(f, el.firstChild); el.appendChild(o);
    el.classList.add('hv'); if (cs.position === 'static') el.classList.add('hv--rel'); if (mode) el.classList.add('hv--' + mode);
    if (host !== el) { host.classList.add('hv-host'); el.classList.add('hv--hosted'); }
    /* exit direction: a fully-covered button exits upward; an interrupted one reverses from where it is */
    var full = false;
    function on() { return host.matches(':hover') || el.matches(':focus-visible'); }
    f.addEventListener('transitionend', function (e) {
      if (e.target !== f || !/^(transform|clip-path|background-size)$/.test(e.propertyName)) return;
      if (on()) { full = true; el.classList.remove('hv--out'); return; }
      if (el.classList.contains('hv--out')) { el.classList.add('hv--snap'); el.classList.remove('hv--out'); void f.offsetWidth; el.classList.remove('hv--snap'); }
    });
    function off() { if (full && !on()) el.classList.add('hv--out'); full = false; }
    /* re-entering mid-exit: drop hv--out so the fill grows again (it used to stay stuck on hv--out → empty fill under the hover label) */
    function enter() { el.classList.remove('hv--out', 'hv--snap'); }
    host.addEventListener('mouseenter', enter); el.addEventListener('focus', enter);
    host.addEventListener('mouseleave', off);
    el.addEventListener('blur', off);
  }
  SPEC.forEach(function (s) { [].forEach.call(document.querySelectorAll(s[0]), function (el) { if (!el.closest('.b-hero__ctas')) init(el, s[1], s[2]); }); });
  /* "Ver soluções": text colour flips exactly when the fading background crosses 50% (no grey-on-grey mid-transition, even when interrupted) */
  [].forEach.call(document.querySelectorAll('.pq__card'), function (c) {
    var b = c.querySelector('.pq__btn'); if (!b) return; var raf = 0, until = 0;
    function tick(now) {
      var m = getComputedStyle(b).backgroundColor.match(/[\d.]+/g), a = m ? (m.length > 3 ? +m[3] : 1) : 0;
      b.classList.toggle('is-ink', a > .5);
      raf = now < until ? requestAnimationFrame(tick) : 0;
    }
    function go() { until = performance.now() + 320; if (!raf) raf = requestAnimationFrame(tick); }
    ['mouseenter', 'mouseleave'].forEach(function (ev) { c.addEventListener(ev, go); });
    ['focus', 'blur'].forEach(function (ev) { b.addEventListener(ev, go); });
  });
  /* audience cards: whole card opens the lead form (was a stretched ::after on the button) */
  [].forEach.call(document.querySelectorAll('.pq__card'), function (c) {
    var b = c.querySelector('.pq__btn'); if (!b) return;
    c.addEventListener('click', function (e) { if (!e.target.closest('a,button')) b.click(); });
  });
})();
