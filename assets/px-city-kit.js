/* CHOSING© — VOLUME EM PIXEL · kit de cena (modo noturno): janelas por tipo de andar, racks, céu/skyline na parede,
   nuvens em contorno, árvores em cacho, postes, carros, pessoas ~16 px, cerca, cerca viva, calçada, chão. Motor: px-city.js */
(function (G) {
  var X = G.PXC, H = X.hash;
  /* ---------- janelas: muda o desenho por tipo de andar; ≤25% acesas, por andar (corrida contígua), nunca ruído ---------- */
  /* o: {type:'grid'|'tall'|'band'|'wide'|'none', bid, fh, lit, m (margem), skip(k,col,row)->cor|null, roof(u,v)} */
  function win(o) {
    var fh = o.fh || 8, M = o.m == null ? 2 : o.m, lr = o.lit == null ? .32 : o.lit;
    return function (k, u, v, c, base) {
      if (k === 0) return o.roof ? o.roof(u, v, c, base) : null;
      var col = Math.floor(u * 2), row = Math.floor(v), fw = c.fw[0];
      if (o.skip) { var sk = o.skip(k, col, row, c, base); if (sk != null) return sk; }
      if (o.type === 'none') return null;
      var fl = Math.floor(row / fh), r = row % fh; if (o.friso && r === fh - 1) return k === 1 ? 5 : 4;
      if (col < M || col >= fw - M) return null;
      var cc = col - M, P, w0, w1, r0, r1, t = o.type;
      if (t === 'grid') { P = 4; w0 = 2; w1 = 3; r0 = 3; r1 = 5; }
      else if (t === 'tall') { P = 6; w0 = 2; w1 = 3; r0 = 2; r1 = 6; }
      else if (t === 'wide') { P = 8; w0 = 2; w1 = 5; r0 = 3; r1 = 5; }
      else if (t === 'band') { P = 8; w0 = 2; w1 = 7; r0 = 3; r1 = 5; }
      var q = cc % P, idx = Math.floor(cc / P), nw = Math.floor((fw - 2 * M) / P);
      if (idx >= nw) return null;
      if (r === r0 - 1 && q >= w0 && q <= w1) return k === 1 ? 5 : 4; /* peitoril */
      if (r < r0 || r > r1 || q < w0 || q > w1) return null;
      if (t === 'band' && (q === w0 + 2 || q === w0 + 3) && idx % 2) return k === 1 ? 5 : 4; /* montante da fita */
      var on = H(o.bid, fl * 7 + k, 11) < lr, st = Math.floor(H(o.bid, fl, k + 3) * nw), ln = 2 + Math.floor(H(o.bid, fl, k + 9) * 4);
      var lit = on && idx >= st && idx < st + ln, onC = H(o.bid, fl * 31 + idx, k) < .3 ? 9 : 7, offC = k === 1 ? 1 : 0;
      c.mark(o.bid + '.' + k + '.' + fl + '.' + idx, onC, offC, lit);
      return lit ? onC : offC;
    };
  }
  /* vidro (pano de vidro): xadrez 50% em área pequena, laje a cada andar, montante nas bordas */
  function glass(k, col, row, fw, fh, a, b) {
    if (row % (fh || 8) === 0) return 5; if (col === a || col === b - 1) return 6;
    return ((col + row) & 1) ? (k === 1 ? 4 : 3) : (k === 1 ? 3 : 2);
  }
  /* ---------- parede de cenário com skyline (silhuetas #111, contorno #262626, janelas em grade #1C1C1C) ---------- */
  function skyline(seed, len, hmin, hmax) {
    var L = [], x = 0, n = 0;
    while (x < len) { var w = 2 * (5 + Math.floor(H(seed, n, 1) * 9)), h = hmin + Math.floor(H(seed, n, 2) * (hmax - hmin)), tp = Math.floor(H(seed, n, 3) * 5); L.push({ s: x, w: w, h: h, t: tp }); x += w - 2 * Math.floor(H(seed, n, 4) * 3); n++; }
    L.sort(function (a, b) { return b.h - a.h; });
    function inB(b, col, row) {
      if (col < b.s || col >= b.s + b.w || row < 0) return false; if (row < b.h) return true;
      var m = col - b.s, cw = b.w;
      if (b.t === 1) return row < b.h + 8 && m >= 4 && m < cw - 4; /* recuo no topo */
      if (b.t === 2) return (row < b.h + 6 && m >= 4 && m < cw - 4) || (row < b.h + 14 && m >= cw / 2 - 1 && m < cw / 2 + 1); /* agulha */
      if (b.t === 3) return row < b.h + 10 && m === 4; /* antena */
      return false;
    }
    return function (col, row, bg) {
      for (var i = L.length - 1; i >= 0; i--) {
        var b = L[i]; if (!inB(b, col, row)) continue;
        if (!inB(b, col - 1, row) || !inB(b, col + 1, row) || !inB(b, col, row + 1) || (row > 0 && !inB(b, col, row - 1))) return 3;
        var m = col - b.s; if (row < b.h - 3 && row > 2 && (b.t === 4 ? row % 6 < 2 : (m % 4 >= 2 && row % 4 === 1))) return 2;
        return 1;
      }
      return bg;
    };
  }
  /* paredes: plano x=0 (vista como face direita) e plano y=0 (face esquerda) */
  function walls(s, A, B, Hh, bg, seed, h0, h1) {
    var sl = skyline(seed, 2 * B + 4, h0 || 26, h1 || 86), sr = skyline(seed + 5, 2 * A + 4, (h0 || 26) + 4, (h1 || 86) + 10);
    s.box(-1, 0, 0, 1, B, Hh, { f: 'R', layer: 0, ol: false, edge: false, t: [bg, bg, bg], m: function (k, u, v) { return sl(2 * B - Math.floor(u * 2), Math.floor(v), bg); } });
    s.box(0, -1, 0, A, 1, Hh, { f: 'L', layer: 0, ol: false, edge: false, t: [bg, bg, bg], m: function (k, u, v) { return sr(Math.floor(u * 2) + 3, Math.floor(v), bg); } });
  }
  var CLOUD = ['.....8888.....', '...88....88...', '.888.......888', '8.............8'.slice(0, 14), '.888888888888.'];
  CLOUD[3] = '8............8';
  function cloud(s, X0, Y0) { var id = s.reg({ layer: 0, ol: false, edge: false }); CLOUD.forEach(function (r, j) { for (var i = 0; i < r.length; i++) if (r[i] === '8') s.dot(X0 + i, Y0 + j, 8, -5e8, id); }); }
  /* ---------- chão: laje de terreno (#111) com mapa de superfícies ---------- */
  function ground(s, x, y, a, b, gm) { return s.box(x, y, -6, a, b, 6, { layer: 1, t: [1, 1, 1], lc: 3, edge: false, m: function (k, u, v) { return k === 0 ? gm(x + u, y + v) : null; } }); }
  /* calçada elevada 2 px, juntas a cada 4 unidades */
  function walk(s, x, y, a, b, o) { o = o || {}; return s.box(x, y, 0, a, b, 2, { layer: 1, t: [3, 2, 1], lc: 5, edge: true, tag: o.tag, m: function (k, u, v) { if (k) return null; var X0 = x + u, Y0 = y + v; return (Math.floor(X0) % 4 === 0 && a > b) || (Math.floor(Y0) % 4 === 0 && b >= a) ? 2 : null; } }); }
  /* cerca viva */
  function hedge(s, x, y, a, b, h, o) { o = o || {}; return s.box(x, y, 0, a, b, h || 4, { t: [6, 5, 4], lc: 8, tag: o.tag, m: function (k, u, v) { if (k === 0) return ((Math.floor(u * 2) + Math.floor(v * 2)) % 3 === 0) ? 7 : null; return (k === 1 && Math.floor(v) === (h || 4) - 1 && Math.floor(u * 2) % 3 === 0) ? 6 : null; } }); }
  /* cerca: postes + 2 travessas, vazada */
  function fence(s, x, y, len, axis, o) {
    o = o || {}; var g = 'f' + Math.random();
    for (var i = 0; i <= len; i += 2) s.box(axis === 'x' ? x + i : x, axis === 'x' ? y : y + i, 0, .5, .5, 6, { g: g, t: [7, 6, 5], ol: false, edge: false, tag: o.tag });
    [2, 5].forEach(function (z) { s.box(x, y, z, axis === 'x' ? len + .5 : .5, axis === 'x' ? .5 : len + .5, 1, { g: g, t: [7, 6, 5], tag: o.tag }); });
  }
  /* ---------- árvores: copa redonda #D4D4D2 com sombra interna #8C8C8C, em cachos; dois tipos ---------- */
  function treeRows(kind, r) {
    var rows = [], rx = kind === 'cyp' ? 2.6 : r, ry = kind === 'cyp' ? r : r, W = Math.ceil(rx) * 2 + 1, Hc = Math.ceil(ry) * 2 + 1, cx = Math.floor(W / 2), cy = Math.floor(Hc / 2);
    for (var j = 0; j < Hc; j++) { var row = ''; for (var i = 0; i < W; i++) { var dx = (i - cx) / (rx + .45), dy = (j - cy) / (ry + .45), d = dx * dx + dy * dy; if (d > 1) { row += '.'; continue; } var sx = (i - cx + 1.3) / (rx + .45), sy = (j - cy + 1.3) / (ry + .45); row += (i === cx - Math.round(rx / 2) && j === cy - Math.round(ry / 2)) ? '9' : (sx * sx + sy * sy > 1 ? '6' : '7'); } rows.push(row); }
    var tr = kind === 'cyp' ? 2 : 3; for (j = 0; j < tr; j++) rows.push('.'.repeat(cx) + '6' + '.'.repeat(W - cx - 1));
    return { rows: rows, ax: cx, ay: rows.length - 1 };
  }
  var TCACHE = {};
  function tree(s, x, y, kind, r, o) { var key = kind + r, t = TCACHE[key] || (TCACHE[key] = treeRows(kind, r)); return s.spr(x, y, 0, t.rows, t.ax, t.ay, o); }
  /* cacho: 2–3 copas sobrepostas */
  function clump(s, x, y, n, o) { var P = [[0, 0, 4], [1.6, -1.2, 3], [-1.4, 1.4, 3]]; for (var i = 0; i < (n || 3); i++) tree(s, x + P[i][0], y + P[i][1], 'round', P[i][2], o); }
  /* poste */
  var LAMP = ['.88.', '8998', '.88.', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '.6..', '666.'];
  function lamp(s, x, y, z, o) { return s.spr(x, y, z || 0, LAMP, 1, LAMP.length - 1, o); }
  /* ---------- pessoas (~16 px): contorno claro; time CHOSING = camiseta #000 com © de 2 px ---------- */
  var P_TEAM = ['..888..', '.84448.', '.86668.', '.86668.', '..868..', '.80008.', '8000008', '8008808', '8000008', '6800086', '.80008.', '.83838.', '.83838.', '.83838.', '.88.88.'];
  var P_HAT = ['..777..', '.79777.', '8866688', '.86668.', '..868..', '.80008.', '8000008', '8008808', '8000008', '6800086', '.80008.', '.83838.', '.83838.', '.83838.', '.88.88.'];
  var P_BACK = ['..888..', '.84448.', '.84448.', '.84448.', '..868..', '.80008.', '8000008', '8000008', '8000008', '6800086', '.80008.', '.83838.', '.83838.', '.83838.', '.88.88.'];
  var P_ARM = ['..777..6', '.797778.', '8866688.', '.866688.', '..86808.', '.80008..', '8000008.', '8008808.', '8000008.', '680008..', '.80008..', '.83838..', '.83838..', '.83838..', '.88.88..'];
  var P_CIV = ['..888..', '.84448.', '.86668.', '.86668.', '..868..', '.85558.', '8555558', '8555558', '8555558', '6855586', '.85558.', '.83838.', '.83838.', '.83838.', '.88.88.'];
  function person(s, x, y, z, kind, o) { var R = { team: P_TEAM, hat: P_HAT, back: P_BACK, arm: P_ARM, civ: P_CIV }[kind || 'team']; return s.spr(x, y, z || 0, R, 3, R.length - 1, o); }
  /* ---------- carro comum: carroceria + cabine, faróis #FFF, rodas ---------- */
  function car(s, x, y, axis, o) {
    o = o || {}; var g = o.g || ('car' + Math.random()), L = 7, Wd = 4, cab = 4, z = 1, dark = o.t || [4, 3, 2];
    var bx = axis === 'x' ? L : Wd, by = axis === 'x' ? Wd : L;
    var gw = { g: g + 'w', t: [0, 0, 0], ol: true, lc: 6, tag: o.tag };
    if (axis === 'x') { s.box(x + 1, y, 0, 2, Wd, 2, gw); s.box(x + L - 3, y, 0, 2, Wd, 2, gw); } else { s.box(x, y + 1, 0, Wd, 2, 2, gw); s.box(x, y + L - 3, 0, Wd, 2, 2, gw); }
    var front = o.front == null ? 1 : o.front; /* 1 = frente para +eixo */
    s.box(x, y, z, bx, by, 3, { g: g, t: dark, tag: o.tag, m: function (k, u, v, c) { var col = Math.floor(u * 2), row = Math.floor(v); if (row === 1 && ((axis === 'x' && k === 2 && front > 0) || (axis === 'y' && k === 1 && front > 0)) && (col === 1 || col === c.fw[0] - 2)) return 9; if (row === 1 && k === (axis === 'x' ? 1 : 2) && (col === (front > 0 ? c.fw[0] - 1 : 0))) return 6; return null; } });
    var cx0 = axis === 'x' ? x + (front > 0 ? 1 : 2) : x + .5, cy0 = axis === 'y' ? y + (front > 0 ? 1 : 2) : y + .5;
    s.box(cx0, cy0, z + 3, axis === 'x' ? cab : Wd - 1, axis === 'y' ? cab : Wd - 1, 3, { g: g, t: dark, tag: o.tag, m: function (k, u, v, c) { if (k === 0) return null; var col = Math.floor(u * 2), row = Math.floor(v), fw = c.fw[0]; if (row >= 1 && col >= 1 && col < fw - 1 && col !== Math.floor(fw / 2)) return row === 1 && col % 3 === 1 ? 7 : 6; return null; } });
  }
  /* placa de texto em face (letras em pixel 3×5, cisalhadas 2:1 com a face) */
  function signM(str, colTxt, colBg, pad) { var T = X.text(str), P = pad == null ? 2 : pad; return { w: T.w + 2 * P, h: 5 + 2 * P + (str.indexOf('Ã') >= 0 ? 2 : 0) + (str.indexOf('Ç') >= 0 ? 1 : 0), fn: function (col, rowTop) { return T.has(col - P, rowTop - P - (str.indexOf('Ã') >= 0 ? 2 : 0)) ? colTxt : colBg; } }; }
  G.PXK = { win: win, glass: glass, skyline: skyline, walls: walls, cloud: cloud, ground: ground, walk: walk, hedge: hedge, fence: fence, tree: tree, clump: clump, lamp: lamp, person: person, car: car, signM: signM, treeRows: treeRows };
})(typeof self !== 'undefined' ? self : window);
