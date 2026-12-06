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
