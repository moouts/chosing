/* CHOSING© — VOLUME EM PIXEL · modo noturno (referência 06). Motor de cena isométrica 2:1 em 1×.
   Mundo em unidades inteiras: x → (+2,+1) px, y → (−2,+1) px, z → (0,−1) px. sx = OX + 2(x−y), sy = OY + (x+y) − z.
   Toda aresta inclinada anda 2 px na horizontal para 1 px na vertical; verticais retas. Losango de piso 32×16 = 16 unidades.
   Rasterização por inversão exata da projeção (centro do pixel), z-buffer (profundidade x+y+2z), contorno CLARO de 1 px
   na silhueta e nas arestas principais (topo/lado, quina frontal). Saída: índices da rampa de 10 cinzas. Sem antialias. */
(function (G) {
  var PAL = ['#000000', '#111111', '#1C1C1C', '#262626', '#3A3A3A', '#5C5C5C', '#8C8C8C', '#D4D4D2', '#F5F5F3', '#FFFFFF'];
  var TONE = [4, 3, 2]; /* topo #3A3A3A · esquerda #262626 · direita #1C1C1C */
  function hash(a, b, c) { var h = (a | 0) * 374761393 + (b | 0) * 668265263 + (c | 0) * 362437 | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16; return (h >>> 0) / 4294967296; }
  function Scene(W, H, OX, OY) {
    var N = W * H, s = { W: W, H: H, OX: OX, OY: OY, px: new Uint8Array(N).fill(255), Z: new Float32Array(N).fill(-1e9), ID: new Int32Array(N), FK: new Int8Array(N).fill(-1), O: [null], G: {}, marks: [] };
    s.proj = function (x, y, z) { return [OX + 2 * (x - y), OY + x + y - (z || 0)]; };
    /* objeto: layer 0 parede · 1 chão · 2 objetos; ol = contorno de silhueta; edge = arestas internas; lc = cor da linha */
    s.reg = function (o) {
      o = o || {}; if (o.g != null && s.G[o.g]) return s.G[o.g];
      var r = { layer: o.layer == null ? 2 : o.layer, ol: o.ol !== false, edge: o.edge !== false, lc: o.lc == null ? 8 : o.lc, round: !!o.round, tag: o.tag, tol: o.tol == null ? .01 : o.tol };
      s.O.push(r); var id = s.O.length - 1; if (o.g != null) s.G[o.g] = id; return id;
    };
    var cur = { i: 0, id: 0 };
    var ctx = { mark: function (key, on, off, lit) { s.marks.push({ k: key, i: cur.i, id: cur.id, on: on, off: off, lit: !!lit }); }, hash: hash };
    function put(i, d, id, k, col) { if (d < s.Z[i] - 1e-4) return; s.Z[i] = d; s.ID[i] = id; s.FK[i] = k; s.px[i] = col; }
    function tone(o, k) { return (o.t || TONE)[k]; }
    function shade(o, k, u, v, i, id, extra) { var c = tone(o, k); if (o.m) { cur.i = i; cur.id = id; ctx.fw = extra; var r = o.m(k, u, v, ctx, c); if (r === -1) return -1; if (r != null) c = r; } return c; }
    /* caixa alinhada à grade: faces topo (k0), esquerda +y (k1), direita +x (k2) */
    s.box = function (x, y, z, a, b, h, o) {
      o = o || {}; var id = s.reg(o), X1 = x + a, Y1 = y + b, Z1 = z + h, f = o.f || 'TLR', fT = f.indexOf('T') >= 0 && a > 0 && b > 0, fL = f.indexOf('L') >= 0 && h > 0, fR = f.indexOf('R') >= 0 && h > 0;
      var x0 = Math.max(0, Math.floor(OX + 2 * (x - Y1)) - 1), x1 = Math.min(W - 1, Math.ceil(OX + 2 * (X1 - y)) + 1), y0 = Math.max(0, Math.floor(OY + x + y - Z1) - 1), y1 = Math.min(H - 1, Math.ceil(OY + X1 + Y1 - z) + 1);
      for (var py = y0; py <= y1; py++) for (var px = x0; px <= x1; px++) {
        var U = (px + .5 - OX) / 2, V = py + .5 - OY, i = py * W + px, xx, yy, zz, c;
        if (fT) { xx = (U + V + Z1) / 2; yy = (V + Z1 - U) / 2; if (xx >= x && xx < X1 && yy >= y && yy < Y1) { c = shade(o, 0, xx - x, yy - y, i, id, [a, b]); if (c >= 0) put(i, xx + yy + 2 * Z1, id, 0, c); continue; } }
        if (fL) { xx = U + Y1; zz = U + 2 * Y1 - V; if (xx >= x && xx < X1 && zz >= z && zz < Z1) { c = shade(o, 1, xx - x, zz - z, i, id, [2 * a, h]); if (c >= 0) put(i, xx + Y1 + 2 * zz, id, 1, c); continue; } }
        if (fR) { yy = X1 - U; zz = 2 * X1 - U - V; if (yy >= y && yy < Y1 && zz >= z && zz < Z1) { c = shade(o, 2, Y1 - yy, zz - z, i, id, [2 * b, h]); if (c >= 0) put(i, X1 + yy + 2 * zz, id, 2, c); } }
      }
      return id;
    };
    /* cilindro vertical (raio r em unidades): elipse 2:1 exata; lado esquerdo/direito pela normal */
    s.cyl = function (cx, cy, z, r, h, o) {
      o = o || {}; o.round = true; var id = s.reg(o), c0 = s.proj(cx, cy, z), R = 2 * Math.SQRT2 * r + 2;
      var x0 = Math.max(0, Math.floor(c0[0] - R)), x1 = Math.min(W - 1, Math.ceil(c0[0] + R)), y0 = Math.max(0, Math.floor(c0[1] - h - r * 1.5 - 2)), y1 = Math.min(H - 1, Math.ceil(c0[1] + r * 1.5 + 2));
      for (var py = y0; py <= y1; py++) for (var px = x0; px <= x1; px++) {
        var U = (px + .5 - OX) / 2, V = py + .5 - OY, X0 = (U + V + z) / 2, Y0 = (V + z - U) / 2, A = X0 - cx, B = Y0 - cy, D = 4 * (A + B) * (A + B) - 8 * (A * A + B * B - r * r);
        if (D < 0) continue; var sq = Math.sqrt(D), t1 = (-2 * (A + B) - sq) / 4, t2 = (-2 * (A + B) + sq) / 4, tz1 = h / 2, lo = Math.max(t1, 0), hi = Math.min(t2, tz1);
        if (hi < lo) continue; var top = tz1 <= t2, t = hi, X = X0 + t, Y = Y0 + t, Zz = z + 2 * t, i = py * W + px, k = top ? 0 : ((Y - cy) > (X - cx) ? 1 : 2);
        var c = shade(o, k, top ? X - cx : Math.atan2(Y - cy, X - cx), top ? Y - cy : Zz - z, i, id, [r, h]); if (c >= 0) put(i, X + Y + 2 * Zz, id, k, c);
      }
      return id;
    };
    /* cúpula: meio elipsoide (raio r, altura hz em px) sobre z */
    s.dome = function (cx, cy, z, r, hz, o) {
      o = o || {}; o.round = true; var id = s.reg(o), c0 = s.proj(cx, cy, z), R = 2 * Math.SQRT2 * r + 2;
      var x0 = Math.max(0, Math.floor(c0[0] - R)), x1 = Math.min(W - 1, Math.ceil(c0[0] + R)), y0 = Math.max(0, Math.floor(c0[1] - hz - r * 1.5 - 2)), y1 = Math.min(H - 1, Math.ceil(c0[1] + r * 1.5 + 2));
      var qa = 2 / (r * r) + 4 / (hz * hz);
      for (var py = y0; py <= y1; py++) for (var px = x0; px <= x1; px++) {
        var U = (px + .5 - OX) / 2, V = py + .5 - OY, X0 = (U + V + z) / 2, Y0 = (V + z - U) / 2, A = X0 - cx, B = Y0 - cy, qb = 2 * (A + B) / (r * r), qc = (A * A + B * B) / (r * r) - 1, D = qb * qb - 4 * qa * qc;
        if (D < 0) continue; var t = (-qb + Math.sqrt(D)) / (2 * qa); if (t < 0) continue;
        var X = X0 + t, Y = Y0 + t, Zz = z + 2 * t, el = (Zz - z) / hz, i = py * W + px, k = el > .8 ? 0 : ((Y - cy) > (X - cx) ? 1 : 2);
        var c = shade(o, k, Math.atan2(Y - cy, X - cx), el, i, id, [r, hz]); if (c >= 0) put(i, X + Y + 2 * Zz, id, k, c);
      }
      return id;
    };
    /* sprite de pé (billboard) com âncora no ponto do mundo; rows: strings de índices da rampa ('.' = vazio) */
    s.spr = function (x, y, z, rows, ax, ay, o) {
      o = o || {}; if (o.ol == null) o.ol = false; if (o.edge == null) o.edge = false; var id = s.reg(o), p = s.proj(x, y, z), bx = Math.floor(p[0]) - ax, by = Math.floor(p[1]) - ay, d0 = x + y + 2 * (z || 0) + (o.bias || 0), fl = o.flip;
      for (var r = 0; r < rows.length; r++) { var row = rows[r]; for (var q = 0; q < row.length; q++) { var ch = row[fl ? row.length - 1 - q : q]; if (ch === '.' || ch === ' ') continue; var X = bx + q, Y = by + r; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; put(Y * W + X, d0 + 2 * (ay - r) * (o.flat ? 0 : 1), id, 3, +ch); } }
      return id;
    };
    /* pixel solto em tela (nuvens etc.), profundidade dada */
    s.dot = function (X, Y, col, d, id) { if (X < 0 || Y < 0 || X >= W || Y >= H) return; put(Y * W + X, d, id || s.reg({ ol: false, edge: false, layer: 0 }), 3, col); };
    /* contorno claro + arestas internas */
    s.finish = function () {
      var out = new Uint8Array(s.px), ID = s.ID, Z = s.Z, FK = s.FK, O = s.O, line = new Uint8Array(N);
      for (var y = 0; y < H; y++) for (var x = 0; x < W; x++) {
        var i = y * W + x, id = ID[i]; if (!id) continue; var o = O[id]; if (!o.ol && !o.edge) continue; var L = false;
        if (o.ol) for (var q = 0; q < 4 && !L; q++) {
          var X = x + (q === 0 ? 1 : q === 1 ? -1 : 0), Y = y + (q === 2 ? 1 : q === 3 ? -1 : 0); if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
          var j = Y * W + X, jd = ID[j]; if (!jd) { L = true; break; } if (jd === id) continue; var oj = O[jd];
          if (oj.layer < o.layer || (oj.layer === o.layer && Z[j] < Z[i] - o.tol)) L = true;
        }
        if (!L && o.edge) { var k = FK[i]; if (k === 0 && y + 1 < H && ID[i + W] === id && FK[i + W] > 0 && FK[i + W] < 3) L = true; else if (k === 2 && !o.round && x > 0 && ID[i - 1] === id && FK[i - 1] === 1) L = true; }
        if (L) { out[i] = o.lc; line[i] = 1; }
      }
      s.out = out; s.line = line;
      /* marcas sobreviventes (pixel ainda do objeto e não virou linha) */
      s.marks = s.marks.filter(function (m) { return ID[m.i] === m.id && !line[m.i]; });
      return s;
    };
    return s;
  }
  /* fonte em pixel 3×5 (placas, numeração) */
  var F35 = { '0': '111101101101111', '1': '010110010010111', '2': '111001111100111', '3': '111001111001111', '4': '101101111001001', '5': '111100111001111', '6': '111100111101111', '7': '111001001001001', '8': '111101111101111', '9': '111101111001111', 'A': '111101111101101', 'C': '111100100100111', 'E': '111100110100111', 'G': '111100101101111', 'H': '101101111101101', 'I': '111010010010111', 'M': '101111111101101', 'N': '110101101101101', 'O': '111101101101111', 'R': '110101110101101', 'S': '111100111001111', 'T': '111010010010010', 'U': '101101101101111', '/': '001001010100100', ' ': '000000000000000' };
  /* mede/rasteriza texto: devolve função (cx, cy) → bool em coordenadas locais (cx da esquerda, cy de cima) */
  function text(str) {
    var cells = [], x = 0;
    for (var n = 0; n < str.length; n++) {
      var ch = str[n];
      if (ch === '©') { ['01110', '10001', '10100', '10001', '01110'].forEach(function (r, j) { for (var i = 0; i < 5; i++) if (r[i] === '1') cells.push([x + i, j]); }); x += 6; continue; }
      var base = ch === 'Ç' ? 'C' : ch === 'Ã' ? 'A' : ch, g = F35[base] || F35[' '];
      for (var j = 0; j < 5; j++) for (var i = 0; i < 3; i++) if (g[j * 3 + i] === '1') cells.push([x + i, j]);
      if (ch === 'Ç') cells.push([x + 1, 5]); if (ch === 'Ã') { cells.push([x + 1, -2], [x + 2, -2], [x, -1], [x + 1, -1]); }
      x += 4;
    }
    var set = {}; cells.forEach(function (c) { set[c[0] + ',' + c[1]] = 1; });
    return { w: x - 1, h: 5, has: function (cx, cy) { return !!set[cx + ',' + cy]; } };
  }
  /* saída: canvas 1× (fundo opcional) */
  function toCanvas(s, bg, mk) {
    var c = mk ? mk(s.W, s.H) : document.createElement('canvas'); c.width = s.W; c.height = s.H; var x = c.getContext('2d'), id = x.createImageData(s.W, s.H), rgb = PAL.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; }), B = bg == null ? null : rgb[bg];
    for (var i = 0; i < s.W * s.H; i++) { var p = s.out[i], q = i * 4, v = p === 255 ? B : rgb[p]; if (!v) continue; id.data[q] = v[0]; id.data[q + 1] = v[1]; id.data[q + 2] = v[2]; id.data[q + 3] = 255; }
    x.putImageData(id, 0, 0); return c;
  }
  G.PXC = { PAL: PAL, TONE: TONE, Scene: Scene, hash: hash, text: text, toCanvas: toCanvas };
})(typeof self !== 'undefined' ? self : window);
