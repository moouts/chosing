/* CHOSING© — console "Agente CHOSING© // em execução" das páginas de setor.
   Avança uma etapa por vez (na fila → em execução → concluído), reinicia ao fim e pausa fora da tela.
   Com prefers-reduced-motion mostra o estado final, sem animação. */
(function () {
  'use strict';
  var box = document.querySelector('[data-console]');
  if (!box) return;
  var steps = [].slice.call(box.querySelectorAll('.st-step'));
  var time = box.querySelector('[data-console-time]');
  var LABEL = { queue: 'Na fila', run: 'Em execução', done: 'Concluído' };
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function paint(active) {
    steps.forEach(function (li, i) {
      var st = i < active ? 'done' : i === active ? 'run' : 'queue';
      li.setAttribute('data-state', st);
      var s = li.querySelector('.st-step__s');
      if (s) s.textContent = LABEL[st];
    });
    /* a obra em pixel art (obra3d.js) acompanha a etapa ativa */
    box.dispatchEvent(new CustomEvent('agent-step', { bubbles: true, detail: { i: active, n: steps.length, dur: 3 } }));
  }
  if (RM) { paint(steps.length - 1); return; }

  var active = 0, sec = 0, visible = true, tick = null, hold = 0;
  function fmt(n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + n % 60).slice(-2); }
  function step() {
    if (!visible) return;
    sec++; if (time) time.textContent = fmt(sec);
    if (sec % 3) return;                       /* uma etapa a cada 3 s */
    if (active < steps.length - 1) { active++; paint(active); return; }
    if (++hold < 2) return;                    /* segura a última etapa um ciclo */
    hold = 0; active = 0; sec = 0; paint(0);
  }
  paint(0);
  tick = setInterval(step, 1000);
  if (window.IntersectionObserver) new IntersectionObserver(function (es) {
    visible = es[0].isIntersecting;
  }, { threshold: .2 }).observe(box);
  document.addEventListener('visibilitychange', function () { visible = !document.hidden; });
})();

/* ---------- carrossel infinito (Onde a inteligência entra): setas, teclado e arrastar ---------- */
(function () {
  var car = document.querySelector('[data-car]'); if (!car) return;
  var ul = car.querySelector('ul'), real = [].slice.call(ul.children), n = real.length; if (n < 2) return;
  var prev = document.querySelector('[data-car-prev]'), next = document.querySelector('[data-car-next]');
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function cl(el) { var c = el.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.setAttribute('inert', ''); return c; }
  real.slice().reverse().forEach(function (el) { ul.insertBefore(cl(el), ul.firstChild); });
  real.forEach(function (el) { ul.appendChild(cl(el)); });
  var idx = n, step = 0, busy = false;
  function measure() { var a = ul.children[0], b = ul.children[1]; step = b.getBoundingClientRect().left - a.getBoundingClientRect().left; }
  function place(anim) {
    ul.style.transition = anim && !RM ? 'transform .7s cubic-bezier(.65,0,.35,1)' : 'none';
    ul.style.transform = 'translate3d(' + (-idx * step) + 'px,0,0)';
  }
  function norm() { busy = false; if (idx >= 2 * n) idx -= n; else if (idx < n) idx += n; place(false); }
  function go(d) { if (busy) return; busy = true; idx += d; place(true); if (RM) norm(); }
  ul.addEventListener('transitionend', function (e) { if (e.target === ul) norm(); });
  if (prev) prev.addEventListener('click', function () { go(-1); });
  if (next) next.addEventListener('click', function () { go(1); });
  car.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') { go(1); e.preventDefault(); } else if (e.key === 'ArrowLeft') { go(-1); e.preventDefault(); } });
  var x0 = null; car.addEventListener('pointerdown', function (e) { x0 = e.clientX; });
  car.addEventListener('pointerup', function (e) { if (x0 === null) return; var dx = e.clientX - x0; x0 = null; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); });
  car.addEventListener('pointercancel', function () { x0 = null; });
  window.addEventListener('resize', function () { measure(); place(false); });
  measure(); place(false);
})();
