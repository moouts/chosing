/* CHOSING© — cena B "Para instituições governamentais" (processos rastreáveis) · 320×300 em 1× · fundo branco (desenhada em modo noturno e invertida na rampa no build: i → 9 − i)
   Edifício público moderno (escadaria larga, colunata de 6 colunas, frontão escalonado), torre-arquivo com cúpula
   (janelas em fita com estantes), praça com chafariz, bancos e mastros com bandeiras lisas, trilha de auditoria
   de 8 placas numeradas 01–08 do portão à escadaria, anexo baixo com cerca viva e estacionamento. Sem brasão, sem símbolo. */
(function (G) {
  var X = G.PXC, K = G.PXK, H = X.hash;
  var FLAG = ['87777777', '87777776', '87777766', '87777666', '8.......'];
  function governo(o) {
    o = o || {}; var s = X.Scene(320, 300, 162, 132), bg = 0, lit = o.lit == null ? 8 : o.lit;
    K.walls(s, 140, 150, 240, bg, 9);
    K.ground(s, 0, 0, 140, 150, function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y);
      if (y >= 90 && y < 102) { if (yi === 96 && xi % 8 < 4) return 6; if (x >= 34 && x < 46 && y >= 91 && y < 101) return yi % 2 ? 6 : 2; return 2; }
      if (x >= 8 && x < 70 && y >= 56 && y < 86) return (xi % 4 === 0 || yi % 4 === 0) ? 3 : 2; /* praça */
      if (x >= 74 && x < 104 && y >= 64 && y < 86) { if ((xi === 80 || xi === 87 || xi === 94) && y >= 65 && y < 74) return 5; if (yi === 74 && x >= 76 && x < 102) return 5; return 2; } /* estacionamento */
      if (x >= 104 && x < 112 && y >= 66 && y < 90) return 2;
      return null;
    });
    K.walk(s, 0, 86, 104, 4); K.walk(s, 112, 86, 30, 4); K.walk(s, 0, 102, 140, 5, { tag: 'fg' });
    /* ---------- torre-arquivo com cúpula (atrás) ---------- */
    var cx = 38, cy = 22, shelf = function (bid) { return K.win({ type: 'none', bid: bid, skip: function (k, col, row, c) {
      var r = row % 8, fl = Math.floor(row / 8), fw = c.fw[0]; if (r === 7) return k === 1 ? 5 : 4;
      if (r < 2 || r > 5 || col < 2 || col >= fw - 2) return null;
      var seg = Math.floor((col - 2) / 8), on = H(bid, fl, seg) < .22; c.mark('a' + bid + '.' + k + '.' + fl + '.' + seg, 7, 1, on);
      if (r === 4) return 6; return on ? ((col % 2) ? 7 : 6) : ((col % 2) ? 4 : (col % 3 ? 3 : 5)); } }); };
    s.box(cx - 9, cy - 9, 0, 18, 18, 56, { m: shelf(41) });
    s.box(cx - 9.5, cy - 9.5, 56, 19, 19, 2, { t: [4, 6, 5], edge: false, lc: 7 });
    s.box(cx - 7, cy - 7, 58, 14, 14, 16, { m: shelf(42) });
    s.box(cx - 9, cy - 9, 74, 18, 18, 2, { t: [4, 6, 5], lc: 8 });
    s.cyl(cx, cy, 76, 6, 9, { t: [4, 3, 2], m: function (k, a, v) { if (k === 0) return null; var seg = ((a / (2 * Math.PI)) * 16 + 16) % 1; return v >= 2 && v < 7 && seg > .25 && seg < .75 ? (v < 3 ? 6 : 1) : null; } });
    s.box(cx - 6, cy - 6, 85, 12, 12, 0.01, { f: 'T', ol: false, edge: false, t: [6, 6, 6], m: function () { return -1; } });
    s.dome(cx, cy, 85, 6.3, 13, { t: [4, 3, 2], m: function (k, a, el) { var seg = ((a / (2 * Math.PI)) * 12 + 12) % 1; if (seg < .08) return 6; if (el < .32 && seg > .3 && seg < .7) return el < .26 ? 1 : 6; return null; } });
    s.cyl(cx, cy, 96, 1.5, 4, { t: [5, 4, 3] }); s.box(cx - .25, cy - .25, 100, .5, .5, 12, { t: [8, 7, 6], ol: false, edge: false });
    /* ---------- edifício público ---------- */
    s.box(14, 34, 0, 52, 22, 8, { t: [4, 4, 3], m: function (k, u, v) { return k && Math.floor(v) % 4 === 3 ? (k === 1 ? 4 : 3) : null; } });
    for (var i = 0; i < 4; i++) s.box(24 - i, 56 + i * 1.5, 0, 32 + 2 * i, 1.5, 8 - 2 * i, { t: [5, 4, 3], g: 'stair', lc: 8 }); /* escadaria larga */
    s.box(16, 36, 8, 48, 16, 32, { m: K.win({ type: 'tall', bid: 51, lit: .4, skip: function (k, col, row) { if (k === 1 && row < 12 && col >= 44 && col < 52) return col === 44 || col === 51 || row === 11 ? 6 : 7; return null; } }) });
    s.box(14, 36, 8, 10, 20, 32, { m: K.win({ type: 'grid', bid: 52, lit: .4 }) });
    s.box(56, 36, 8, 10, 20, 32, { m: K.win({ type: 'grid', bid: 53, lit: .4 }) });
    for (i = 0; i < 6; i++) s.box(26 + i * 5.2, 53.5, 8, 2, 2, 32, { t: [6, 5, 4], lc: 8, m: function (k, u, v) { return k && (Math.floor(v) === 0 || Math.floor(v) === 31) ? 7 : null; } });
    s.box(13.5, 35.5, 40, 53, 21, 4, { t: [4, 6, 5], lc: 8, m: function (k, u, v) { return k && Math.floor(v) === 1 ? (k === 1 ? 7 : 6) : null; } });
    [[22, 36, 0], [26, 28, 4], [30, 20, 8], [34, 12, 12]].forEach(function (p) { s.box(p[0], 54, 44 + p[2], p[1], 3, 4, { t: [4, 3, 2], lc: 8, m: function (k, u, v) { return k === 1 && Math.floor(v) === 0 ? 5 : null; } }); }); /* frontão escalonado */
    s.box(18, 37, 44, 3, 3, 3, { t: [5, 4, 3] }); s.box(58, 38, 44, 3, 3, 3, { t: [5, 4, 3] }); s.box(60, 44, 44, 3, 3, 3, { t: [5, 4, 3] });
    s.box(17, 46, 44, 4, 3, 2, { t: [2, 3, 2], m: function (k, u) { return k === 0 && Math.floor(u * 2) % 2 === 0 ? 5 : null; } });
    /* ---------- anexo baixo + cerca viva + estacionamento ---------- */
    s.box(73, 39, 0, 28, 22, 3, { t: [4, 4, 3] });
    s.box(74, 40, 3, 26, 20, 16, { m: K.win({ type: 'wide', bid: 61, lit: .4, skip: function (k, col, row) { if (k === 1 && col >= 8 && col < 14 && row < 8) return col === 8 || col === 13 || row === 7 ? 6 : 7; return null; } }) });
    s.box(76, 42, 19, 10, 8, 4, { t: [4, 3, 2] }); s.box(90, 44, 19, 3, 3, 3, { t: [5, 4, 3] }); s.box(94, 50, 19, 3, 3, 3, { t: [5, 4, 3] });
    s.box(74, 60, 15, 8, 3, 1, { t: [4, 6, 5] });
    K.hedge(s, 72, 62, 32, 1.5, 4); K.hedge(s, 102.5, 62, 1.5, 12, 4); K.hedge(s, 70.5, 62, 1.5, 24, 4);
    K.car(s, 81, 65, 'y', { t: [4, 3, 2], front: 1 }); K.car(s, 95, 65, 'y', { t: [5, 4, 3], front: 1 });
    /* ---------- praça: chafariz, bancos, mastros ---------- */
    s.cyl(22, 72, 0, 5, 3, { t: [4, 3, 2], lc: 8, m: function (k, u, v) { if (k) return null; var d = Math.hypot(u, v); return d < 4.2 ? (((Math.floor(u * 2) + Math.floor(v * 2)) & 1) ? 3 : 2) : null; } });
    s.cyl(22, 72, 3, 1, 6, { t: [6, 5, 4] }); s.cyl(22, 72, 8, 2.2, 1, { t: [6, 5, 4] });
    s.spr(22, 72, 10, ['.9.', '979', '7.7', '...'], 1, 3, { flat: 1, bias: .5 });
    [[12, 66, 'y'], [12, 76, 'y'], [28, 80, 'x'], [28, 63, 'x']].forEach(function (b) { s.box(b[0], b[1], 0, b[2] === 'x' ? 4 : 1.5, b[2] === 'x' ? 1.5 : 4, 2, { t: [6, 5, 4] }); });
    [60, 63.5, 67].forEach(function (x, j) { s.box(x - .25, 64.75, 0, 1.5, 1.5, 2, { t: [5, 4, 3] }); s.box(x + .25, 65.25, 2, .5, .5, 36, { t: [8, 7, 7], ol: false, edge: false }); s.spr(x + .5, 65.5, 34 - j * 0, FLAG, 0, 0, { bias: 1 }); });
    /* portão + cerca do lote */
    s.box(33, 84.5, 0, 1.5, 1.5, 12, { t: [6, 5, 4] }); s.box(46, 84.5, 0, 1.5, 1.5, 12, { t: [6, 5, 4] });
    s.box(33.5, 85, 12, 4, .5, 1, { t: [7, 6, 5] }); s.box(43.5, 85, 12, 3, .5, 1, { t: [7, 6, 5] });
    K.fence(s, 8, 85, 24, 'x'); K.fence(s, 48, 85, 20, 'x'); K.fence(s, 7.5, 56, 29, 'y');
    /* trilha de auditoria: 8 placas, 01 no portão → 08 na escadaria */
    for (i = 0; i < 8; i++) {
      var py = 82.5 - i * 2.9, on = i < lit, g = 'plate' + i;
      s.box(37.5, py, 0, 4, 2.4, 1, { g: g, tag: g, t: on ? [7, 6, 5] : [4, 3, 2], lc: on ? 9 : 6 });
      var c = s.proj(39.5, py + 1.2, 1), T = X.text(('0' + (i + 1)).slice(-2)), bx = Math.floor(c[0]) - 3, by = Math.floor(c[1]) - 3, id = s.reg({ g: g });
      for (var yy = 0; yy < 5; yy++) for (var xx = 0; xx < 7; xx++) if (T.has(xx, yy)) s.dot(bx + xx, by + yy, on ? 1 : 6, 39.5 + py + 1.25 + 2 + 5, id);
    }
    /* ---------- entorno ---------- */
    var fg = { tag: 'fg' };
    [[6, 88], [28, 88], [52, 88], [76, 88], [100, 88]].forEach(function (p) { K.lamp(s, p[0], p[1], 2); });
    [[16, 104], [48, 104], [80, 104]].forEach(function (p) { K.lamp(s, p[0], p[1], 2, fg); });
    K.clump(s, 4, 62, 3); K.tree(s, 4, 74, 'cyp', 7); K.clump(s, 4, 82, 2); K.tree(s, 11, 52, 'cyp', 7); K.tree(s, 69, 52, 'cyp', 7); K.tree(s, 69, 46, 'cyp', 6);
    K.clump(s, 106, 62, 3); K.tree(s, 108, 76, 'cyp', 7); K.clump(s, 114, 70, 2);
    K.tree(s, 26, 108, 'round', 4, fg); K.tree(s, 62, 108, 'round', 4, fg); K.tree(s, 92, 108, 'cyp', 6, fg); K.clump(s, 120, 98, 3, fg);
    K.car(s, 52, 91.5, 'x', { t: [4, 3, 2], front: -1 }); K.car(s, 14, 97, 'x', { t: [5, 4, 3], front: 1 });
    K.cloud(s, 30, 80); K.cloud(s, 262, 86); K.cloud(s, 120, 68); K.cloud(s, 200, 24);
    if (o.extra) o.extra(s);
    return s.finish();
  }
  G.PXCS = G.PXCS || {}; G.PXCS.governo = governo;
})(typeof self !== 'undefined' ? self : window);
