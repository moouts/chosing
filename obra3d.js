/* CHOSING© — "Obra": o prédio da seção 1 construído num plano 3D, no estilo do C do loader
   (luminância → Bayer 8×8 → quadrados iguais #F5F5F3 sobre preto, 1px de vão).
   4 etapas: Planta (desenho), Terreno (curvas de nível), Estrutura (pilares e lajes sobem), Operação (fachadas, luzes, carros).
   Render próprio em canvas 2D: chão por raio-por-célula, faces e linhas amostradas em pontos com z-buffer por célula.
   Roda só quando visível; sem movimento (prefers-reduced-motion) mostra o fim de cada etapa, sem autoplay. */
(function () {
  var figs = document.querySelectorAll('[data-obra]'); if (!figs.length) return;
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var B8 = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
  var BAY = new Float32Array(64); for (var q = 0; q < 64; q++) BAY[q] = (B8[q] + .5) / 64;
  var STEP = 4.6, HOLD = 1.4, NST = 4, TOTAL = NST * STEP + HOLD;
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function ease(x) { x = clamp(x, 0, 1); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hash(n) { n = Math.sin(n * 127.1 + 311.7) * 43758.5453; return n - Math.floor(n); }

  /* ---------- cenas (unidades de mundo; y para cima). Cada caixa: x0,z0,x1,z1,y0,y1, andares, janelas, ordem de obra ---------- */
  function B(x0, z0, x1, z1, y0, y1, fl, win, t0, o) { o = o || {}; return { x0: x0, z0: z0, x1: x1, z1: z1, y0: y0, y1: y1, fl: fl, win: win, t0: t0, lm: o.lm || 1, wl: o.wl || 1, ww: o.ww || .55, col: o.col === undefined ? 2.4 : o.col, bg: !!o.bg }; }
  var SCENES = {
    empresas: {
      lot: [-15, -9, 15, 6], street: [6.2, 9.4], cx: 0,
      cam: [null, null, [34, 20, 58, 8.5, .45], [40, 18, 60, 8.5, .45]],
      boxes: [
        B(-11, -3, -4, 3.5, 0, 3, 2, 1, 0),            /* pódio da torre */
        B(-10, -2, -5, 2.5, 3, 16, 10, 1, .1, { col: 2.5 }),   /* torre */
        B(-9.2, -1.2, -5.8, 1.7, 16, 17.4, 1, 0, .55),  /* coroa */
        B(-1.5, -4, 6, 3, 0, 6, 4, 1, .15, { ww: .5 }), /* prédio médio */
        B(0, -2.6, 1.8, -.8, 6, 6.9, 1, 0, .6, { lm: .8 }),
        B(3, -2.8, 4.6, -1.4, 6, 7.2, 1, 0, .62, { lm: .8 }),
        B(8, -5.5, 13.5, .5, 0, 2.6, 2, 1, .25),         /* baixo à direita */
        B(9.5, -3.6, 12, -1.4, 2.6, 3.8, 1, 0, .7, { lm: .8 }),
        /* cidade ao fundo (só na operação) */
        B(-14, -14, -10, -10, 0, 11, 8, 1, 0, { bg: 1, lm: .3 }), B(-8, -15, -3, -11, 0, 8, 6, 1, 0, { bg: 1, lm: .3 }),
        B(-1, -16, 3, -12, 0, 13, 9, 1, 0, { bg: 1, lm: .3 }), B(5, -15, 9, -11, 0, 9, 6, 1, 0, { bg: 1, lm: .3 }),
        B(11, -14, 15, -10, 0, 12, 8, 1, 0, { bg: 1, lm: .3 })
      ],
      lines: function (L, s) { /* antena da torre */ L(-7.5, 17.4, .25, -7.5, 20.5, .25); },
      crane: [-13.5, 0, 19, 4.5],
      trees: [[-12, 5], [-8, 5], [-3, 5], [2, 5], [7, 5], [11.5, 5]]
    },
    governo: {
      lot: [-15, -10, 15, 7], street: [7.2, 10.4], cx: 0,
      boxes: [
        B(-10, -3.5, 4, 2.5, 0, 4.8, 3, 1, 0, { wl: 1.5, ww: .38 }),   /* palácio */
        B(-9.4, -3, 3.4, 2, 4.8, 5.4, 1, 0, .45, { lm: .85 }),           /* platibanda */
        B(-6.2, 2.5, .2, 4.4, 4.2, 5.2, 1, 0, .5),                       /* frontão */
        B(-6.6, 4.4, .6, 5.2, 0, .35, 1, 0, .05, { lm: .9 }),             /* escadaria */
        B(-6.9, 5.2, .9, 5.9, 0, .18, 1, 0, .05, { lm: .9 }),
        B(4.5, -8, 9.5, -3, 0, 11, 7, 1, .15, { ww: .5 }),               /* torre */
        B(5.2, -7.3, 8.8, -3.7, 11, 12.2, 1, 0, .5),                     /* tambor */
        B(5.6, -6.9, 8.4, -4.1, 12.2, 13, 1, 0, .58, { lm: .9 }),         /* cúpula em degraus */
        B(6, -6.5, 8, -4.5, 13, 13.6, 1, 0, .64, { lm: .9 }),
        B(6.5, -6, 7.5, -5, 13.6, 14, 1, 0, .7, { lm: .9 }),
        B(9, .5, 13.5, 5, 0, 2.2, 2, 1, .3),                               /* anexo */
        B(10.3, 1.8, 12.2, 3.7, 2.2, 3, 1, 0, .7, { lm: .8 }),
        B(-15, -16, -10, -12, 0, 10, 7, 1, 0, { bg: 1, lm: .3 }), B(-8, -17, -3, -13, 0, 12, 8, 1, 0, { bg: 1, lm: .3 }),
        B(-1, -17, 3, -13, 0, 9, 6, 1, 0, { bg: 1, lm: .3 }), B(11, -15, 15, -11, 0, 13, 9, 1, 0, { bg: 1, lm: .3 })
      ],
      cols: { x0: -5.9, x1: -.1, n: 8, z: 3.6, h: 4.2, w: .42 },
      lines: function (L, s) { L(7, 14, -5.5, 7, 16.5, -5.5); /* mastro */ L(-13, 0, 5.4, -13, 6, 5.4); },
      fountain: [-11.5, 3.2, 1.6],
      crane: [12.5, -7.5, 13.5, -4.5],
      trees: [[-14, 5.8], [-9, 6.4], [2.5, 6.4], [6.5, 6.4], [13.5, 6.4]]
    }
  };
  /* colunata do palácio vira caixas finas */
  (function () { var c = SCENES.governo.cols; for (var i = 0; i < c.n; i++) { var x = lerp(c.x0, c.x1, i / (c.n - 1)); SCENES.governo.boxes.push(B(x - c.w / 2, c.z - c.w / 2, x + c.w / 2, c.z + c.w / 2, .35, c.h, 1, 0, .4 + i * .015, { col: 0 })); } })();

  /* câmera por etapa: yaw, pitch, distância, alvo y */
  var CAM = [[-8, 84, 40, 0, .5], [32, 30, 42, 1.5, .48], [36, 22, 46, 6, .4], [42, 20, 47, 6, .4]];

  function Obra(fig) {
    var sc = SCENES[fig.getAttribute('data-obra')] || SCENES.empresas;
    var cv = fig.querySelector('.ob__cv'), ctx = cv.getContext('2d', { alpha: false });
    var btns = [].slice.call(fig.querySelectorAll('[data-ob-step]')), play = fig.querySelector('[data-ob-play]'), rng = fig.querySelector('[data-ob-range]'), cap = fig.querySelector('[data-ob-cap]');
    var caps = btns.map(function (b) { return b.getAttribute('data-cap'); });
    var gw = 0, gh = 0, cell = 4, D = 1, cd = 4, gap = 1, img = null, px = null, lum = null, zb = null, W = 0, H = 0;
    var T = RM ? NST * STEP - .05 : 0, playing = !RM, vis = false, raf = 0, last = 0, curStep = -1;
    var C = [0, 0, 0], R = [0, 0, 0], U = [0, 0, 0], F = [0, 0, 0], f = 1, ccx = 0, ccy = 0;

    function size() {
      var r = cv.getBoundingClientRect(); if (r.width < 2) return;
      D = Math.min(window.devicePixelRatio || 1, 2); cell = r.width < 700 ? 3 : 4;
      cd = Math.max(2, Math.round(cell * D)); gap = cd > 2 ? Math.max(1, Math.round(D * .75)) : 0;
      gw = Math.floor(r.width / cell); gh = Math.floor(r.height / cell);
      W = gw * cd; H = gh * cd; cv.width = W; cv.height = H;
      img = ctx.createImageData(W, H); px = new Uint32Array(img.data.buffer);
      lum = new Float32Array(gw * gh); zb = new Float32Array(gw * gh);
      draw();
    }

    function cam(i) { return (sc.cam && sc.cam[i]) || CAM[i]; }
    function camera(t) {
      var s = Math.min(NST - 1, Math.floor(t / STEP)), p = (t - s * STEP) / STEP, a = cam(Math.max(0, s - 1)), b = cam(s);
      var k = s === 0 ? 1 : ease(p / .4);
      var yaw = lerp(a[0], b[0], k), pit = lerp(a[1], b[1], k), dist = lerp(a[2], b[2], k), ty = lerp(a[3], b[3], k); var cyk = lerp(a[4], b[4], k);
      if (s === 3) yaw += 14 * ease(p);
      if (t > NST * STEP) yaw += 14;
      var asp = gw / Math.max(1, gh); dist *= Math.max(1, 1.2 / asp);
      yaw *= Math.PI / 180; pit *= Math.PI / 180;
      var tx = sc.cx, tz = -1;
      C[0] = tx + dist * Math.cos(pit) * Math.sin(yaw); C[1] = ty + dist * Math.sin(pit); C[2] = tz + dist * Math.cos(pit) * Math.cos(yaw);
      F[0] = tx - C[0]; F[1] = ty - C[1]; F[2] = tz - C[2]; var l = Math.hypot(F[0], F[1], F[2]); F[0] /= l; F[1] /= l; F[2] /= l;
      R[0] = -F[2]; R[1] = 0; R[2] = F[0]; l = Math.hypot(R[0], R[2]); R[0] /= l; R[2] /= l;
      U[0] = R[1] * F[2] - R[2] * F[1]; U[1] = R[2] * F[0] - R[0] * F[2]; U[2] = R[0] * F[1] - R[1] * F[0];
      f = gh * 1.75; ccx = gw / 2; ccy = gh * cyk;
    }

    /* escreve um ponto no z-buffer; bias > 0 deixa linhas passarem por cima de faces coplanares */
    function pt(x, y, z, L, bias) {
      var dx = x - C[0], dy = y - C[1], dz = z - C[2], zc = dx * F[0] + dy * F[1] + dz * F[2]; if (zc < .5) return;
      var sx = (ccx + f * (dx * R[0] + dy * R[1] + dz * R[2]) / zc) | 0, sy = (ccy - f * (dx * U[0] + dy * U[1] + dz * U[2]) / zc) | 0;
      if (sx < 0 || sy < 0 || sx >= gw || sy >= gh) return;
      var i = sy * gw + sx; if (zc - bias < zb[i]) { zb[i] = zc; lum[i] = L; }
    }
    function scr(x, y, z, o) {
      var dx = x - C[0], dy = y - C[1], dz = z - C[2], zc = Math.max(.5, dx * F[0] + dy * F[1] + dz * F[2]);
      o[0] = ccx + f * (dx * R[0] + dy * R[1] + dz * R[2]) / zc; o[1] = ccy - f * (dx * U[0] + dy * U[1] + dz * U[2]) / zc;
    }
    var o1 = [0, 0], o2 = [0, 0];
    function line(ax, ay, az, bx, by, bz, L, r) {
      if (r === undefined) r = 1; if (r <= 0 || L <= 0) return;
      bx = ax + (bx - ax) * r; by = ay + (by - ay) * r; bz = az + (bz - az) * r;
      scr(ax, ay, az, o1); scr(bx, by, bz, o2);
      var n = Math.min(900, Math.ceil(Math.max(Math.abs(o2[0] - o1[0]), Math.abs(o2[1] - o1[1])) * 1.3) + 1);
      for (var i = 0; i <= n; i++) { var t = i / n; pt(ax + (bx - ax) * t, ay + (by - ay) * t, az + (bz - az) * t, L, .35); }
    }
    /* face: origem P, vetores u e v; shade(fu, fv) devolve a luminância */
    function face(px0, py0, pz0, ux, uy, uz, vx, vy, vz, nx, ny, nz, shade) {
      var cx = px0 + (ux + vx) / 2, cy = py0 + (uy + vy) / 2, cz = pz0 + (uz + vz) / 2;
      if ((C[0] - cx) * nx + (C[1] - cy) * ny + (C[2] - cz) * nz <= 0) return;
      scr(px0, py0, pz0, o1); scr(px0 + ux, py0 + uy, pz0 + uz, o2);
      var nu = Math.min(700, Math.ceil(Math.hypot(o2[0] - o1[0], o2[1] - o1[1]) * 1.5) + 1);
      scr(px0 + vx, py0 + vy, pz0 + vz, o2);
      var nv = Math.min(700, Math.ceil(Math.hypot(o2[0] - o1[0], o2[1] - o1[1]) * 1.5) + 1);
      for (var j = 0; j <= nv; j++) { var fv = j / nv; for (var i = 0; i <= nu; i++) { var fu = i / nu; pt(px0 + ux * fu + vx * fv, py0 + uy * fu + vy * fv, pz0 + uz * fu + vz * fv, shade(fu, fv), 0); } }
    }

    function draw() {
      if (!gw) return;
      var t = T, s = Math.min(NST - 1, Math.floor(t / STEP)), p = clamp((t - s * STEP) / STEP, 0, 1), hold = t > NST * STEP;
      camera(t);
      var fadeOut = hold ? 1 - clamp((t - NST * STEP - (HOLD - .5)) / .5, 0, 1) : 1;
      zb.fill(1e9); lum.fill(0);
      /* etapas em 0..1 */
      var e0 = s > 0 ? 1 : p, e1 = s > 1 ? 1 : s === 1 ? p : 0, e2 = s > 2 ? 1 : s === 2 ? p : 0, e3 = s === 3 ? p : hold ? 1 : 0;
      var amp = s === 1 ? 2.3 * ease(p / .55) : s === 2 ? 2.3 * (1 - ease(p / .28)) : 0;
      var lot = sc.lot, st = sc.street;

      /* ---- chão: um raio por célula até y=0 ---- */
      var bp = s <= 1 ? 1 : s === 2 ? 1 - ease(p / .4) : 0;   /* quadriculado de projeto */
      var city = s === 3 ? ease(p / .5) : hold ? 1 : 0;
      for (var j = 0; j < gh; j++) {
        var b = (ccy - (j + .5)) / f;
        for (var i = 0; i < gw; i++) {
          var a = (i + .5 - ccx) / f, dx = F[0] + R[0] * a + U[0] * b, dy = F[1] + R[1] * a + U[1] * b, dz = F[2] + R[2] * a + U[2] * b;
          if (dy >= -1e-4) continue;
          var tt = -C[1] / dy, gx = C[0] + dx * tt, gz = C[2] + dz * tt, rr = Math.hypot(gx - sc.cx, (gz + 1) * 1.2);
          if (rr > 30) continue;
          var fall = 1 - clamp((rr - 18) / 12, 0, 1), L = .055 * fall;
          var gl = Math.min(Math.abs(gx / 2 - Math.round(gx / 2)), Math.abs(gz / 2 - Math.round(gz / 2))) * 2;
          if (gl < .06 * (tt / 40)) L = Math.max(L, .2 * bp * fall);
          if (city > 0) {
            if (gz > st[0] && gz < st[1]) { L = Math.max(L, .1 * city * fall); var mid = (st[0] + st[1]) / 2; if (Math.abs(gz - mid) < .09 && ((gx + 40) % 2) < 1.1) L = .85 * city * fall; }
            else if (gz > st[0] - 1.3 && gz <= st[0]) L = Math.max(L, .2 * city * fall);
          }
          var k = j * gw + i; zb[k] = tt; lum[k] = L;
        }
      }

      /* ---- terreno: nuvem de pontos com curvas de nível ---- */
      if (amp > .02) {
        var step = Math.max(.07, 36 / gw);
        for (var gz2 = lot[1]; gz2 <= lot[3]; gz2 += step) for (var gx2 = lot[0]; gx2 <= lot[2]; gx2 += step) {
          var h = amp * (Math.sin(gx2 * .33 + 1.2) * Math.cos(gz2 * .41 - .4) * .8 + Math.sin(gx2 * .9 - gz2 * .55) * .28 + Math.exp(-((gx2 + 7) * (gx2 + 7) + gz2 * gz2) / 18) * 1.1 + Math.exp(-((gx2 - 9) * (gx2 - 9) + (gz2 + 4) * (gz2 + 4)) / 10) * .8) / 2;
          var edge = Math.min(gx2 - lot[0], lot[2] - gx2, gz2 - lot[1], lot[3] - gz2); h *= clamp(edge / 3, 0, 1);
          var cl = Math.abs((h * 3.2) - Math.round(h * 3.2));
          pt(gx2, h + .02, gz2, cl < .09 ? .95 : .1, 0);
        }
      }

      /* ---- planta: contornos desenhados em sequência ---- */
      var plan = s === 0 ? ease(p / .85) : 1, planL = s <= 1 ? (s === 1 ? 1 - .5 * ease(p) : 1) : s === 2 ? .5 * (1 - ease(p / .3)) : 0;
      if (planL > 0) {
        var segs = [];
        function seg(ax, az, bx, bz) { segs.push([ax, az, bx, bz]); }
        seg(lot[0], lot[1], lot[2], lot[1]); seg(lot[2], lot[1], lot[2], lot[3]); seg(lot[2], lot[3], lot[0], lot[3]); seg(lot[0], lot[3], lot[0], lot[1]);
        seg(lot[0] - 3, st[0], lot[2] + 3, st[0]); seg(lot[0] - 3, st[1], lot[2] + 3, st[1]);
        sc.boxes.forEach(function (bx) { if (bx.bg) return; seg(bx.x0, bx.z0, bx.x1, bx.z0); seg(bx.x1, bx.z0, bx.x1, bx.z1); seg(bx.x1, bx.z1, bx.x0, bx.z1); seg(bx.x0, bx.z1, bx.x0, bx.z0); });
        /* cotas */
        seg(lot[0], lot[3] + 1.2, lot[2], lot[3] + 1.2); seg(lot[2] + 1.2, lot[1], lot[2] + 1.2, lot[3]);
        var tot = segs.length;
        for (var n = 0; n < tot; n++) {
          var r0 = clamp(plan * tot * 1.25 - n * 1.0, 0, 1); if (r0 <= 0) continue;
          var sg = segs[n], yy = amp > .02 ? .05 : .03;
          line(sg[0], yy, sg[1], sg[2], yy, sg[3], .95 * planL, ease(r0));
        }
        if (sc.fountain && plan > .6) { var fo = sc.fountain; for (var c = 0; c < 24; c++) { var a0 = c / 24 * 6.283, a1 = (c + 1) / 24 * 6.283; line(fo[0] + Math.cos(a0) * fo[2], .03, fo[1] + Math.sin(a0) * fo[2], fo[0] + Math.cos(a1) * fo[2], .03, fo[1] + Math.sin(a1) * fo[2], .9 * planL); } }
      }

      /* ---- estrutura (pilares + lajes) e fachadas ---- */
      var sp = s === 2 ? clamp((p - .22) / .78, 0, 1) : s > 2 || hold ? 1 : 0;      /* subida da estrutura */
      var fp = s === 3 ? clamp(p / .7, 0, 1) : hold ? 1 : 0;                         /* fechamento das fachadas */
      var lit = s === 3 ? clamp((p - .35) / .5, 0, 1) : hold ? 1 : 0;
      var strL = s === 2 ? 1 : s === 3 ? 1 - ease(p / .8) : 0;
      var tick = Math.floor(t * 1.4);
      sc.boxes.forEach(function (bx, bi) {
        if (bx.bg) {
          if (city <= 0) return;
          drawSolid(bx, bi, bx.y1, city, 0, 0);
          return;
        }
        var bpz = clamp((sp - bx.t0 * .75) / .45, 0, 1); if (bpz <= 0) return;
        var hs = bx.y0 + (bx.y1 - bx.y0) * ease(bpz);
        if (strL > 0) {
          var L = .9 * strL, xs = cols(bx.x0, bx.x1, bx.col), zs = cols(bx.z0, bx.z1, bx.col);
          for (var a = 0; a < xs.length; a++) for (var c = 0; c < zs.length; c++) if (a === 0 || a === xs.length - 1 || c === 0 || c === zs.length - 1) line(xs[a], bx.y0, zs[c], xs[a], hs, zs[c], L);
          var fh = (bx.y1 - bx.y0) / bx.fl;
          for (var k = 0; k <= bx.fl; k++) { var y = bx.y0 + fh * k; if (y > hs + 1e-3) break; rect(bx.x0, bx.z0, bx.x1, bx.z1, y, L * (k === 0 ? 1 : .8)); }
        }
        var fpz = clamp((fp - bx.t0 * .6) / .5, 0, 1);
        if (fpz > 0) drawSolid(bx, bi, bx.y0 + (bx.y1 - bx.y0) * ease(fpz), 1, lit, tick);
      });
      function cols(a, b, step) { if (!step) return [a, b]; var n = Math.max(1, Math.round((b - a) / step)), r = []; for (var i = 0; i <= n; i++) r.push(lerp(a, b, i / n)); return r; }
      function rect(x0, z0, x1, z1, y, L) { line(x0, y, z0, x1, y, z0, L); line(x1, y, z0, x1, y, z1, L); line(x1, y, z1, x0, y, z1, L); line(x0, y, z1, x0, y, z0, L); }
      function drawSolid(bx, bi, hTop, m, litK, tk) {
        var h = hTop - bx.y0; if (h <= .01) return;
        var lm = bx.lm * m, ww = bx.ww, fl = bx.fl, fh = (bx.y1 - bx.y0) / fl;
        function side(base, len, nseed) {
          return function (fu, fv) {
            if (!bx.win) return base;
            var y = fv * h, fi = Math.floor(y / fh), fr = y / fh - fi; if (fi >= fl) return base;
            var wc = Math.max(1, Math.round(len / (1.1 * bx.wl))), u = fu * wc, ui = Math.floor(u), uf = u - ui;
            if (fr > .28 && fr < .78 && Math.abs(uf - .5) < ww / 2) {
              var id = nseed * 997 + fi * 53 + ui, on = hash(id) < .55 * litK || (litK > .5 && hash(id + tk * 7.1) < .05);
              return on ? .95 * m : .04;
            }
            return base;
          };
        }
        var dx = bx.x1 - bx.x0, dz = bx.z1 - bx.z0;
        face(bx.x0, bx.y0, bx.z1, dx, 0, 0, 0, h, 0, 0, 0, 1, side(.34 * lm, dx, bi * 4 + 1));          /* frente (+z) */
        face(bx.x1, bx.y0, bx.z1, 0, 0, -dz, 0, h, 0, 1, 0, 0, side(.17 * lm, dz, bi * 4 + 2));         /* direita (+x) */
        face(bx.x1, bx.y0, bx.z0, -dx, 0, 0, 0, h, 0, 0, 0, -1, side(.2 * lm, dx, bi * 4 + 3));         /* fundo */
        face(bx.x0, bx.y0, bx.z0, 0, 0, dz, 0, h, 0, -1, 0, 0, side(.28 * lm, dz, bi * 4 + 4));         /* esquerda */
        var top = hTop, tl = .5 * lm;
        face(bx.x0, top, bx.z1, dx, 0, 0, 0, 0, -dz, 0, 1, 0, function () { return tl; });
        var eL = .9 * m * (bx.bg ? .45 : 1); rect(bx.x0, bx.z0, bx.x1, bx.z1, top, eL);
        line(bx.x0, bx.y0, bx.z1, bx.x0, top, bx.z1, eL); line(bx.x1, bx.y0, bx.z1, bx.x1, top, bx.z1, eL);
        line(bx.x1, bx.y0, bx.z0, bx.x1, top, bx.z0, eL); line(bx.x0, bx.y0, bx.z0, bx.x0, top, bx.z0, eL);
      }

      /* ---- extras ---- */
      if (fp > .9 || hold) sc.lines(function (ax, ay, az, bx2, by, bz) { line(ax, ay, az, bx2, by, bz, .95); });
      /* grua: sobe com a estrutura, sai na operação */
      var crL = s === 2 ? ease(p / .25) : s === 3 ? 1 - ease(p / .45) : 0;
      if (crL > 0 && sc.crane) {
        var cr = sc.crane, mx = cr[0], mz = cr[1], mh = cr[2] * (s === 2 ? ease(p / .35) : 1), ja = .6 + (s === 2 ? p * 1.3 : 1.3) + (s === 3 ? p * .4 : 0), jl = 11;
        line(mx - .35, 0, mz, mx - .35, mh, mz, crL); line(mx + .35, 0, mz, mx + .35, mh, mz, crL);
        for (var zz = 0; zz < mh - 1; zz += 1.2) line(mx - .35, zz, mz, mx + .35, zz + 1.2, mz, .6 * crL);
        var jx = Math.cos(ja), jz = -Math.sin(ja);
        line(mx, mh, mz, mx + jx * jl, mh, mz + jz * jl, crL); line(mx, mh + 1.2, mz, mx + jx * jl * .6, mh, mz + jz * jl * .6, .7 * crL);
        line(mx, mh, mz, mx - jx * 3.5, mh, mz - jz * 3.5, crL); line(mx, mh, mz, mx, mh + 1.2, mz, crL);
        var hx = mx + jx * jl * .7, hz = mz + jz * jl * .7; line(hx, mh, hz, hx, mh * .55, hz, .6 * crL);
      }
      /* árvores e carros na operação */
      if (city > 0) {
        sc.trees.forEach(function (tr) { var tb = B(tr[0] - .45, tr[1] - .45, tr[0] + .45, tr[1] + .45, .5, 1.5, 1, 0, 0, { lm: .9 }); drawSolid(tb, 90, 1.5 * 1, city * .7, 0, 0); line(tr[0], 0, tr[1], tr[0], .5, tr[1], .7 * city); });
        var lane = [st[0] + .8, st[1] - .8], span = (lot[2] - lot[0]) + 12;
        for (var cI = 0; cI < 5; cI++) {
          var dir = cI % 2 ? -1 : 1, off = hash(cI + 3) * span, x = lot[0] - 6 + ((off + dir * t * 2.6) % span + span) % span, z = lane[cI % 2];
          drawSolid(B(x - .8, z - .4, x + .8, z + .4, 0, .55, 1, 0, 0, { lm: 1.4 }), 80 + cI, .55, city, 0, 0);
        }
      }

      /* ---- dither → quadrados ---- */
      px.fill(0xFF000000);
      var FG = 0xFFF3F5F5, sq = cd - gap;
      for (var jy = 0; jy < gh; jy++) {
        var rowB = (jy & 7) * 8;
        for (var ix = 0; ix < gw; ix++) {
          var Lc = lum[jy * gw + ix] * fadeOut; if (Lc <= BAY[rowB + (ix & 7)]) continue;
          var p0 = jy * cd * W + ix * cd;
          for (var yy2 = 0; yy2 < sq; yy2++) px.fill(FG, p0 + yy2 * W, p0 + yy2 * W + sq);
        }
      }
      ctx.putImageData(img, 0, 0);

      /* ---- interface ---- */
      var si = hold ? NST - 1 : s;
      if (si !== curStep) {
        curStep = si;
        btns.forEach(function (b2, k2) { var on = k2 === si; b2.classList.toggle('is-on', on); b2.setAttribute('aria-pressed', on ? 'true' : 'false'); });
        if (cap) cap.textContent = caps[si] || '';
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
    btns.forEach(function (b, k) { b.addEventListener('click', function () { T = k * STEP + (RM ? STEP - .05 : 0); draw(); if (!RM) setPlaying(true); }); });
    if (play) { if (RM) { play.hidden = true; } play.addEventListener('click', function () { setPlaying(!playing); }); }
    if (rng) {
      rng.addEventListener('input', function () { rng.__drag = true; T = rng.value / 1000 * (NST * STEP - .05); rng.style.setProperty('--p', (rng.value / 10) + '%'); draw(); });
      rng.addEventListener('pointerdown', function () { rng.__wasPlaying = playing; setPlaying(false); });
      rng.addEventListener('change', function () { rng.__drag = false; if (rng.__wasPlaying && !RM) setPlaying(true); });
    }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) start(); }, { rootMargin: '80px' }).observe(fig);
    if (window.ResizeObserver) new ResizeObserver(function () { size(); }).observe(cv); else addEventListener('resize', size);
    size();
    if (play) setPlaying(playing);
  }
  [].forEach.call(figs, Obra);
})();
