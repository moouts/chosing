/* CHOSING© — login: "terreno de dados" em VOLUME EM PIXEL (pixel art isométrica 2:1, paleta de 7 cinzas) + camada cartográfica em vetor de 1 px.
   48 × 48 setores (meio tile = 16×8 px em 1×), alturas 0/1/2/4/8 × 8 px por mapa de densidade com semente fixa, janelas em motivo,
   3 vias como faixas de piso #111. Render 1× uma vez (requestIdleCallback), ampliado só por fator inteiro (px de dispositivo).
   Varredura e pisca só recompõem pixels já calculados. Motor: assets/px-iso.js. */
(function (G) {
  var X = G.PXI, P = '#F5F5F3', NS = 48, SZ = .5, LV = [0, 1, 2, 4, 8];
  function rng(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
  function field() {
    var r = rng(4807), C = [[15, 17, 8.5, 1], [32, 27, 7, .9], [21, 37, 5.5, .75]], n = [], i, j;
    for (i = 0; i < (NS + 1) * (NS + 1); i++) n.push(r());
    var sm = function (i, j) { var a = 0, c = 0; for (var b = -1; b <= 1; b++) for (var d = -1; d <= 1; d++) { var x = i + b, y = j + d; if (x < 0 || y < 0 || x > NS || y > NS) continue; a += n[y * (NS + 1) + x]; c++; } return a / c; };
    var F = [];
    for (j = 0; j < NS; j++) for (i = 0; i < NS; i++) { var v = 0; C.forEach(function (c) { v += c[3] * Math.exp(-((i - c[0]) * (i - c[0]) + (j - c[1]) * (j - c[1])) / (2 * c[2] * c[2])); }); v = v * .95 + (sm(i, j) - .5) * .32 + (n[j * (NS + 1) + i] - .5) * .05; F.push(Math.max(0, Math.min(1, v))); }
    return F;
  }
  function level(v) { return v < .2 ? 0 : v < .36 ? 1 : v < .52 ? 2 : v < .68 ? 3 : 4; }
  var VIA = function (i, j) { return i === 13 || j === 29 || i === 35; };
  var MODEL = null;
  function model() {
    if (MODEL) return MODEL;
    var F = field(), best = -1, nodes = [], i, j;
    for (j = 0; j < NS; j++) for (i = 0; i < NS; i++) { var q = j * NS + i; if (!VIA(i, j) && F[q] > best) { best = F[q]; nodes[0] = [i, j]; } }
    var far = function (a, b) { return Math.abs(a[0] - b[0]) + Math.abs(a[1] - b[1]); }, rank = [];
    for (j = 2; j < NS - 2; j++) for (i = 2; i < NS - 2; i++) if (!VIA(i, j) && level(F[j * NS + i]) >= 3) rank.push([i, j, F[j * NS + i]]);
    rank.sort(function (a, b) { return b[2] - a[2]; });
    for (var k = 0; k < rank.length && nodes.length < 3; k++) if (nodes.every(function (n) { return far(n, rank[k]) > 12; })) nodes.push(rank[k]);
    return (MODEL = { F: F, nodes: nodes });
  }
  /* geometria fixa (independe dos setores escondidos): origem e tamanho em 1× */
  var GW = NS * SZ * 16, OX = GW + 2, OY = 9 * 8 + 3, W1 = 2 * GW + 5, H1 = NS * SZ * 16 + OY + 3;
  /* cena 1×; o.hide(i,j) = setor só como piso; o.lit = janelas acesas */
  function scene(o) {
    o = o || {}; var M = model(), it = [], sec = [0], node = 0, n0 = M.nodes[0], i, j;
    var win = X.MOTIF.win(o.lit ? function () { return true; } : null);
    for (j = 0; j < NS; j++) for (i = 0; i < NS; i++) {
      if (VIA(i, j) || (o.hide && o.hide(i, j))) continue;
      var isN = i === n0[0] && j === n0[1], L = LV[level(M.F[j * NS + i])], h = isN ? 9 : L;
      if (!h) it.push(X.box(i * SZ + .0625, j * SZ + .0625, 0, SZ - .125, SZ - .125, .25, { shadow: false, tone: [3, 2, 1] }));
      else it.push(X.box(i * SZ, j * SZ, 0, SZ, SZ, h, { shadow: false, motif: h >= 2 && !isN ? win : null }));
      sec.push(i); if (isN) node = it.length;
    }
    var r = X.render({ items: it, shadow: false, floor: { x: 0, y: 0, w: NS * SZ, d: NS * SZ }, ox: OX, oy: OY, w: W1, h: H1 });
    r.sec = sec; r.node = node; r.M = M; return r;
  }
  G.LoginTerrain = { scene: scene, model: model, NS: NS, SZ: SZ, geom: { OX: OX, OY: OY, W1: W1, H1: H1 } };
  if (typeof document === 'undefined') return;

  /* ---------- DOM ---------- */
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.getElementById('lt'); if (!root) return;
  var cv = root.querySelector('.lt__cv'), svg = root.querySelector('.lt__svg'), po = root.querySelector('.lt__po');
  var RGB = X.PAL.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; });
  var S = null, timers = [], raf = 0, hidden = false;
  function layout() {
    var W = innerWidth, H = innerHeight, mob = W < 768, tab = W >= 768 && W < 1024, d = Math.min(2, devicePixelRatio || 1);
    var target = mob ? W * 1.5 : tab ? W * 1.25 : W * 1.15, F = Math.max(1, Math.round(target * d / W1));
    var cx = mob ? W * .5 : tab ? W * .5 : W * .74, cy = mob ? H * .19 : H * .5;
    var X0 = Math.round(cx * d - W1 * F / 2), Y0 = Math.round(cy * d - (OY + GW / 2) * F);
    return { W: W, H: H, mob: mob, tab: tab, d: d, F: F, X0: X0, Y0: Y0 };
  }
  function scr(sx, sy, Lo) { return [(Lo.X0 + (sx + OX) * Lo.F) / Lo.d, (Lo.Y0 + (sy + OY) * Lo.F) / Lo.d]; }
  function pt(x, y, z) { var p = X.proj([x * SZ, y * SZ, z || 0]); return scr(p[0], p[1], S.Lo); }
  function build() {
    var Lo = layout(), pan = document.querySelector('.lg__card'), pr = pan ? pan.getBoundingClientRect() : null, R = 120;
    var hide = pr ? function (i, j) { var p = X.proj([(i + .5) * SZ, (j + .5) * SZ, 0]), c = scr(p[0], p[1], Lo), dx = Math.max(pr.left - c[0], 0, c[0] - pr.right), dy = Math.max(pr.top - c[1], 0, c[1] - pr.bottom); return dx * dx + dy * dy < R * R; } : null;
    var r = scene({ hide: hide }), rl = scene({ hide: hide, lit: true });
    var N = r.w * r.h, base = new Uint8ClampedArray(N * 4), col = {}, nodePx = [];
    for (var i = 0; i < N; i++) {
      var p = r.px[i], q = i * 4; if (p !== 255) { base[q] = RGB[p][0]; base[q + 1] = RGB[p][1]; base[q + 2] = RGB[p][2]; base[q + 3] = 255; }
      var g = r.oid[i]; if (g > 0) { if (rl.px[i] !== p) { var s = r.sec[g]; (col[s] = col[s] || []).push(i); } if (g === r.node && p !== 0) nodePx.push(i); }
    }
    var c1 = document.createElement('canvas'); c1.width = r.w; c1.height = r.h; var x1 = c1.getContext('2d'), img = x1.createImageData(r.w, r.h);
    cv.width = Math.round(Lo.W * Lo.d); cv.height = Math.round(Lo.H * Lo.d); cv.style.width = cv.width / Lo.d + 'px'; cv.style.height = cv.height / Lo.d + 'px';
    S = { Lo: Lo, r: r, base: base, col: col, nodePx: nodePx, c1: c1, x1: x1, img: img, sweep: -1, blink: 0, ctx: cv.getContext('2d'), pan: pr, M: r.M };
    carto();
  }
  var SHIFT = { 5: 6, 3: 5, 2: 3, 1: 2 };
  function draw(block) {
    var d = S.img.data, r = S.r; d.set(S.base);
    if (S.sweep >= 0) for (var s = Math.floor(S.sweep); s < S.sweep + 3; s++) (S.col[s] || []).forEach(function (i) { var q = i * 4; d[q] = d[q + 1] = d[q + 2] = 255; });
    if (S.blink) S.nodePx.forEach(function (i) { var p = r.px[i], n = SHIFT[p]; if (n == null) return; var q = i * 4; d[q] = RGB[n][0]; d[q + 1] = RGB[n][1]; d[q + 2] = RGB[n][2]; });
    if (block > 1) { var w = r.w, h = r.h, src = new Uint8ClampedArray(d); for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) { var sx = Math.min(w - 1, Math.floor(x / block) * block + (block >> 1)), sy = Math.min(h - 1, Math.floor(y / block) * block + (block >> 1)), a = (y * w + x) * 4, b = (sy * w + sx) * 4; d[a] = src[b]; d[a + 1] = src[b + 1]; d[a + 2] = src[b + 2]; d[a + 3] = src[b + 3]; } }
    S.x1.putImageData(S.img, 0, 0);
    var c = S.ctx, Lo = S.Lo; c.imageSmoothingEnabled = false; c.clearRect(0, 0, cv.width, cv.height); c.drawImage(S.c1, Lo.X0, Lo.Y0, r.w * Lo.F, r.h * Lo.F);
  }
  /* ---------- camada cartográfica (vetor 1 px) ---------- */
  function f1(v) { return Math.round(v) + .5; }
  var typeQ = [];
  function txt(x, y, t, o) { o = o || {}; typeQ.push(t); return '<text x="' + Math.round(x) + '" y="' + Math.round(y) + '" text-anchor="' + (o.a || 'start') + '" data-t="' + t + '"' + (o.c ? ' fill="' + o.c + '"' : '') + '>' + (RM ? t : '') + '</text>'; }
  function carto() {
    typeQ = []; var Lo = S.Lo, h = '', g = '', top = 9, M = S.M;
    for (var a = 0; a <= NS; a += 8) { var p0 = pt(a, 0), p1 = pt(a, NS), q0 = pt(0, a), q1 = pt(NS, a); g += 'M' + f1(p0[0]) + ' ' + f1(p0[1]) + 'L' + f1(p1[0]) + ' ' + f1(p1[1]) + 'M' + f1(q0[0]) + ' ' + f1(q0[1]) + 'L' + f1(q1[0]) + ' ' + f1(q1[1]); }
    h += '<path d="' + g + '" stroke="' + P + '" stroke-opacity=".18" stroke-width="1" fill="none"/>';
    if (!Lo.mob) {
      'ABCDEF'.split('').forEach(function (c, i) { var p = pt(i * 8 + 4, 0); h += txt(p[0] + 10, p[1] - 10, c); });
      for (var i = 0; i < 6; i++) { var p = pt(0, i * 8 + 4); h += txt(p[0] - 12, p[1] - 8, '0' + (i + 1), { a: 'end' }); }
    }
    var mid = function (a, b) { return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; }, A = pt(0, 0), B = pt(NS, 0), C = pt(NS, NS), D = pt(0, NS);
    [['N', mid(A, B), 14, -14], ['L', mid(B, C), 16, 16], ['S', mid(C, D), -16, 18], ['O', mid(D, A), -18, -10]].forEach(function (c) { h += txt(c[1][0] + c[2], c[1][1] + c[3], c[0], { a: 'middle', c: P }); });
    /* nós */
    /* NÓ 01: se cair sob o painel (+ zona de 120 px), usa o nó denso mais visível */
    var hid = function (p) { var b = S.pan; return b && p[0] > b.left - 120 && p[0] < b.right + 120 && p[1] > b.top - 120 && p[1] < b.bottom + 120; };
    var vis = M.nodes.filter(function (n) { return !hid(pt(n[0] + .5, n[1] + .5, top)); });
    if (hid(pt(M.nodes[0][0] + .5, M.nodes[0][1] + .5, top))) { var best = null, bv = -1; for (var j2 = 2; j2 < NS - 2; j2++) for (var i2 = 2; i2 < NS - 2; i2++) { var v2 = M.F[j2 * NS + i2], p2 = pt(i2 + .5, j2 + .5, top); if (v2 > bv && !hid(p2) && p2[0] > 40 && p2[0] < Lo.W - 220 && p2[1] > 70 && p2[1] < Lo.H - 70) { bv = v2; best = [i2, j2]; } } if (best) vis.unshift(best); }
    var n1 = vis[0] || M.nodes[0], c1 = pt(n1[0] + .5, n1[1] + .5, top), side = S.pan && c1[0] < S.pan.left ? -1 : 1;
    if (S.pan && c1[0] + 260 > Lo.W) side = -1;
    if (side < 0 && c1[0] - 250 < 8) side = 1;
    if (side > 0 && S.pan && c1[0] < S.pan.left && c1[0] + 250 > S.pan.left) { var alt = vis.find(function (n) { var p = pt(n[0] + .5, n[1] + .5, top); return p[0] > S.pan.right; }); if (alt) { n1 = alt; c1 = pt(n1[0] + .5, n1[1] + .5, top); side = c1[0] + 260 > Lo.W ? -1 : 1; } } ring = function (rad) { var d = ''; for (var t = 0; t <= 64; t++) { var a2 = t / 64 * 2 * Math.PI, p2 = pt(n1[0] + .5 + Math.cos(a2) * rad, n1[1] + .5 + Math.sin(a2) * rad, top); d += (t ? 'L' : 'M') + p2[0].toFixed(1) + ' ' + p2[1].toFixed(1); } return '<path d="' + d + '" stroke="' + P + '" stroke-width="1" stroke-dasharray="1 4" fill="none"/>'; };
    h += ring(3.2) + ring(6.4);
    var cross = function (p, s) { return '<path d="M' + f1(p[0] - s) + ' ' + f1(p[1]) + 'H' + f1(p[0] + s) + 'M' + f1(p[0]) + ' ' + f1(p[1] - s) + 'V' + f1(p[1] + s) + '" stroke="' + P + '" stroke-width="1"/>'; };
    h += cross(c1, 12);
    vis.slice(1, 3).forEach(function (n, k) { var c = pt(n[0] + .5, n[1] + .5, LV[level(M.F[n[1] * NS + n[0]])]); h += '<path d="M' + f1(c[0]) + ' ' + f1(c[1]) + 'L' + f1(c1[0]) + ' ' + f1(c1[1]) + '" stroke="' + P + '" stroke-opacity=".7" stroke-width="1" stroke-dasharray="4 4" fill="none"/>' + cross(c, 6) + txt(c[0] + 10, c[1] - 8, 'NÓ 0' + (k + 2)); });
    /* rótulo do NÓ 01: à direita, à esquerda ou acima — o primeiro que não cruza o painel nem a borda */
    var TW = 128, pan = S.pan, clear = function (x0, x1, y) { if (x0 < 8 || x1 > Lo.W - 8) return false; return !pan || x1 < pan.left - 8 || x0 > pan.right + 8 || y < pan.top - 8 || y > pan.bottom + 8; };
    var mode = clear(c1[0] + 14, c1[0] + 108 + TW, c1[1] - 30) ? 1 : clear(c1[0] - 108 - TW, c1[0] - 14, c1[1] - 30) ? -1 : 0;
    if (mode) { var lx = c1[0] + mode * 96, ex = c1[0] + mode * 14; h += '<path d="M' + f1(ex) + ' ' + f1(c1[1] - 30) + 'H' + lx + '" stroke="' + P + '" stroke-width="1"/><path d="M' + f1(c1[0]) + ' ' + f1(c1[1] - 12) + 'L' + f1(ex) + ' ' + f1(c1[1] - 30) + '" stroke="' + P + '" stroke-width="1" fill="none"/><rect x="' + Math.round(lx - 2) + '" y="' + Math.round(c1[1] - 32) + '" width="4" height="4" fill="' + P + '"/>' + txt(lx + mode * 12, c1[1] - 26, 'NÓ 01 · ATIVO', { c: P, a: mode < 0 ? 'end' : 'start' }); }
    else { var ty = c1[1] - 58, tx = Math.max(12, Math.min(c1[0] - TW / 2, (pan ? pan.left - 12 : Lo.W - 12) - TW)); h += '<path d="M' + f1(c1[0]) + ' ' + f1(c1[1] - 14) + 'V' + f1(ty) + '" stroke="' + P + '" stroke-width="1" fill="none"/><rect x="' + Math.round(c1[0] - 2) + '" y="' + Math.round(ty - 2) + '" width="4" height="4" fill="' + P + '"/>' + txt(tx, ty - 12, 'NÓ 01 · ATIVO', { c: P }); }
    /* escala + legenda (desktop e tablet) */
    if (!Lo.mob) {
      var sb = [Math.round(Lo.W - 360), Math.round(Lo.H - 120)], seg = 60;
      h += '<g class="lt__leg"><path d="M' + sb[0] + ' ' + (sb[1] + .5) + 'H' + (sb[0] + seg * 4) + '" stroke="' + P + '" stroke-width="1"/>';
      for (var t = 0; t <= 4; t++) h += '<path d="M' + (sb[0] + t * seg + .5) + ' ' + (sb[1] - 4) + 'V' + (sb[1] + 4) + '" stroke="' + P + '" stroke-width="1"/>' + txt(sb[0] + t * seg, sb[1] + 18, t === 4 ? '1200 M' : String(t * 300), { a: t ? 'middle' : 'start' });
      var lg = [Math.round(Lo.W - 360), Math.round(Lo.H - 230)], cs = 6, sq = 4;
      h += txt(lg[0], lg[1], 'DENSIDADE DE OPERAÇÃO');
      [0, 1, 2, 4, 8].forEach(function (lv, k) { var bx = lg[0] + k * 40, by = lg[1] + 50, hh = 4 + lv * 3; h += '<path d="M' + bx + ' ' + (by - hh - 6) + 'l12 -6 12 6 -12 6z" fill="#F5F5F3" stroke="#000"/><path d="M' + bx + ' ' + (by - hh - 6) + 'v' + hh + 'l12 6v-' + hh + 'z" fill="#8C8C8C" stroke="#000"/><path d="M' + (bx + 24) + ' ' + (by - hh - 6) + 'v' + hh + 'l-12 6v-' + hh + 'z" fill="#262626" stroke="#000"/>'; });
      [2, 4, 6, 9, 12].forEach(function (n, k) { for (var y = 0; y < n; y++) for (var x = 0; x < 3; x++) h += '<rect x="' + (lg[0] + 220 + k * 24 + x * cs) + '" y="' + (lg[1] + 50 - y * cs) + '" width="' + sq + '" height="' + sq + '" fill="' + (y === n - 1 ? '#FFFFFF' : '#8C8C8C') + '"/>'; });
      h += '</g>';
    }
    svg.setAttribute('viewBox', '0 0 ' + Lo.W + ' ' + Lo.H); svg.setAttribute('width', Lo.W); svg.setAttribute('height', Lo.H); svg.innerHTML = h;
  }
  /* digitação dos rótulos (≤ 0,6 s cada) */
  function typeAll() {
    [].slice.call(root.querySelectorAll('[data-t]')).forEach(function (el, i) {
      var t = el.getAttribute('data-t'), n = 0, dt = Math.min(40, 600 / Math.max(1, t.length));
      setTimeout(function tick() { n++; el.textContent = t.slice(0, n); if (n < t.length) setTimeout(tick, dt); }, i * 45);
    });
  }
  function clock() { var c = document.querySelector('[data-clock]'); if (!c) return; var f = function () { var d = new Date(); c.textContent = 'UTC ' + [d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()].map(function (v) { return String(v).padStart(2, '0'); }).join(':'); }; f(); setInterval(f, 1000); }
  clock();
  function sized() { return innerWidth > 0 && innerHeight > 0; }
  function reveal() { if (cv.width > 1 && cv.height > 1) { cv.style.opacity = '1'; if (po) po.style.visibility = 'hidden'; } }
  function run() {
    if (!sized()) { var again = function () { if (!sized()) return; removeEventListener('resize', again); document.removeEventListener('visibilitychange', again); run(); }; addEventListener('resize', again); document.addEventListener('visibilitychange', again); return; }
    build();
    if (RM) { draw(); reveal(); return; }
    /* entrada: chegando em resolução (blocos de 8 px nativos até 1 px em 0,8 s), depois digitação */
    var steps = [8, 6, 4, 2], k = 0;
    (function frame() { if (k >= steps.length) { draw(); typeAll(); loops(); return; } draw(steps[k++]); reveal(); setTimeout(frame, 160); })();
  }
  function loops() {
    /* varredura a cada 8 s: faixa de 3 setores acende as janelas em 2,4 s (12 fps); NÓ 01 pisca em steps(2) a cada 1,6 s */
    var sw = function () {
      if (hidden) return; var t0 = performance.now(), last = -9;
      (function go(now) { var u = (now - t0) / 2400; if (u >= 1 || hidden) { S.sweep = -1; draw(); return; } var s = Math.floor(-3 + u * (NS + 3)); if (s !== last) { last = s; S.sweep = s; draw(); } raf = requestAnimationFrame(go); })(t0);
    };
    timers.push(setInterval(sw, 8000)); setTimeout(sw, 1200);
    timers.push(setInterval(function () { if (hidden) return; S.blink = S.blink ? 0 : 1; draw(); }, 800));
  }
  document.addEventListener('visibilitychange', function () { hidden = document.hidden; });
  var rz = 0; addEventListener('resize', function () { clearTimeout(rz); rz = setTimeout(function () { if (!S || !sized()) return; build(); draw(); reveal(); typeQ.length && root.querySelectorAll('[data-t]').forEach(function (e) { e.textContent = e.getAttribute('data-t'); }); }, 250); });
  var start = function () { (G.requestIdleCallback || function (f) { setTimeout(f, 60); })(function () { try { run(); } catch (e) { console.warn('lt', e && e.message); } }, { timeout: 900 }); };
  if (document.readyState === 'complete') start(); else addEventListener('load', start);
})(window);
