/* CHOSING© — home: ilustrações VOLUME EM PIXEL (modo noturno, pixel art isométrica 2:1, rampa de 10 cinzas).
   Base = PNG 1× final de cada cena (assets/illus/*.png); animação = camadas de pixels por cima (assets/illus/illus-data.js),
   nunca re-render 3D por quadro. Ampliação só por fator inteiro em px de dispositivo (maior fator que cabe na área segura,
   contando o DPR), posição em pixel inteiro, vizinho mais próximo. Movimento sempre em pixel inteiro, em passos. */
(function (G) {
  var D = G.PXC_DATA; if (!D || typeof document === 'undefined') return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, PAL = D.pal;
  var HOOK = ['888', '868', '.8.', '.88'];
  function dpr() { return Math.min(3, G.devicePixelRatio || 1); }
  function Stage(box, d) {
    var cv = box.querySelector('canvas'), po = box.querySelector('.hi__po'), ctx = cv.getContext('2d'), c1 = document.createElement('canvas'), x1, st = { F: 1, show: 1, img: null };
    c1.width = d.w; c1.height = d.h; x1 = c1.getContext('2d');
    st.ok = false;
    st.size = function () { var r = box.getBoundingClientRect(), k = dpr(), w = Math.round(r.width * k), h = Math.round(r.height * k); st.ok = w >= 2 && h >= 2; if (!st.ok) return false; if (cv.width !== w) cv.width = w; if (cv.height !== h) cv.height = h; st.F = d.cover ? Math.max(1, Math.ceil(Math.max(w / d.w, h / d.h))) : Math.max(1, Math.floor(Math.min(w / d.safe[0], h / d.safe[1]))); return true; };
    st.paint = function (ops) {
      var r = box.getBoundingClientRect(), k = dpr(); if (Math.round(r.width * k) !== cv.width || Math.round(r.height * k) !== cv.height) st.size(); if (!st.ok) return;
      x1.drawImage(st.img, 0, 0); var last = -1;
      for (var n = 0; n < ops.length; n += 3) { var c = ops[n + 2]; if (c !== last) { x1.fillStyle = PAL[c]; last = c; } x1.fillRect(ops[n], ops[n + 1], 1, 1); }
      var F = st.show, W = d.w * F, H = d.h * F, fx = parseFloat(box.dataset.fx), x = Math.round((cv.width - W) / 2), y = Math.round((cv.height - H) * (d.cover ? d.fy : .5));
      /* data-fx: ponto da arte (0–1 na largura) que fica no centro do quadro quando o corte é retrato; o fundo da arte é liso, então a sobra vira fundo */
      if (!isNaN(fx) && W > cv.width * 1.15) x = Math.max(cv.width - W, Math.round(cv.width / 2 - fx * W));
      ctx.imageSmoothingEnabled = false; ctx.fillStyle = PAL[d.bg]; ctx.fillRect(0, 0, cv.width, cv.height); ctx.drawImage(c1, x, y, W, H);
      cv.style.opacity = '1'; if (po) po.style.visibility = 'hidden';
    };
    return st;
  }
  function px(ops, d, i, c) { ops.push(i % d.w, (i / d.w) | 0, c); }
  /* uma janela por vez acende/apaga (2,4 s ligada fora do padrão, 2,4 s de volta) */
  function Wins(d) {
    var W = d.wins || [], cur = null, s = -1;
    return { key: function (now) { var k = Math.floor(now / 2400); if (k !== s) { s = k; cur = (k % 2 && W.length) ? W[(Math.random() * W.length) | 0] : null; } return cur ? cur.p[0] : 0; },
      ops: function (ops) { if (!cur) return; var c = cur.lit ? cur.off : cur.on; for (var n = 0; n < cur.p.length; n++) px(ops, d, cur.p[n], c); } };
  }
  var MAKE = {
    /* LEDs dos racks piscando */
    empresas: function (d) {
      var L = [], w = Wins(d), lt = -1;
      for (var n = 0; n < d.leds.length; n += 2) L.push({ i: d.leds[n], on: d.leds[n + 1] });
      return {
        hover: function () { lt = -1; for (var q = 0; q < L.length; q++) L[q].on = (q + Math.floor(performance.now() / 160)) % 2; },
        key: function (now, rest) {
          if (rest) return 'r';
          var k = Math.floor(now / 160); if (k !== lt) { lt = k; for (var q = 0; q < 5; q++) { var l = L[(Math.random() * L.length) | 0]; l.on = 1 - l.on; } }
          return lt + '|' + w.key(now);
        },
        ops: function (rest) {
          var o = []; if (rest) return o;
          L.forEach(function (l) { px(o, d, l.i, l.on ? 9 : 4); }); w.ops(o);
          return o;
        }
      };
    },
    /* trilha de auditoria: placas acendem 01→08 a cada 5 s */
    governo: function (d) {
      var w = Wins(d), t0 = 0;
      return {
        hover: function (now) { t0 = now; },
        key: function (now, rest) { if (rest) return 'r'; var t = (now - t0) % 5000; this.n = t < 400 ? 0 : Math.min(8, 1 + Math.floor((t - 400) / 320)); return this.n + '|' + w.key(now); },
        ops: function (rest) { var o = []; if (rest) return o; for (var i = this.n; i < 8; i++) { var f = d.plates[i].off; for (var n = 0; n < f.length; n += 2) px(o, d, f[n], f[n + 1]); } w.ops(o); return o; }
      };
    },
    /* grua: bloco desce até o encaixe (1,6 s), para, gancho sobe sem bloco (1,6 s), repete a cada 7 s */
    obra: function (d) {
      var w = Wins(d), t0 = 0, T = d.trolley, S = d.slotTop, top = T[1] + 3, DM = S[1] - HOOK.length - top;
      function hook(o, hy) { for (var y = T[1] + 2; y < hy; y++) o.push(S[0], y, 6); HOOK.forEach(function (r, j) { for (var i = 0; i < 3; i++) if (r[i] !== '.') o.push(S[0] - 1 + i, hy + j, +r[i]); }); }
      return {
        hover: function (now) { t0 = now; },
        key: function (now, rest) {
          var t = rest ? 6999 : (now - t0) % 7000, dy, ph;
          if (t < 1600) { ph = 0; dy = DM - Math.floor(t / 1600 * DM); } else if (t < 2400) { ph = 1; dy = 0; } else if (t < 4000) { ph = 2; dy = Math.floor((t - 2400) / 1600 * DM); } else { ph = 3; dy = DM; }
          this.ph = ph; this.dy = dy; return ph + '|' + dy + '|' + (rest ? 0 : w.key(now));
        },
        ops: function (rest) {
          var o = [], dy = this.dy, n;
          if (!rest) w.ops(o);
          if (this.ph === 0) { for (n = 0; n < d.empty.length; n += 2) px(o, d, d.empty[n], d.empty[n + 1]); var B = d.block; for (n = 0; n < B.length; n += 3) o.push(B[n], B[n + 1] - dy, B[n + 2]); }
          hook(o, S[1] - HOOK.length - dy);
          return o;
        }
      };
    }
  };
  function setup(box) {
    var name = box.dataset.hi === 'cta' ? 'obra' : box.dataset.hi, d = D[name]; if (!d || !MAKE[name]) return;
    var st = Stage(box, d), sc = MAKE[name](d), seen = false, vis = false, raf = 0, last = '', im = new Image(), entered = false;
    function draw(now, force) { var rest = RM || !entered, k = sc.key(now, rest); if (!force && k === last) return; last = k; st.paint(sc.ops(rest)); }
    function loop(now) { raf = 0; if (!vis) return; draw(now); raf = requestAnimationFrame(loop); }
    function enter() {
      st.size();
      if (RM || d.cover) { st.show = st.F; entered = !RM; draw(performance.now(), true); if (entered && !raf && vis) raf = requestAnimationFrame(loop); return; }
      var n = st.F, k = 1, dt = 600 / n;
      (function stp() { st.show = k; draw(performance.now(), true); if (k++ < n) setTimeout(stp, dt); else { entered = true; if (!raf && vis) raf = requestAnimationFrame(loop); } })();
    }
    im.onload = function () {
      st.img = im; st.size(); st.show = d.cover ? st.F : 1; draw(performance.now(), true);
      if ('ResizeObserver' in G) new ResizeObserver(function () { var was = st.ok; if (!st.size()) return; if (d.cover) st.show = st.F; else if (seen) st.show = entered || RM ? st.F : Math.min(st.show, st.F); draw(performance.now(), true); if (!was && vis && !seen) { seen = true; enter(); } }).observe(box);
      var io = new IntersectionObserver(function (es) { es.forEach(function (e) { vis = e.isIntersecting; if (vis && !seen && e.intersectionRatio >= .25) { seen = true; enter(); } else if (vis && entered && !raf) raf = requestAnimationFrame(loop); }); }, { threshold: [0, .25] });
      io.observe(box);
      var rt = 0; G.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(function () { st.size(); if (seen) st.show = st.F; draw(performance.now(), true); }, 120); });
      var card = box.closest('.pq__card'); if (card && !RM) card.addEventListener('mouseenter', function () { if (entered) sc.hover(performance.now()); });
    };
    var po = box.querySelector('.hi__po'); im.src = po ? (po.currentSrc || po.src) : 'assets/illus/' + name + '.png';
  }
  function init() { [].forEach.call(document.querySelectorAll('.hi[data-hi]'), setup); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})(window);
