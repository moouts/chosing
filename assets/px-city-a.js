/* CHOSING© — cena A "Para empresas" (do MVP à escala, IA no núcleo) · 320×300 em 1× · fundo #000
   Rua diagonal (ao longo de y) com galpão → prédio médio (5 andares) → torre corporativa (14 andares, 2 recuos),
   átrio de vidro do térreo ao topo com racks de servidor (LEDs #FFF de 1 px). Estacionamento, árvores, postes, skyline. */
(function (G) {
  var X = G.PXC, K = G.PXK, H = X.hash;
  function empresas(o) {
    o = o || {}; var s = X.Scene(320, 300, 180, 96), bg = 0;
    K.walls(s, 150, 170, 240, bg, 3);
    K.ground(s, 0, 0, 150, 170, function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y);
      if (x >= 60 && x < 74) { if (y >= 76 && y < 82 && x >= 61 && x < 73) return xi % 2 ? 6 : 2; if (xi === 66 && yi % 8 < 4) return 6; return 2; }
      if (x >= 55 && x < 60 && ((y >= 4 && y < 16) || (y >= 30 && y < 40))) return 2;
      if (x >= 52 && x < 55 && y >= 4 && y < 16) return 2;
      if (x >= 38 && x < 55 && y >= 22 && y < 45) { if ((yi === 22 || yi === 29 || yi === 36 || yi === 43) && x >= 43 && x < 54) return 5; if (xi === 43 && y >= 22 && y < 44) return 5; return 2; }
      return null;
    });
    /* calçadas (oeste com recortes de acesso, leste contínua) */
    K.walk(s, 55, 0, 5, 4); K.walk(s, 55, 16, 5, 14); K.walk(s, 55, 40, 5, 130);
    K.walk(s, 74, 0, 5, 170, { tag: 'fg' });
    /* ---------- galpão (o começo): portão de enrolar, lanternim, cobertura ---------- */
    s.box(31, 1, 0, 22, 18, 2, { t: [4, 4, 3] });
    s.box(32, 2, 2, 20, 16, 16, { m: function (k, u, v, c) {
      var col = Math.floor(u * 2), row = Math.floor(v), fw = c.fw[0];
      if (k === 0) return Math.floor(u) % 3 === 0 ? 3 : null;
      if (row === 15) return k === 1 ? 5 : 4;
      if (k === 2 && col >= 4 && col < 22 && row < 12) { if (col === 4 || col === 21 || row === 11) return 6; return row % 2 ? 4 : 3; } /* portão de enrolar */
      if (k === 2 && col >= 24 && col < 28 && row < 9) return col === 24 || row === 8 ? 6 : (row === 4 && col === 26 ? 7 : 1); /* porta */
      if (row >= 11 && row <= 13 && col >= 2 && col < fw - 2 && col % 8 < 6) { var lit = k === 1 && col > 20 && col < 34; c.mark('g.' + k + '.' + Math.floor(col / 8), 7, k === 1 ? 1 : 0, lit); return lit ? 7 : (k === 1 ? 1 : 0); } /* janela alta em fita */
      return col % 4 === 0 ? (k === 1 ? 4 : 3) : null; } }); /* chapa ondulada */
    s.box(37, 5, 18, 10, 10, 6, { m: function (k, u, v) { if (!k) return null; var col = Math.floor(u * 2), row = Math.floor(v); return row >= 1 && row <= 4 && col >= 2 && col < 18 ? (col % 4 < 2 ? 6 : (k === 1 ? 3 : 2)) : null; } }); /* lanternim */
    s.box(38, 6, 24, 8, 8, 2, { t: [4, 4, 3] });
    for (var p = 0; p < 2; p++) s.box(33, 4 + p * 5, 18, 3, 4, 1, { t: [2, 3, 2], m: function (k, u) { return k === 0 && Math.floor(u * 2) % 2 === 0 ? 5 : null; } });
    s.box(48.5, 3, 18, 2, 3, 3, { t: [5, 4, 3] }); s.box(48.5, 13.5, 18, 2, 3, 3, { t: [5, 4, 3] });
    s.cyl(34.5, 15, 18, 1, 5, { t: [6, 5, 4] }); s.box(34, 14.5, 23, 1, 1, 1, { t: [7, 6, 5] });
    s.box(41, 9, 26, 1, 1, 12, { t: [7, 6, 5], ol: false, edge: false });
    /* ---------- pátio: cerca viva, árvores ---------- */
    K.hedge(s, 38, 20.5, 17, 1.5, 4); K.hedge(s, 37, 22, 1.5, 22, 4);
    K.tree(s, 40, 25, 'round', 4); K.tree(s, 40.5, 37, 'cyp', 6);
    /* ---------- prédio médio: 5 andares, 2 recuos, pano de vidro, marquise ---------- */
    var mx = 32, my = 48;
    s.box(mx - 1, my - 1, 0, 24, 22, 4, { t: [4, 4, 3] });
    s.box(mx, my, 4, 22, 20, 24, { m: K.win({ type: 'grid', bid: 21, lit: .5, skip: function (k, col, row) {
      if (k === 2 && col >= 30 && col < 38) return K.glass(k, col, row, 0, 8, 30, 38);
      if (k === 2 && col >= 12 && col < 22 && row < 8) return col === 12 || col === 21 || row === 7 ? 6 : (col === 16 || col === 17 ? 5 : 7);
      return null; } }) });
    s.box(mx - .5, my - .5, 28, 23, 21, 2, { t: [4, 6, 5], ol: false, edge: false });
    s.box(mx + 2, my + 2, 30, 18, 16, 16, { m: K.win({ type: 'wide', bid: 22, lit: .5, skip: function (k, col, row) { if (k === 2 && col >= 26 && col < 32) return K.glass(k, col, row, 0, 8, 26, 32); return null; } }) });
    s.box(mx + 1.5, my + 1.5, 46, 19, 17, 2, { t: [4, 6, 5], edge: false, lc: 7 });
    s.box(mx + 4, my + 4, 48, 8, 6, 8, { t: [4, 3, 2], m: function (k, u, v) { return k === 2 && Math.floor(v) % 2 === 1 && Math.floor(u * 2) > 1 && Math.floor(u * 2) < 10 ? 5 : null; } });
    /* caixa d'água sobre pilares */
    s.box(mx + 14, my + 4, 48, .5, .5, 5, { t: [6, 5, 5], ol: false, edge: false }); s.box(mx + 17, my + 4, 48, .5, .5, 5, { t: [6, 5, 5], ol: false, edge: false }); s.box(mx + 14, my + 7, 48, .5, .5, 5, { t: [6, 5, 5], ol: false, edge: false }); s.box(mx + 17, my + 7, 48, .5, .5, 5, { t: [6, 5, 5], ol: false, edge: false });
    s.cyl(mx + 15.75, my + 5.75, 53, 2.2, 7, { t: [5, 4, 3], m: function (k, u, v) { return k && Math.floor(v) === 3 ? 5 : null; } });
    s.box(mx + 13, my + 12, 48, 3, 2, 3, { t: [5, 4, 3] }); s.box(mx + 8, my + 13, 48, 3, 2, 3, { t: [5, 4, 3] });
    s.box(mx + 6, my + 5, 56, 1, 1, 12, { t: [7, 6, 5], ol: false, edge: false });
    /* marquise + degraus (face da rua) */
    s.box(mx + 22, my + 9, 12, 3, 6, 1, { t: [8, 6, 5] });
    s.box(mx + 22, my + 9, 0, 2, 6, 3, { t: [4, 4, 3] }); s.box(mx + 24, my + 9, 0, 1, 6, 1.5, { t: [4, 4, 3] });
    /* ---------- torre corporativa: 14 andares, 2 recuos, átrio de vidro com racks ---------- */
    var tx = 30, ty = 84;
    s.box(tx - 1, ty - 1, 0, 26, 24, 4, { t: [4, 4, 3], m: function (k, u, v) { return k && Math.floor(v) === 1 ? (k === 1 ? 4 : 3) : null; } });
    s.box(tx, ty, 4, 24, 22, 24, { m: K.win({ type: 'tall', bid: 31, lit: .55 }) });
    s.box(tx - .5, ty - .5, 28, 25, 23, 2, { t: [4, 6, 5], edge: false, lc: 7 });
    s.box(tx + 2, ty + 2, 30, 20, 18, 56, { m: K.win({ type: 'grid', bid: 32, lit: .5 }) });
    s.box(tx + 1.5, ty + 1.5, 86, 21, 19, 2, { t: [4, 6, 5], edge: false, lc: 7 });
    s.box(tx + 5, ty + 5, 88, 14, 12, 32, { m: K.win({ type: 'band', bid: 33, lit: .55 }) });
    /* átrio: prisma de vidro à frente das três massas, do térreo ao topo */
    var ax = tx + 10, ay0 = ty + 14;
    s.box(ax, ay0, 4, 6, 9, 118, { t: [7, 3, 2], m: function (k, u, v, c) {
      var col = Math.floor(u * 2), row = Math.floor(v), fw = c.fw[0];
      if (k === 0) return Math.floor(u) % 2 ? 6 : 7;
      if (row >= 116) return k === 1 ? 6 : 5;
      if (col === 0 || col === fw - 1) return 6; if (row % 8 === 0) return 5;
      if (k === 2) return ((col + row) & 1) ? 3 : 2;
      if (row < 8) { if (row >= 6) return 6; if (col >= 4 && col < 8) return row === 5 ? 6 : 7; return ((col + row) & 1) ? 4 : 3; } /* portas */
      var r = row % 8, rk = (col >= 2 && col < 5) ? 0 : (col >= 7 && col < 10) ? 1 : -1;
      if (rk < 0) return ((col + row) & 1) ? 4 : 3;
      if (r === 7) return 3; if (r % 2 === 0) return 1;
      if (col === (rk ? 8 : 3)) { var on = H(row, rk, 5) < .55; c.mark('led.' + row + '.' + rk, 9, 4, on); return on ? 9 : 4; }
      return 1; } });
    s.box(ax - 1, ay0 + 9, 14, 8, 3, 1, { t: [8, 6, 5] }); /* marquise */
    s.box(ax - 3, ay0 + 9, 0, 12, 4, 1, { t: [5, 4, 3] }); s.box(ax - 2, ay0 + 9, 1, 10, 3, 1, { t: [5, 4, 3] }); s.box(ax - 1, ay0 + 9, 2, 8, 2, 1, { t: [5, 4, 3] }); s.box(ax - .5, ay0 + 9, 3, 7, 1, 1, { t: [5, 4, 3] });
    s.box(ax + 1, ay0 + 10, 3, 4, 1.5, 1, { t: [6, 6, 5], ol: false, edge: false }); /* capacho */
    /* cobertura: guarda-corpo vazado, heliponto, casa de máquinas, antena, ar-condicionado, painéis solares */
    var rz = 120, rx = tx + 5, ry = ty + 5, rail = function (k, u, v) { return k && Math.floor(v) < 2 && Math.floor(u * 2) % 3 ? -1 : null; };
    s.box(rx, ry + 11.5, rz, 14, .5, 3, { t: [6, 5, 4], ol: false, edge: false, m: rail }); s.box(rx + 13.5, ry, rz, .5, 12, 3, { t: [6, 5, 4], ol: false, edge: false, m: rail });
    s.box(rx, ry, rz, 14, .5, 3, { t: [6, 5, 4], ol: false, edge: false }); s.box(rx, ry, rz, .5, 12, 3, { t: [6, 5, 4], ol: false, edge: false });
    s.box(rx + 1.5, ry + 2, rz, 8, 8, 1, { t: [3, 3, 2], m: function (k, u, v) { if (k) return null; var d = Math.hypot(u - 4, v - 4); if (d > 3 && d < 3.7) return 6; if (((u >= 2.5 && u < 3.5) || (u >= 4.5 && u < 5.5)) && v >= 2.5 && v < 5.5) return 8; if (u >= 2.5 && u < 5.5 && v >= 3.7 && v < 4.4) return 8; return null; } });
    s.box(rx + 10, ry + 1.5, rz, 3, 4, 7, { t: [4, 3, 2], m: function (k, u, v) { return k === 2 && Math.floor(v) % 2 ? 5 : null; } });
    s.box(rx + 11, ry + 2.5, rz + 7, 1, 1, 22, { t: [8, 7, 6], ol: false, edge: false });
    s.box(rx + 10, ry + 2.5, rz + 20, 3, .5, 1, { t: [8, 7, 6], ol: false, edge: false }); s.box(rx + 10.5, ry + 2.5, rz + 25, 2, .5, 1, { t: [8, 7, 6], ol: false, edge: false });
    s.dot(Math.floor(s.proj(rx + 11.5, ry + 3, 0)[0]) - 1, Math.floor(s.proj(rx + 11, ry + 3, rz + 30)[1]), 9, 1e5);
    s.box(rx + 10.5, ry + 7.5, rz, 2, 2, 3, { t: [5, 4, 3] });
    /* terraço do recuo: painéis solares + ar-condicionado */
    for (var i = 0; i < 3; i++) s.box(tx + 3 + i * 5, ty + 17.5, 88, 4, 2, 2, { t: [2, 3, 2], m: function (k, u, v) { return k === 0 && (Math.floor(u * 2) % 2 === 0) ? 5 : null; } });
    s.box(tx + 19.5, ty + 7, 88, 2, 2, 3, { t: [5, 4, 3] }); s.box(tx + 19.5, ty + 11, 88, 2, 2, 3, { t: [5, 4, 3] });
    s.box(tx + 1, ty + 20.5, 30, 3, 1, 2, { t: [5, 4, 3] }); s.box(tx + 22.5, ty + 3, 30, 1, 3, 2, { t: [5, 4, 3] });
    /* ---------- entorno ---------- */
    [[58, 4], [58, 30], [58, 60], [58, 92], [58, 124]].forEach(function (p) { K.lamp(s, p[0], p[1], 2); });
    [[76.5, 16], [76.5, 48], [76.5, 84], [76.5, 116]].forEach(function (p) { K.lamp(s, p[0], p[1], 2, { tag: 'fg' }); });
    var fg = { tag: 'fg' };
    K.hedge(s, 80, 4, 1.5, 56, 4, fg); K.fence(s, 80.5, 66, 46, 'y', fg); K.hedge(s, 80, 114, 1.5, 40, 4, fg);
    K.walk(s, 86, 60, 30, 4, fg); K.walk(s, 86, 64, 4, 40, fg);
    K.clump(s, 85, 12, 3, fg); K.clump(s, 92, 22, 3, fg); K.clump(s, 86, 32, 2, fg); K.tree(s, 84, 44, 'cyp', 7, fg); K.tree(s, 84, 50, 'cyp', 6, fg); K.clump(s, 94, 48, 3, fg);
    K.clump(s, 85, 76, 3, fg); K.tree(s, 84, 88, 'cyp', 7, fg); K.clump(s, 86, 100, 3, fg); K.clump(s, 96, 74, 3, fg); K.tree(s, 94, 90, 'cyp', 7, fg); K.clump(s, 98, 104, 2, fg);
    s.box(91, 66, 2, 1.5, 4, 2, { t: [6, 5, 4], tag: 'fg' }); s.box(91, 74, 2, 1.5, 4, 2, { t: [6, 5, 4], tag: 'fg' });
    K.tree(s, 57, 74, 'round', 4); K.tree(s, 52, 76, 'cyp', 6); K.tree(s, 44, 77, 'round', 3); K.tree(s, 57, 108, 'cyp', 7); K.tree(s, 57, 116, 'round', 4);
    K.tree(s, 26, 34, 'cyp', 6); K.tree(s, 27, 40, 'round', 3);
    K.cloud(s, 22, 84); K.cloud(s, 250, 74); K.cloud(s, 288, 106); K.cloud(s, 120, 30);
    if (o.extra) o.extra(s);
    return s.finish();
  }
  /* sprite do carro que anda (mesma câmera): devolve pixels relativos à posição y */
  function empresasCar(y) { y = y == null ? 40 : y; var s = X.Scene(320, 300, 180, 96); return s.finish(); }
  G.PXCS = G.PXCS || {}; G.PXCS.empresas = empresas; G.PXCS.empresasCar = empresasCar;
})(typeof self !== 'undefined' ? self : window);
