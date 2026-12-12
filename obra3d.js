/* CHOSING© — "Obra": o prédio do hero construído em pixel art isométrica 2:1 (mesma linguagem das ilustrações da seção 1:
   rampa de 10 cinzas, modo noturno, pixel inteiro, ampliação por fator inteiro com vizinho mais próximo).
   4 etapas = os 4 cards da seção: 01 a base (terreno → corte e aterro → lote), 02 a estrutura sobe andar por andar,
   03 as fachadas fecham, 04 a operação (janelas acendendo uma a uma, carros, árvores).
   Render próprio: buffer de índices de paleta + z-buffer na resolução da arte; faces amostradas, arestas em linhas de pixel.
   Roda só visível; sem movimento (prefers-reduced-motion) mostra o fim de cada etapa, sem autoplay. */
(function () {
  var figs = document.querySelectorAll('[data-obra]'); if (!figs.length) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var PAL = ['#000000', '#111111', '#1C1C1C', '#262626', '#3A3A3A', '#5C5C5C', '#8C8C8C', '#D4D4D2', '#F5F5F3', '#FFFFFF'];
  var P32 = PAL.map(function (h) { var r = parseInt(h.substr(1, 2), 16), g = parseInt(h.substr(3, 2), 16), b = parseInt(h.substr(5, 2), 16); return (255 << 24 | b << 16 | g << 8 | r) >>> 0; });
  var STEP = 5.2, HOLD = 2.2, NST = 4, TOTAL = NST * STEP + HOLD;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(x) { x = clamp(x, 0, 1); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hash(n) { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); }

  function B(x0, z0, x1, z1, y0, y1, fl, win, t0, o) { o = o || {}; return { x0: x0, z0: z0, x1: x1, z1: z1, y0: y0, y1: y1, fl: fl, win: win, t0: t0, wl: o.wl || 1, ww: o.ww || .5, col: o.col === undefined ? 2.5 : o.col, roof: !!o.roof }; }
  var SCENES = {
    empresas: {
      lot: [-16, -8, 16, 11], street: [6.4, 9.6],
      boxes: [
        B(-12, -3, -4, 3.5, 0, 3, 2, 1, 0),
        B(-11, -2, -5, 2.5, 3, 17, 11, 1, .12, { col: 3 }),
        B(-10, -1.2, -6, 1.7, 17, 18.4, 1, 0, .55, { roof: 1 }),
        B(-1.5, -4, 6, 3, 0, 6, 4, 1, .18),
        B(0, -2.6, 1.8, -.8, 6, 6.9, 1, 0, .62, { roof: 1 }),
        B(3, -2.8, 4.6, -1.4, 6, 7.2, 1, 0, .64, { roof: 1 }),
        B(8, -5.5, 14, .5, 0, 2.8, 2, 1, .28),
        B(9.6, -3.6, 12.2, -1.4, 2.8, 4, 1, 0, .7, { roof: 1 })
      ],
      lines: [[-8, 18.4, .25, -8, 21.6, .25]],
      crane: [-14, -6, 15],
      trees: [[-13, 5], [-9, 5], [-5, 5], [-1, 5], [3, 5], [7, 5], [11, 5], [15, 5]],
      lamps: [[-11, 10.3], [-3, 10.3], [5, 10.3], [13, 10.3]]
    },
    governo: {
      lot: [-16, -10, 16, 11], street: [7.4, 10.4],
      boxes: [
        B(-10, -3.5, 4, 2.5, 0, 4.8, 3, 1, 0, { wl: 1.5, ww: .36 }),
        B(-9.4, -3, 3.4, 2, 4.8, 5.4, 1, 0, .45, { roof: 1 }),
        B(-6.2, 2.5, .2, 4.4, 4.2, 5.2, 1, 0, .5),
        B(-6.6, 4.4, .6, 5.2, 0, .35, 1, 0, .02),
        B(-6.9, 5.2, .9, 5.9, 0, .18, 1, 0, .02),
        B(4.5, -8, 9.5, -3, 0, 11, 7, 1, .15),
        B(5.2, -7.3, 8.8, -3.7, 11, 12.2, 1, 1, .5, { ww: .4 }),
        B(9.5, .5, 14, 5, 0, 2.4, 2, 1, .3),
        B(10.8, 1.8, 12.7, 3.7, 2.4, 3.2, 1, 0, .7, { roof: 1 })
      ],
      cols: { x0: -5.9, x1: -.1, n: 8, z: 3.6, h: 4.2, w: .42 },
      dome: [7, 12.2, -5.5, 1.75],
      lines: [[7, 13.95, -5.5, 7, 16.2, -5.5], [-13.5, 0, 5.6, -13.5, 6.2, 5.6]],
      fountain: [-11.8, 3, 1.6],
      crane: [13.5, -8, 15],
      trees: [[-14.5, 6.4], [-9, 6.6], [2.5, 6.6], [6.5, 6.6], [15, 6.6]],
      lamps: [[-12, 11], [-4, 11], [4, 11], [12, 11]]
    }
  };
  (function () { var c = SCENES.governo.cols; for (var i = 0; i < c.n; i++) { var x = lerp(c.x0, c.x1, i / (c.n - 1)); SCENES.governo.boxes.push(B(x - c.w / 2, c.z - c.w / 2, x + c.w / 2, c.z + c.w / 2, .35, c.h, 1, 0, .42 + i * .012, { col: 0 })); } })();

  function Obra(fig) {
    var sc = SCENES[fig.getAttribute('data-obra')] || SCENES.empresas;
    var cv = fig.querySelector('.ob__cv'), ctx = cv.getContext('2d', { alpha: false });
    var btns = [].slice.call(fig.querySelectorAll('[data-ob-step]')), play = fig.querySelector('[data-ob-play]'), rng = fig.querySelector('[data-ob-range]'), cap = fig.querySelector('[data-ob-cap]');
    var caps = btns.map(function (b) { return b.getAttribute('data-cap'); });
    var sec = fig.closest('section'), cards = sec ? [].slice.call(sec.querySelectorAll('.st-cap')) : [];
    var low = document.createElement('canvas'), lx = low.getContext('2d'), W = 0, H = 0, FD = 2, s = 4, ox = 0, oy = 0, idx, zb, img, px;
    var T = RM ? STEP - .02 : 0, playing = !RM, vis = false, raf = 0, last = 0, curStep = -1;

    /* ---------- projeção isométrica 2:1 ---------- */
    function U(x, z) { return x - z; }
    function V(x, y, z) { return (x + z) * .5 - y; }
    function size() {
      var r = cv.getBoundingClientRect(); if (r.width < 2) return;
      var D = Math.min(window.devicePixelRatio || 1, 3);
      FD = Math.max(1, Math.round(2 * D));
      cv.width = Math.round(r.width * D); cv.height = Math.round(r.height * D);
      W = Math.floor(cv.width / FD); H = Math.floor(cv.height / FD);
      low.width = W; low.height = H; img = lx.createImageData(W, H); px = new Uint32Array(img.data.buffer);
      idx = new Uint8Array(W * H); zb = new Float32Array(W * H);
      /* enquadramento: lote + ponto mais alto */
      var L = sc.lot, umin = 1e9, umax = -1e9, vmin = 1e9, vmax = -1e9;
      function acc(x, y, z) { var u = U(x, z), v = V(x, y, z); if (u < umin) umin = u; if (u > umax) umax = u; if (v < vmin) vmin = v; if (v > vmax) vmax = v; }
      acc(L[0], -1, L[1]); acc(L[2], -1, L[1]); acc(L[0], -1, L[3]); acc(L[2], -1, L[3]);
      sc.boxes.forEach(function (b) { acc(b.x0, b.y1, b.z0); acc(b.x1, b.y1, b.z1); acc(b.x0, b.y1, b.z1); acc(b.x1, b.y1, b.z0); });
      sc.lines.forEach(function (l) { acc(l[3], l[4], l[5]); });
      if (sc.crane) acc(sc.crane[0], sc.crane[2] + 1.5, sc.crane[1]);
      var pad = 6;
      s = Math.max(2, Math.floor(Math.min((W - pad * 2) / (umax - umin), (H - pad * 2) / (vmax - vmin))));
      ox = Math.round(W / 2 - s * (umin + umax) / 2); oy = Math.round(H / 2 - s * (vmin + vmax) / 2);
      draw();
    }

    /* ---------- primitivas ---------- */
    function put(x, y, d, c, bias) {
      if (x < 0 || y < 0 || x >= W || y >= H) return;
      var i = y * W + x; if (d + bias >= zb[i]) { zb[i] = d; idx[i] = c; }
    }
    function P(x, y, z, c, bias) { put(Math.round(ox + U(x, z) * s), Math.round(oy + V(x, y, z) * s), (x + z) * .61 + y * .5, c, bias || 0); }
    function line(ax, ay, az, bx, by, bz, c, r) {
      if (r === undefined) r = 1; if (r <= 0) return;
      bx = ax + (bx - ax) * r; by = ay + (by - ay) * r; bz = az + (bz - az) * r;
      var x0 = ox + U(ax, az) * s, y0 = oy + V(ax, ay, az) * s, x1 = ox + U(bx, bz) * s, y1 = oy + V(bx, by, bz) * s;
      var d0 = (ax + az) * .61 + ay * .5, d1 = (bx + bz) * .61 + by * .5, n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
      for (var i = 0; i <= n; i++) { var t = i / n; put(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), d0 + (d1 - d0) * t, c, .35); }
    }
    function face(x0, y0, z0, ux, uy, uz, vx, vy, vz, fn) {
      var lu = Math.hypot(ux, uy, uz), lv = Math.hypot(vx, vy, vz), nu = Math.ceil(lu * s * 1.6) + 1, nv = Math.ceil(lv * s * 1.6) + 1;
      for (var j = 0; j <= nv; j++) { var fv = j / nv; for (var i = 0; i <= nu; i++) { var fu = i / nu; P(x0 + ux * fu + vx * fv, y0 + uy * fu + vy * fv, z0 + uz * fu + vz * fv, fn(fu * lu, fv * lv), 0); } }
    }
    function rect(x0, z0, x1, z1, y, c) { line(x0, y, z0, x1, y, z0, c); line(x1, y, z0, x1, y, z1, c); line(x1, y, z1, x0, y, z1, c); line(x0, y, z1, x0, y, z0, c); }

    /* caixa sólida com janelas; hTop = altura atual (andares inteiros). pal = [topo, frente-esq, frente-dir, aresta, aresta2] */
    function solid(b, bi, hTop, lit, tick, pal) {
      pal = pal || [3, 2, 1, 7, 6];
      var h = hTop - b.y0; if (h <= .01) return;
      var dx = b.x1 - b.x0, dz = b.z1 - b.z0, fh = (b.y1 - b.y0) / b.fl;
      function wall(base, len, seed) {
        return function (u, v) {
          if (!b.win) return base;
          var fi = Math.floor(v / fh), fr = v / fh - fi; if (fi >= b.fl) return base;
          var cw = 1.05 * b.wl, wc = Math.max(1, Math.round(len / cw)), cu = u / (len / wc), ui = Math.floor(cu), uf = cu - ui;
          if (fr > .3 && fr < .78 && Math.abs(uf - .5) < b.ww / 2) {
            var id = seed * 997 + fi * 53 + ui, on = hash(id) < .5 * lit || (lit >= 1 && hash(id + tick * 7.13) < .04);
            return on ? 8 : 0;
          }
          return base;
        };
      }
      face(b.x0, b.y0, b.z1, dx, 0, 0, 0, h, 0, wall(pal[1], dx, bi * 4 + 1));
      face(b.x1, b.y0, b.z1, 0, 0, -dz, 0, h, 0, wall(pal[2], dz, bi * 4 + 2));
      var top = b.y0 + h, rf = b.roof;
      face(b.x0, top, b.z0, dx, 0, 0, 0, 0, dz, function (u, v) { return rf && ((Math.floor(u * 2) + Math.floor(v * 2)) & 1) ? 2 : pal[0]; });
      var e = pal[3], e2 = pal[4];
      rect(b.x0, b.z0, b.x1, b.z1, top, e);
      line(b.x0, b.y0, b.z1, b.x0, top, b.z1, e2); line(b.x1, b.y0, b.z1, b.x1, top, b.z1, e); line(b.x1, b.y0, b.z0, b.x1, top, b.z0, e2);
      line(b.x0, b.y0, b.z1, b.x1, b.y0, b.z1, e2); line(b.x1, b.y0, b.z1, b.x1, b.y0, b.z0, e2);
    }
    /* copa de árvore: esfera de pixels, luz vindo da esquerda (mesmo tratamento das árvores do hero) */
    function ball(cx, cy, cz, r) {
      var n = Math.ceil(r * s * 8);
      for (var j = 0; j <= n / 2; j++) { var ph = (j / (n / 2) - .5) * Math.PI, cp = Math.cos(ph), sp = Math.sin(ph);
        for (var i = 0; i < n; i++) { var th = i / n * Math.PI * 2, nx = cp * Math.cos(th), nz = cp * Math.sin(th), l = sp * .8 - nx * .3 + nz * .5;
          P(cx + nx * r, cy + sp * r * .85, cz + nz * r, l > .45 ? 8 : l > 0 ? 7 : l > -.45 ? 6 : 5, 0); } }
    }
    /* relevo do terreno bruto (0 nas bordas do lote) */
    function relief(x, z) {
      var L = sc.lot, h = (Math.sin(x * .31 + 1.2) * Math.cos(z * .39 - .4) * .8 + Math.sin(x * .85 - z * .5) * .3 + Math.exp(-((x + 7) * (x + 7) + z * z) / 20) * 1.2 + Math.exp(-((x - 9) * (x - 9) + (z + 3) * (z + 3)) / 12) * .8) / 2 + .4;
      return Math.max(0, h) * clamp(Math.min(x - L[0], L[2] - x, z - L[1], L[3] - z) / 3, 0, 1);
    }
    function cols(a, b, step) { if (!step) return [a, b]; var n = Math.max(1, Math.round((b - a) / step)), r = []; for (var i = 0; i <= n; i++) r.push(lerp(a, b, i / n)); return r; }
    /* cúpula: hemisfério de pixels com meridianos e paralelos */
    function dome(d) {
      var cx = d[0], cy = d[1], cz = d[2], r = d[3], n = Math.ceil(r * s * 7);
      for (var j = 0; j <= n / 4; j++) {
        var ph = j / (n / 4) * Math.PI / 2, cp = Math.cos(ph), sp = Math.sin(ph);
        for (var i = 0; i < n; i++) {
          var th = i / n * Math.PI * 2, nx = cp * Math.cos(th), nz = cp * Math.sin(th);
          var mer = Math.abs((th / (Math.PI * 2) * 16) % 1 - .5) > .44, par = Math.abs((ph / (Math.PI / 2) * 4) % 1 - .5) > .42;
          var shade = (nx + nz) > .5 ? 4 : (nx + nz) > -.2 ? 3 : 2;
          P(cx + nx * r, cy + sp * r * .9, cz + nz * r, mer || par ? 6 : shade, 0);
        }
      }
      line(cx - .35, cy + r * .9, cz, cx + .35, cy + r * .9, cz, 7);
    }

    function draw() {
      if (!W) return;
      var t = T, hold = t >= NST * STEP, s0 = hold ? NST - 1 : Math.floor(t / STEP), p = hold ? 1 : (t - s0 * STEP) / STEP;
      var tick = Math.floor(t * 1.2);
      zb.fill(-1e9); idx.fill(0);
      var L = sc.lot, st = sc.street;
      var terr = s0 === 0 ? ease(p / .35) * (1 - ease((p - .5) / .3)) : 0;    /* relevo sobe e é aplainado */
      var flat = s0 > 0 ? 1 : ease((p - .55) / .3);                              /* lote plano com rua */
      var mark = s0 > 0 ? 1 : ease((p - .78) / .22);                             /* gabarito dos prédios no chão */
      var strP = s0 === 1 ? p : s0 > 1 ? 1 : 0;                                  /* estrutura */
      var facP = s0 === 2 ? p : s0 > 2 ? 1 : 0;                                  /* fachadas */
      var lit = hold ? 1 : s0 === 3 ? ease(p / .8) : 0;
      var strL = s0 === 1 ? 6 : s0 === 2 ? 5 : 0;

      /* ---- lote: laje com espessura, topo com relevo ou plano ---- */
      var dep = .9;
      face(L[0], -dep, L[3], L[2] - L[0], 0, 0, 0, dep, 0, function () { return 2; });
      face(L[2], -dep, L[3], 0, 0, -(L[3] - L[1]), 0, dep, 0, function () { return 1; });
      line(L[0], -dep, L[3], L[2], -dep, L[3], 4); line(L[2], -dep, L[3], L[2], -dep, L[1], 4);
      line(L[0], -dep, L[3], L[0], 0, L[3], 5); line(L[2], -dep, L[3], L[2], 0, L[3], 6); line(L[2], -dep, L[1], L[2], 0, L[1], 4);
      var stp = 1 / (s * 1.6), amp = 2.6 * terr;
      for (var gz = L[1]; gz <= L[3] + 1e-6; gz += stp) for (var gx = L[0]; gx <= L[2] + 1e-6; gx += stp) {
        var c = 1, h = 0;
        if (amp > .02) {
          h = relief(gx, gz) * amp;
          var hx = relief(gx + stp * 1.5, gz) * amp, hz = relief(gx, gz + stp * 1.5) * amp;
          var kc = Math.floor(h * 2.5), con = kc !== Math.floor(hx * 2.5) || kc !== Math.floor(hz * 2.5);
          var sl = (hx - h) - (hz - h);                              /* luz da esquerda: encosta virada p/ a luz clareia */
          c = con ? (kc % 2 === 0 ? 7 : 6) : sl < -.004 ? 4 : sl > .004 ? 2 : 3;
        } else if (flat > 0) {
          if (gz > st[0] && gz < st[1]) {
            c = 2; var mid = (st[0] + st[1]) / 2;
            if (Math.abs(gz - mid) < .12 && ((gx + 40) % 2.4) < 1.2 && flat > .6) c = 6;
          } else if (gz > st[0] - 1.4 && gz <= st[0]) c = (Math.floor(gx * 1.25) & 1) ? 3 : 4;
          else if (gz >= st[1] && gz < st[1] + 1) c = 3;
          else c = ((Math.floor(gx * .5) + Math.floor(gz * .5)) & 1) ? 1 : 2;
        }
        P(gx, h, gz, c, 0);
      }
      rect(L[0], L[1], L[2], L[3], 0, 5);
      if (sc.fountain && flat > .9) { var fo = sc.fountain; for (var a = 0; a < 28; a++) { var a0 = a / 28 * 6.283, a1 = (a + 1) / 28 * 6.283; line(fo[0] + Math.cos(a0) * fo[2], .05, fo[1] + Math.sin(a0) * fo[2], fo[0] + Math.cos(a1) * fo[2], .05, fo[1] + Math.sin(a1) * fo[2], 7); } line(fo[0], 0, fo[1], fo[0], .6, fo[1], 6); P(fo[0], .7, fo[1], 8, 1); }
      /* gabarito: contornos dos prédios desenhados no chão */
      if (mark > 0) sc.boxes.forEach(function (b, i) { if (b.y0 > .4) return; var r0 = clamp(mark * 1.6 - i * .06, 0, 1); if (r0 <= 0) return; line(b.x0, .02, b.z1, b.x1, .02, b.z1, 7, r0); line(b.x1, .02, b.z1, b.x1, .02, b.z0, 7, r0); line(b.x1, .02, b.z0, b.x0, .02, b.z0, 6, r0); line(b.x0, .02, b.z0, b.x0, .02, b.z1, 6, r0); });

      /* ---- estrutura (andar por andar) e fachadas (andar por andar) ---- */
      sc.boxes.forEach(function (b, bi) {
        var bp = clamp((strP - b.t0 * .7) / .45, 0, 1); if (bp <= 0) return;
        var fh = (b.y1 - b.y0) / b.fl, hs = b.y0 + fh * Math.ceil(bp * b.fl - 1e-6);
        var fp = clamp((facP - b.t0 * .6) / .5, 0, 1), hf = b.y0 + fh * Math.floor(fp * b.fl + 1e-6);
        if (strL && hs > hf + 1e-3) {
          var xs = cols(b.x0, b.x1, b.col), zs = cols(b.z0, b.z1, b.col);
          for (var a = 0; a < xs.length; a++) for (var c = 0; c < zs.length; c++) if (a === 0 || a === xs.length - 1 || c === 0 || c === zs.length - 1) line(xs[a], hf, zs[c], xs[a], hs, zs[c], strL);
          for (var k = 0; k <= b.fl; k++) { var y = b.y0 + fh * k; if (y > hs + 1e-3) break; if (y < hf - 1e-3) continue; rect(b.x0, b.z0, b.x1, b.z1, y, Math.abs(y - hs) < 1e-3 ? 8 : 5); }
        }
        if (hf > b.y0 + 1e-3) solid(b, bi, hf, lit, tick);
      });
      if (sc.dome && facP >= 1) dome(sc.dome);

      /* ---- antena e mastros com luz de sinalização ---- */
      if (facP >= 1) sc.lines.forEach(function (l) { line(l[0], l[1], l[2], l[3], l[4], l[5], 7); P(l[3], l[4] + .3, l[5], (tick & 1) ? 9 : 5, 1); });
      /* ---- grua: chega com a estrutura, sai quando as fachadas fecham ---- */
      var cr = s0 === 1 ? ease(p / .25) : s0 === 2 ? 1 - ease((p - .7) / .3) : 0;
      if (cr > 0 && sc.crane) {
        var mx = sc.crane[0], mz = sc.crane[1], mh = Math.round(sc.crane[2] * cr / 1.2) * 1.2, ja = (s0 === 1 ? p * 1.2 : 1.2 + p * .8), jl = 10, jx = Math.cos(ja), jz = Math.sin(ja);
        line(mx - .4, 0, mz, mx - .4, mh, mz, 7); line(mx + .4, 0, mz, mx + .4, mh, mz, 6);
        for (var zz = 0; zz + 1.2 <= mh + 1e-6; zz += 1.2) line(mx - .4, zz, mz, mx + .4, zz + 1.2, mz, 5);
        if (cr > .95) {
          line(mx, mh, mz, mx + jx * jl, mh, mz + jz * jl, 7); line(mx, mh + 1.2, mz, mx + jx * jl * .6, mh, mz + jz * jl * .6, 5);
          line(mx, mh, mz, mx - jx * 3.5, mh, mz - jz * 3.5, 7); line(mx, mh, mz, mx, mh + 1.2, mz, 7);
          var hx = mx + jx * jl * .7, hz = mz + jz * jl * .7, hy = mh - 2 - 3 * Math.abs(Math.sin(t * .9)); line(hx, mh, hz, hx, hy, hz, 5);
          solid(B(hx - .4, hz - .4, hx + .4, hz + .4, hy - .6, hy, 1, 0, 0), 70, hy, 0, 0, [6, 5, 4, 7, 7]);
        }
      }
      /* ---- operação: árvores, postes e carros ---- */
      if (s0 === 3) {
        var grow = hold ? 1 : ease(p / .4);
        sc.trees.forEach(function (tr, i) { if (grow * sc.trees.length < i + .5) return; line(tr[0], 0, tr[1], tr[0], .6, tr[1], 5); ball(tr[0], 1.25, tr[1], .72); });
        sc.lamps.forEach(function (lp) { line(lp[0], 0, lp[1], lp[0], 2, lp[1], 5); P(lp[0], 2.1, lp[1], lit > .3 ? 9 : 6, 1); });
        var span = (L[2] - L[0]) + 4, lanes = [st[0] + .8, st[1] - .8];
        for (var ci = 0; ci < 6; ci++) {
          if (!hold && p < ci * .08) continue;
          var dir = ci % 2 ? -1 : 1, off = hash(ci + 3) * span, x = L[0] - 2 + ((off + dir * t * 2.2) % span + span) % span, z = lanes[ci % 2];
          x = Math.round(x * s) / s; if (x < L[0] + .5 || x > L[2] - 2) continue;
          solid(B(x, z - .45, x + 1.5, z + .45, 0, .6, 1, 0, 0), 90 + ci, .6, 0, 0, [7, 6, 5, 8, 7]);
        }
      }

      /* ---- paleta → pixels → ampliação inteira ---- */
      for (var i = 0; i < idx.length; i++) px[i] = P32[idx[i]];
      lx.putImageData(img, 0, 0);
      ctx.imageSmoothingEnabled = false; ctx.fillStyle = '#000'; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.drawImage(low, Math.floor((cv.width - W * FD) / 2), Math.floor((cv.height - H * FD) / 2), W * FD, H * FD);

      /* ---- interface + card da etapa em destaque ---- */
      if (s0 !== curStep) {
        curStep = s0;
        btns.forEach(function (b2, k2) { var on = k2 === s0; b2.classList.toggle('is-on', on); b2.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        cards.forEach(function (c2, k2) { c2.classList.toggle('is-ob', k2 === s0); });
        if (cap) cap.textContent = caps[s0] || '';
      }
      if (rng && !rng.__drag) { rng.value = Math.round(Math.min(1, t / (NST * STEP)) * 1000); rng.style.setProperty('--p', (rng.value / 10) + '%'); }
    }

    function loop(now) {
      raf = 0; if (!vis || !playing) return;
      var dt = Math.min(.1, (now - (last || now)) / 1000); last = now;
      T += dt; if (T >= TOTAL) T = 0;
      draw(); raf = requestAnimationFrame(loop);
    }
    function start() { if (!raf && vis && playing) { last = 0; raf = requestAnimationFrame(loop); } }
    function setPlaying(v) {
      playing = v; if (play) { play.classList.toggle('is-paused', !v); play.setAttribute('aria-label', v ? 'Pausar animação' : 'Continuar animação'); var tx = play.querySelector('[data-ob-play-t]'); if (tx) tx.textContent = v ? 'Pausar' : 'Continuar'; }
      if (v) start();
    }
    btns.forEach(function (b, k) { b.addEventListener('click', function () { T = k * STEP + (RM ? STEP - .02 : 0); draw(); if (!RM) setPlaying(true); }); });
    if (play) { if (RM) play.hidden = true; play.addEventListener('click', function () { setPlaying(!playing); }); }
    if (rng) {
      rng.addEventListener('input', function () { rng.__drag = true; T = rng.value / 1000 * (NST * STEP - .02); rng.style.setProperty('--p', (rng.value / 10) + '%'); draw(); });
      rng.addEventListener('pointerdown', function () { rng.__wasPlaying = playing; setPlaying(false); });
      rng.addEventListener('change', function () { rng.__drag = false; if (rng.__wasPlaying && !RM) setPlaying(true); });
    }
    /* sincronizada com o card "Agente CHOSING© // em execução": cada etapa do agente constrói a sua fatia da obra
       (a etapa i de n leva a obra de i/n a (i+1)/n do total no tempo da etapa); a última segura o prédio pronto */
    var agent = sec && sec.querySelector('[data-console]');
    if (agent) {
      var FULL = NST * STEP - .02, seg = null;
      if (RM) T = FULL;
      else if (agent.hasAttribute('data-scroll')) {
        /* modo scroll: a obra segue o progresso da rolagem, com um leve amortecimento */
        var tgt = (agent.__p || 0) * FULL; T = tgt;
        agent.addEventListener('agent-progress', function (e) { tgt = e.detail.p * FULL; start(); });
        loop = function () {
          raf = 0; if (!vis) return;
          var d = tgt - T; T = Math.abs(d) < .01 ? tgt : T + d * .2;
          draw(); if (T !== tgt) raf = requestAnimationFrame(loop);
        };
        start = function () { if (!raf && vis) raf = requestAnimationFrame(loop); };
      } else {
        agent.addEventListener('agent-step', function (e) {
          var d = e.detail; seg = { a: d.i / d.n * FULL, b: (d.i + 1) / d.n * FULL, t0: performance.now(), ms: d.dur * 1000 };
          if (d.i === 0) T = 0;
          start();
        });
        loop = function (now) {
          raf = 0; if (!vis || !seg) return;
          var k = Math.min(1, (now - seg.t0) / seg.ms);
          T = Math.max(T, seg.a + (seg.b - seg.a) * k);
          draw(); if (k < 1) raf = requestAnimationFrame(loop);
        };
        start = function () { if (!raf && vis && seg) raf = requestAnimationFrame(loop); };
        /* o console já pintou a etapa 1 antes deste script: começa por ela */
        var n0 = agent.querySelectorAll('.st-step').length || 5;
        seg = { a: 0, b: FULL / n0, t0: performance.now(), ms: 3000 };
      }
    }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) start(); }, { rootMargin: '80px' }).observe(fig);
    if (window.ResizeObserver) new ResizeObserver(function () { size(); }).observe(cv); else addEventListener('resize', size);
    size();
    if (play) setPlaying(playing);
  }
  [].forEach.call(figs, Obra);
})();
