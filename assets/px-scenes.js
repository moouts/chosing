/* CHOSING© — cenas VOLUME EM PIXEL (pixel art isométrica 2:1) · motor: assets/px-iso.js
   Cada cena é uma função pura que devolve {px,w,h,...} em 1× e, quando houver, rótulos ancorados. */
(function (G) {
  var X = G.PXI, box = X.box, K = X.K, T = X.TONES, M = X.MOTIF;
  function anchor(r, p) { var q = X.proj(p); return [q[0] + r.ox, q[1] + r.oy]; }
  /* © em grade (anel + C com abertura à direita) */
  function cmask(n) {
    n = n || 22; var m = new Uint8Array(n * n), c = (n - 1) / 2;
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      var dx = i - c, dy = j - c, r = Math.hypot(dx, dy) / (n / 2), a = Math.atan2(dy, dx);
      var ring = r <= 1 && r >= .74, C = r <= .5 && r >= .24 && Math.abs(a) > .78;
      m[j * n + i] = ring || C ? 1 : 0;
    }
    return m;
  }
  /* escultura © (voxels) sobre pedestal; rot = ângulo (voxels reposicionados na grade: rotação em pixel art);
     omit(i,j) remove voxels; lift(i,j) devolve deslocamento em z (unidades) para blocos soltos */
  function csculpt(o) {
    o = o || {}; var n = o.n || 22, m = cmask(n), vx = .25, vz = .5, th = 2, cx = n * vx / 2, it = [], seen = {}, g = 'c';
    var rot = o.rot || 0, cs = Math.cos(rot), sn = Math.sin(rot), base = 2.5;
    for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) {
      if (!m[j * n + i] || (o.omit && o.omit(i, j))) continue;
      for (var t = 0; t < th; t++) {
        var u = (i + .5) * vx - cx, w = (t + .5) * vx - th * vx / 2, x = u * cs - w * sn, y = u * sn + w * cs;
        var gx = Math.round(x / vx), gy = Math.round(y / vx), key = gx + ',' + gy + ',' + j; if (seen[key]) continue; seen[key] = 1;
        it.push(box(gx * vx + 2, gy * vx + 1.5, base + (n - 1 - j) * vz, vx, vx, vz, { group: g, shadow: false }));
      }
    }
    (o.loose || []).forEach(function (b) { b.cells.forEach(function (c) { for (var t = 0; t < th; t++) { var u = (c[0] + .5) * vx - cx, w = (t + .5) * vx - th * vx / 2; it.push(box(Math.round(u / vx) * vx + 2, Math.round(w / vx) * vx + 1.5, base + (n - 1 - c[1]) * vz + b.dz * vz, vx, vx, vz, { group: 'l' + b.id, shadow: false })); } }); });
    it.push(box(2 - cx - .5, 1.5 - .75, 0, n * vx + 1, 1.5, base, { motif: M.tile(.5) }));
    return X.render({ items: it, pad: o.pad == null ? 3 : o.pad, shadowLen: .6, floor: o.floor });
  }
  /* blocos do topo do © que ainda vão descer (CTA): 7 grupos de 3×3 voxels */
  function cBlocks(n) {
    n = n || 22; var m = cmask(n), out = [], id = 0, S = 3;
    for (var j = 0; j < Math.floor(n * .32); j += S) for (var i = 0; i < n; i += S) {
      var cells = []; for (var b = 0; b < S; b++) for (var a = 0; a < S; a++) { var x = i + a, y = j + b; if (x < n && y < n && m[y * n + x]) cells.push([x, y]); }
      if (cells.length >= 5) out.push({ id: id++, cells: cells });
    }
    var pick = [], k = Math.min(7, out.length); for (var q = 0; q < k; q++) pick.push(out[Math.floor((q + .5) * out.length / k)]);
    pick.forEach(function (p, i) { p.dz = 2 + (i * 5 + 1) % 3; p.id = i; });
    return pick;
  }
  var S = {
    /* matriz: o © como escultura sobre pedestal */
    matriz: function (o) { return csculpt(o); },
    /* DEPT.: pilha explodida + squad em volta */
    dept: function (o) {
      o = o || {}; var gap = o.gap == null ? 3 : o.gap, it = [], L = o.layers || [{ t: 'PESSOAS', k: 'people' }, { t: 'PRODUTO', k: 'boxes' }, { t: 'DADOS', k: 'rows' }, { t: 'INFRAESTRUTURA', k: 'grid' }], n = L.length, lab = [];
      L.slice().reverse().forEach(function (l, i) {
        var z = .01 + i * gap, pl = box(0, 0, z, 3, 3, .5, { motif: l.k === 'grid' ? M.tile(.5) : null, shadow: i === 0 }); it.push(pl);
        if (l.k === 'rows') it.push(box(.4, .5, z + .5, 2.2, .5, 1, { motif: M.rack(), shadow: false }), box(.4, 1.6, z + .5, 1.4, .5, 1, { motif: M.rack(), shadow: false }));
        if (l.k === 'boxes') it.push(box(.5, .5, z + .5, 1.1, 1.1, 2, { shadow: false }), box(1.9, 1.4, z + .5, .7, .7, 1, { shadow: false }));
        if (l.k === 'people') it.push(X.person(.9, 1.2, { z: z + .5 }), X.person(1.9, .8, { z: z + .5 }));
        if (l.k === 'nodes') it.push(box(.5, .5, z + .5, .6, .6, 1, { shadow: false }), box(1.9, 1.9, z + .5, .6, .6, 1, { shadow: false }), box(1.1, .7, z + 1, 1, .2, .25, { shadow: false }));
        lab.push({ at: [3, 0, z + .5], t: l.t, s: l.s });
      });
      it = [].concat.apply([], it).map(function (q) { if (q.faces && q !== it[0]) { q.shadow = false; } return q; });
      if (o.squad !== false) it.push(X.person(-1.1, 1.6), X.person(1.6, -1.2), X.person(3.6, 2.3));
      var r = X.render({ items: it, pad: 3 });
      r.labels = o.labels === false ? [] : lab.map(function (l) { var a = anchor(r, l.at); return { x: a[0], y: a[1], t: l.t, s: l.s }; });
      return r;
    },
    /* MINDS: núcleo maior + 8 cubos ligados por barras */
    minds: function (o) {
      o = o || {}; var it = [box(-.75, -.75, 0, 1.5, 1.5, 3, { tone: o.coreTone })], R = o.R || 3, c = .35, P = [[-R, -R], [0, -R], [R, -R], [R, 0], [R, R], [0, R], [-R, R], [-R, 0]];
      var bar = function (x0, y0, x1, y1) { var w = .2; if (y0 === y1) it.push(box(Math.min(x0, x1), y0 - w / 2, .4, Math.abs(x1 - x0), w, .5, { shadow: false })); else it.push(box(x0 - w / 2, Math.min(y0, y1), .4, w, Math.abs(y1 - y0), .5, { shadow: false })); };
      P.forEach(function (p, i) { var q = P[(i + 1) % 8]; if (p[1] === q[1]) bar(Math.min(p[0], q[0]) + c, p[1], Math.max(p[0], q[0]) - c, p[1]); else bar(p[0], Math.min(p[1], q[1]) + c, p[0], Math.max(p[1], q[1]) - c); if (p[0] === 0) bar(0, p[1] < 0 ? p[1] + c : .75, 0, p[1] < 0 ? -.75 : p[1] - c); if (p[1] === 0) bar(p[0] < 0 ? p[0] + c : .75, 0, p[0] < 0 ? -.75 : p[0] - c, 0); });
      P.forEach(function (p) { it.push(box(p[0] - c, p[1] - c, 0, 2 * c, 2 * c, 1.4)); });
      var r = X.render({ items: it, pad: 3 }); r.labels = o.labels ? [(function () { var a = anchor(r, [.75, -.75, 3]); return { x: a[0], y: a[1], t: 'NÚCLEO' }; })()] : []; return r;
    },
    /* ACADEMY: escada crescendo, bloco menor subindo o último degrau */
    academy: function (o) { var it = []; for (var i = 0; i < 5; i++) it.push(box(i, 0, 0, 1, 2, (i + 1) * 1.5, { shadow: i === 0 })); it.push(box(4.25, .7, 7.5, .5, .5, 1, { shadow: false })); return X.render({ items: it, pad: 3 }); },
    /* TSL: notebook aberto sobre placa, casas ao fundo, dois alunos */
    tsl: function (o) {
      o = o || {}; var cp = o.compact, it = [box(0, 0, 0, cp ? 4.6 : 7, cp ? 4 : 5, .5, { motif: M.tile(1) })];
      (cp ? [[.4, .3, 2], [1.9, .3, 3], [3.4, .3, 2]] : [[.4, .3, 2], [1.9, .3, 3], [3.4, .3, 2], [4.9, .3, 2.5]]).forEach(function (c) { it.push(box(c[0], c[1], .5, 1.1, 1.1, c[2], { motif: M.win(), shadow: false }), X.wedge(c[0] - .05, c[1] - .05, .5 + c[2], 1.2, 1.2, 1, { shadow: false, tone: T.soft })); });
      var nx = cp ? 1.4 : 2.3; it.push(box(nx, 2.4, .5, 2, 1.3, .25, { shadow: false, tone: T.soft }), box(nx, 2.4, .75, 2, .12, 2.6, { shadow: false, motif: M.screen(1), tone: T.deep }));
      it.push(X.person(nx - .6, 3.2, { z: .5 }), X.person(cp ? 3.9 : nx + 2.5, cp ? 2.6 : 3.1, { z: .5 }));
      return X.render({ items: it, pad: 3 });
    },
    /* esfera (antigo globo) */
    globe: function () { return X.render({ items: [X.cyl(0, 0, 0, 1.6, 3), box(-2, -2, 0, 4, 4, .5, { motif: M.tile(1) })], pad: 3 }); },
    /* empresas: do MVP à escala, com núcleo de IA visível pelo corte da torre */
    empresas: function (o) {
      o = o || {}; var it = [box(0, 0, 0, 8, 3, .5, { motif: M.tile(1) })], z0 = .5;
      it.push(box(.4, 1.3, z0, 1, 1, 2, { motif: M.win(), shadow: false }), box(1.9, 1, z0, 1.25, 1.25, 4, { motif: M.win(), shadow: false }), box(3.7, .75, z0, 1.5, 1.5, 6, { motif: M.win(), shadow: false }));
      var tx = 5.7, ty = .5, tw = 2, cx = tx + 1, cy = ty + 1;
      it.push(box(tx, ty, z0, tw, tw, 3, { motif: M.win(), shadow: false }));
      it.push(X.prism([[tx, ty], [tx + tw, ty], [tx + tw, cy], [cx, cy], [cx, ty + tw], [tx, ty + tw]], z0 + 3, 4, { motif: M.win(), shadow: false }));
      it.push(box(tx, ty, z0 + 7, tw, tw, 3, { motif: M.win(), shadow: false }));
      it.push(box(cx + .25, cy + .25, z0 + 3, .5, .5, 3, { tone: T.core[o.k == null ? 0 : o.k], shadow: false, hi: false }));
      return X.render({ items: it, pad: 3 });
    },
    /* governo: prédio público em blocos, trilha de auditoria, pilha de processos */
    governo: function (o) {
      o = o || {}; var it = [], W = 5, D = 3, lit = o.lit || 0;
      it.push(box(-.75, -.25, 0, W + 1.5, D + 1.75, 1), box(-.5, -.15, 1, W + 1, D + 1.15, 1, { shadow: false }), box(-.25, 0, 2, W + .5, D + .5, 1, { shadow: false }));
      it.push(box(.25, .25, 3, W - .5, D - 1.25, 5, { motif: M.win(), shadow: false }));
      for (var i = 0; i < 4; i++) it.push(box(.4 + i * 1.3, D - .75, 3, .5, .5, 5, { shadow: false }));
      it.push(box(-.25, -.15, 8, W + .5, D + .3, 1, { shadow: false }), X.wedge(-.25, -.15, 9, W + .5, D + .3, 3, { shadow: false, tone: T.soft }));
      for (i = 0; i < 5; i++) it.push(box(W / 2 - .3, D + 2.2 + i * 1, 0, .6, .6, 1, { tone: i < lit ? T.lit : null }));
      for (i = 0; i < 3; i++) it.push(box(W + 1.4, D - .2, i * .5, 1.5, 1.1, .375, { shadow: i === 0, tone: T.soft }));
      return X.render({ items: it, pad: 3 });
    },
    /* CTA: o © sendo montado; off = deslocamento (unidades) de cada bloco solto */
    cta: function (o) {
      o = o || {}; var B = cBlocks(22), set = {}; B.forEach(function (b) { b.cells.forEach(function (c) { set[c[0] + ',' + c[1]] = 1; }); });
      var done = o.done, loose = done ? [] : B.map(function (b, i) { return { id: b.id, cells: b.cells, dz: o.off ? o.off[i] : b.dz }; });
      return csculpt({ omit: done ? null : function (i, j) { return set[i + ',' + j]; }, loose: loose, rot: o.rot || 0, floor: { x: -1.5, y: -1.5, w: 9, d: 6 }, pad: o.pad });
    },
    ctaBlocks: function () { return cBlocks(22).map(function (b) { return b.dz; }); },
    /* terreno genérico (fundo) */
    terrain: function (o) { o = o || {}; var it = [], n = o.n || 6; for (var j = 0; j < n; j++) for (var i = 0; i < n; i++) { var h = Math.round(1 + 6 * Math.exp(-((i - n * .35) * (i - n * .35) + (j - n * .4) * (j - n * .4)) / (n * .8))); it.push(box(i * .75, j * .75, 0, .75, .75, h, { motif: h > 2 ? M.win() : null, shadow: false })); } return X.render({ items: it, pad: 3, floor: { x: -.5, y: -.5, w: n * .75 + 1, d: n * .75 + 1 } }); }
  };
  /* primitivos da biblioteca */
  var PRIM = {
    cubo: function () { return [box(0, 0, 0, 1.5, 1.5, 3)]; },
    placa: function () { return [box(0, 0, 0, 2.5, 2.5, .5, { motif: M.tile(.5) })]; },
    cilindro: function () { return [X.cyl(0, 0, 0, .9, 4)]; },
    escada: function () { var a = []; for (var i = 0; i < 4; i++) a.push(box(i * .75, 0, 0, .75, 1.5, (i + 1) * 1, { shadow: i === 0 })); return a; },
    'prédio': function () { return [box(0, 0, 0, 1.5, 1.5, 8, { motif: M.win() })]; },
    rack: function () { return [box(0, 0, 0, .9, 1.4, 6, { motif: M.rack() })]; },
    notebook: function () { return [box(0, 0, 0, 1.6, 1.1, .25, { tone: T.soft }), box(0, 0, .25, 1.6, .1, 2.25, { motif: M.screen(1), tone: T.deep, shadow: false })]; },
    pessoa: function () { return X.person(0, 0); }
  };
  G.PXS = { S: S, PRIM: PRIM, cmask: cmask, csculpt: csculpt, anchor: anchor };
})(typeof self !== 'undefined' ? self : window);
