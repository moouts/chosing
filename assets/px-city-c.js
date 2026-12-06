/* CHOSING© — cena C "Vamos construir juntos." (o C© sendo construído) · 300×380 em 1× · fundo #000
   Canteiro: monumento-edifício em forma de C© (anel + C, extrudado), base pronta (janelas e frisos) e topo em estrutura
   (pilares e vigas em contorno claro, sem fechamento); andaimes; grua de torre içando o bloco de fachada até o encaixe;
   time CHOSING de capacete; pilhas de material, betoneira, tapume com a placa "CHOSING© // EM CONSTRUÇÃO"; rua, árvores, skyline. */
(function (G) {
  var X = G.PXC, K = G.PXK, H = X.hash;
  var CM = ['....#####....', '..#########..', '.###.....###.', '.##..####.##.', '##..#####..##', '##..##.....##', '##..##.....##', '##..##.....##', '##..#####..##', '.##..####.##.', '.###.....###.', '..#########..', '....#####....'];
  var N = 13, CW = 4, CH = 8, D = 5, X0 = 20, Y0 = 42, Z0 = 4, CUT = 5; /* linhas 0..4 (de cima) em estrutura */
  var SLOT = { i: 6, j: 0 }, ZJ = 184, JY = Y0 + D / 2 - 1;
  function cell(i, j) { return { x: X0 + i * CW, y: Y0, z: Z0 + (N - 1 - j) * CH }; }
  /* motivo de fachada pronta: janela 4×3 por célula + friso por andar */
  function facade(bid, i, j) { return function (k, u, v, c) {
    if (k === 0) return null; var col = Math.floor(u * 2), row = Math.floor(v);
    if (row === CH - 1) return k === 1 ? 5 : 4;
    if (k === 1 && row >= 2 && row <= 4 && col >= 2 && col < 6) { var on = H(bid, i, j) < .2; c.mark('c.' + i + '.' + j, 7, 1, on); return on ? 7 : 1; }
    if (k === 1 && row === 1 && col >= 2 && col < 6) return 5;
    if (k === 2 && row >= 2 && row <= 4 && col % 4 >= 1 && col % 4 <= 2 && col > 1 && col < c.fw[0] - 2) return 0;
    return null; }; }
  function obra(o) {
    o = o || {}; var s = X.Scene(300, 380, 146, 150), bg = 0, withBlock = o.block !== false;
    K.walls(s, 130, 130, 380, bg, 17, 40, 150);
    K.ground(s, 0, 0, 130, 130, function (x, y) {
      var xi = Math.floor(x), yi = Math.floor(y);
      if (y >= 82 && y < 94) { if (yi === 88 && xi % 8 < 4) return 6; if (x >= 22 && x < 34 && y >= 83 && y < 93) return xi % 2 ? 6 : 2; return 2; }
      if (y >= 26 && y < 78 && x < 112) return (xi % 8 === 0 && yi % 8 === 4) ? 2 : null; /* terra batida */
      if (y >= 26 && y < 78 && x >= 112) return 1;
      return null;
    });
    K.walk(s, 0, 78, 130, 4, { tag: 'fg' }); K.walk(s, 0, 94, 130, 5, { tag: 'fg' });
    /* embasamento */
    s.box(X0 - 3, Y0 - 3, 0, N * CW + 6, D + 6, 4, { t: [4, 4, 3], m: function (k, u, v) { return k && Math.floor(v) === 1 ? (k === 1 ? 4 : 3) : null; } });
    /* C©: células prontas (um só volume) e estrutura */
    var pil = {}, bm = function (x, y, z, a, b, h) { s.box(x, y, z, a, b, h, { g: 'sk', t: [8, 7, 6], ol: false, edge: false }); };
    for (var j = 0; j < N; j++) for (var i = 0; i < N; i++) {
      if (CM[j][i] !== '#') continue; var c = cell(i, j);
      var isSlot = i === SLOT.i && j === SLOT.j;
      if (j > CUT - 1 || (isSlot && withBlock)) { s.box(c.x, c.y, c.z, CW, D, CH, { g: isSlot ? 'block' : 'C', m: facade(71, i, j), tag: isSlot ? 'block' : null }); continue; }
      /* estrutura: pilares nos 4 cantos, vigas no topo (frente/fundo/lados), laje no piso das células logo acima da parte pronta */
      [[0, D], [CW, D]].forEach(function (p) { var key = (c.x + p[0]) + ',' + (c.y + p[1]) + ',' + c.z; if (pil[key]) return; pil[key] = 1; bm(c.x + p[0] - (p[0] ? .5 : 0), c.y + p[1] - (p[1] ? .5 : 0), c.z, .5, .5, CH); });
      bm(c.x, c.y + D - .5, c.z + CH - 1, CW, .5, 1); bm(c.x, c.y, c.z + CH - 1, CW, .5, 1);
      if (i === 0 || CM[j][i - 1] !== '#') bm(c.x, c.y, c.z + CH - 1, .5, D, 1);
      if (i === N - 1 || CM[j][i + 1] !== '#') bm(c.x + CW - .5, c.y, c.z + CH - 1, .5, D, 1);
      if (j === CUT - 1) s.box(c.x, c.y, c.z, CW, D, 1, { g: 'slab', t: [4, 4, 3], lc: 6 });
    }
    /* andaimes (lado esquerdo) com tábuas a cada 16 px */
    var ax = X0 - 7, ah = 88;
    [[0, 0], [5, 0], [0, D + 2], [5, D + 2]].forEach(function (p) { s.box(ax + p[0], Y0 - 1 + p[1], 4, .5, .5, ah, { g: 'scaf', t: [7, 6, 6], ol: false, edge: false }); });
    for (var z = 20; z <= ah; z += 16) { s.box(ax, Y0 - 1, z, 5.5, D + 2.5, 1, { g: 'plank' + z, t: [5, 4, 3], lc: 6 }); bm(ax, Y0 + D + 1, z + 7, 5.5, .5, 1); }
    for (z = 4; z < ah; z += 16) s.box(ax + .25, Y0 + D + 1.25, z, .5, .5, 16, { g: 'scaf', t: [7, 6, 6], ol: false, edge: false, m: function (k, u, v) { return Math.floor(v) % 4 ? -1 : null; } });
    /* grua de torre: base, mastro treliçado, cabine, lança, contralança, contrapeso, carrinho */
    var mx = 86, lat = function (k, u, v, c) { var col = Math.floor(u * 2), row = Math.floor(v), fw = c.fw[0]; if (k === 0) return -1; if (col === 0 || col === fw - 1) return 8; return ((col + row) % 8 === 0 || (col - row + 800) % 8 === 0) ? 7 : -1; };
    s.box(mx - 1, JY - 1, 0, 6, 6, 4, { t: [5, 4, 3] });
    s.box(mx, JY, 4, 4, 4, ZJ - 12, { t: [8, 7, 6], ol: false, edge: false, m: lat });
    s.box(mx - .5, JY - .5, ZJ - 8, 5, 5, 6, { t: [4, 3, 2], m: function (k, u, v) { var col = Math.floor(u * 2), row = Math.floor(v); return k === 1 && row >= 2 && row <= 4 && col >= 2 && col < 7 ? 7 : null; } });
    var lj = function (k, u, v, c) { var col = Math.floor(u * 2), row = Math.floor(v); if (k === 0) return -1; if (row === 0 || row === c.fw[1] - 1) return 8; if (k === 2) return 7; return (col + 2 * row) % 8 === 0 ? 7 : -1; };
    s.box(SLOT.i * CW + X0 - 10, JY + 1, ZJ - 2, mx + 2 - (SLOT.i * CW + X0 - 10), 2, 5, { t: [8, 7, 6], ol: false, edge: false, m: lj });
    s.box(mx + 4, JY + 1, ZJ - 2, 18, 2, 4, { t: [8, 7, 6], ol: false, edge: false, m: lj });
    s.box(mx + 15, JY, ZJ - 10, 6, 4, 10, { t: [4, 3, 2], m: function (k, u, v) { return k && Math.floor(v) % 3 === 0 ? 5 : null; } });
    s.box(mx + 1, JY + 1, ZJ - 2, 2, 2, 18, { t: [8, 7, 6], ol: false, edge: false, m: lat });
    var tx = X0 + SLOT.i * CW + CW / 2; s.box(tx - 1.5, JY + .5, ZJ - 5, 3, 3, 3, { g: 'trol', t: [5, 4, 3] });
    /* material: paletes de blocos, tubos, betoneira, contêiner de obra */
    var pal = function (x, y, n) { s.box(x, y, 0, 6, 5, 1, { t: [5, 4, 3], lc: 6 }); for (var q = 0; q < n; q++) s.box(x + .5, y + .5, 1 + q * 3, 5, 4, 3, { g: 'pal' + x + y, t: [4, 3, 2], m: function (k, u, v) { return k && Math.floor(u * 2) % 4 === 0 ? 5 : null; } }); };
    pal(82, 58, 3); pal(90, 60, 2); pal(84, 66, 1);
    for (var q = 0; q < 3; q++) s.box(24 + q * .2, 62 + q * 1.2, q * 1.5, 16, 1.2, 1.5, { g: 'pipes', t: [6, 5, 4] });
    s.box(44, 64, 0, 4, 5, 3, { t: [4, 3, 2] }); s.cyl(46, 66.5, 3, 2.2, 6, { t: [5, 4, 3], m: function (k, a, v) { return k && Math.floor(v) % 3 === 0 ? 6 : null; } }); s.dome(46, 66.5, 9, 2.2, 3, { t: [5, 4, 3] }); s.box(47.5, 68, 4, 3, 1, 1, { t: [6, 5, 4] });
    s.box(2, 50, 0, 12, 8, 16, { m: K.win({ type: 'wide', bid: 81, lit: .3 }) });
    /* tapume com placa */
    var SG = [K.signM('CHOSING©', 8, 1, 2), K.signM('// EM CONSTRUÇÃO', 8, 1, 2)], pw = Math.max(SG[0].w, SG[1].w) + 2, ph = SG[0].h + SG[1].h - 1;
    var px0 = 44, pz0 = 3;
    s.box(0, 76, 0, 20, 1, 18, { tag: 'tap', t: [3, 2, 2], lc: 8, m: function (k, u, v) { var col = Math.floor(u * 2), row = Math.floor(v); if (k === 0) return null; if (row === 17) return 5; return col % 6 === 0 ? 1 : null; } });
    s.box(36, 76, 0, 84, 1, 18, { tag: 'tap', t: [3, 2, 2], lc: 8, m: function (k, u, v) { var col = Math.floor(u * 2), row = Math.floor(v); if (k === 0) return null; if (row === 17) return 5; return col % 6 === 0 ? 1 : null; } });
    s.box(48, 77, pz0, pw / 2, .5, ph, { t: [7, 1, 1], lc: 8, m: function (k, u, v) { if (k !== 1) return null; var col = Math.floor(u * 2) - 1, top = ph - 1 - Math.floor(v); if (top < SG[0].h) return SG[0].fn(col, top); return SG[1].fn(col, top - SG[0].h + 1); } });
    s.box(20, 75.5, 0, 1.5, 1.5, 22, { t: [6, 5, 4] }); s.box(34.5, 75.5, 0, 1.5, 1.5, 22, { t: [6, 5, 4] }); s.box(21.5, 76, 20, 13, .5, 1, { t: [7, 6, 5] });
    /* time CHOSING de capacete */
    K.person(s, ax + 2.5, Y0 + 4, 36, 'hat'); K.person(s, ax + 2, Y0 + 6, 68, 'arm');
    K.person(s, 50, 68, 0, 'hat', { flip: 1 }); K.person(s, 80, 63, 0, 'hat'); K.person(s, 60, 58, 0, 'arm', { flip: 1 });
    var top = cell(SLOT.i + 2, CUT - 1); K.person(s, top.x + 1, top.y + 4, top.z + 1, 'hat', { flip: 1 });
    /* entorno: postes, árvores, carros */
    var fg = { tag: 'fg' };
    [[8, 80], [44, 80], [100, 80]].forEach(function (p) { K.lamp(s, p[0], p[1], 2, fg); });
    K.tree(s, 6, 97, 'round', 4, fg); K.tree(s, 24, 97, 'cyp', 7, fg); K.clump(s, 44, 97, 3, fg); K.tree(s, 74, 97, 'round', 4, fg); K.tree(s, 92, 97, 'cyp', 7, fg); K.clump(s, 112, 96, 3, fg);
    K.tree(s, 114, 60, 'cyp', 7); K.clump(s, 118, 44, 3); K.tree(s, 4, 36, 'cyp', 6);
    K.car(s, 30, 83.5, 'x', { t: [4, 3, 2], front: -1 }); K.car(s, 92, 88.5, 'x', { t: [5, 4, 3], front: 1 });
    K.cloud(s, 26, 40); K.cloud(s, 220, 20); K.cloud(s, 250, 72); K.cloud(s, 60, 110);
    if (o.extra) o.extra(s);
    return s.finish();
  }
  /* só o bloco (mesma câmera), para o sprite que desce */
  function obraBlock() { var s = X.Scene(300, 380, 146, 150), c = cell(SLOT.i, SLOT.j); s.box(c.x, c.y, c.z, CW, D, CH, { g: 'block', m: facade(71, SLOT.i, SLOT.j) }); return s.finish(); }
  function obraGeo() { var s = X.Scene(300, 380, 146, 150), c = cell(SLOT.i, SLOT.j), tx = X0 + SLOT.i * CW + CW / 2; return { trolley: s.proj(tx, JY + 2, ZJ - 5), slotTop: s.proj(c.x + CW / 2, c.y + D / 2, c.z + CH) }; }
  G.PXCS = G.PXCS || {}; G.PXCS.obra = obra; G.PXCS.obraBlock = obraBlock; G.PXCS.obraGeo = obraGeo;
})(typeof self !== 'undefined' ? self : window);
