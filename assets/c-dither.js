/* CHOSING© — C pixelado: dither no tamanho final.
   A sprite (c-anim-v6.webp, 101 quadros de 300px, 13 colunas) é usada só como fonte de luminância;
   cada quadro é reduzido para a grade de células (média por célula), passa pelo Bayer 8×8 e vira quadrados inteiros.
   Usado pelo loader (intro-c.js, também dentro do Worker) e pela página "Moletom CHOSING". */
(function (G) {
  var B8 = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
  var META = { count: 101, fs: 300, cols: 13, crop: { x: 46, y: 36, s: 218 }, inset: 2 };
  function bay(x, y) { return (B8[(y & 7) * 8 + (x & 7)] + .5) / 64; }
  function canvas(w, h) {
    if (typeof OffscreenCanvas !== 'undefined') return new OffscreenCanvas(w, h);
    var c = document.createElement('canvas'); c.width = w; c.height = h; return c;
  }
  /* curva de tom do C (a mesma do loader) */
  function tone(L) { return Math.min(1, Math.pow(Math.max(0, L - .07) / .93, .85) * 1.35); }
  /* luminância média por célula do quadro k, numa grade n×n; recorte inteiro, com margem interna para nunca pegar o vizinho */
  var work = null;
  function lum(src, k, n, crop) {
    crop = crop || META.crop;
    var fx = (k % META.cols) * META.fs, fy = Math.floor(k / META.cols) * META.fs, I = META.inset;
    var x = Math.max(I, Math.round(crop.x)), y = Math.max(I, Math.round(crop.y));
    var s = Math.min(Math.round(crop.s), META.fs - I - x, META.fs - I - y);
    if (!work) work = canvas(n, n);
    if (work.width !== n) work.width = n; if (work.height !== n) work.height = n;
    var c = work.getContext('2d', { willReadFrequently: true });
    c.clearRect(0, 0, n, n); c.imageSmoothingEnabled = true; c.imageSmoothingQuality = 'high';
    /* reduz em etapas de no máximo 2× para a média ser fiel (sem saltar pixels) */
    var srcC = src, sx = fx + x, sy = fy + y, ss = s, tmp;
    while (ss / n > 2) {
      var m = Math.max(n, Math.ceil(ss / 2)); tmp = canvas(m, m); var tc = tmp.getContext('2d');
      tc.imageSmoothingEnabled = true; tc.imageSmoothingQuality = 'high'; tc.drawImage(srcC, sx, sy, ss, ss, 0, 0, m, m);
      srcC = tmp; sx = 0; sy = 0; ss = m;
    }
    c.drawImage(srcC, sx, sy, ss, ss, 0, 0, n, n);
    var d = c.getImageData(0, 0, n, n).data, L = new Float32Array(n * n);
    for (var i = 0; i < n * n; i++) { var o = i * 4; L[i] = (d[o] * .3 + d[o + 1] * .59 + d[o + 2] * .11) / 255 * (d[o + 3] / 255); }
    return L;
  }
  /* Bayer 8×8 com piso de luminância (abaixo do piso = preto, o ruído do fundo não vira pixel) */
  function dither(L, n, floor) {
    floor = floor == null ? .12 : floor; var g = new Uint8Array(n * n);
    for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) { var v = L[y * n + x]; g[y * n + x] = v >= floor && tone(v) > bay(x, y) ? 1 : 0; }
    return g;
  }
  /* remove células acesas sem nenhuma vizinha acesa (8 direções) */
  function isolated(g, w, h) {
    h = h || w; var out = new Uint8Array(g);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      if (!g[y * w + x]) continue; var has = 0;
      for (var j = -1; j <= 1 && !has; j++) for (var i = -1; i <= 1; i++) {
        if (!i && !j) continue; var X = x + i, Y = y + j;
        if (X >= 0 && Y >= 0 && X < w && Y < h && g[Y * w + X]) { has = 1; break; }
      }
      if (!has) out[y * w + x] = 0;
    }
    return out;
  }
  /* remove grupos (8 direções) com menos de min células */
  function small(g, w, h, min) {
    var out = new Uint8Array(g), seen = new Uint8Array(g.length), st = [], comp = [];
    for (var p = 0; p < g.length; p++) {
      if (!g[p] || seen[p]) continue; st.length = 0; comp.length = 0; st.push(p); seen[p] = 1;
      while (st.length) {
        var q = st.pop(); comp.push(q); var x = q % w, y = (q / w) | 0;
        for (var j = -1; j <= 1; j++) for (var i = -1; i <= 1; i++) {
          var X = x + i, Y = y + j; if (X < 0 || Y < 0 || X >= w || Y >= h) continue;
          var r = Y * w + X; if (g[r] && !seen[r]) { seen[r] = 1; st.push(r); }
        }
      }
      if (comp.length < min) for (var k = 0; k < comp.length; k++) out[comp[k]] = 0;
    }
    return out;
  }
  function bbox(g, w, h) {
    h = h || w; var b = { x0: w, y0: h, x1: -1, y1: -1 };
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (g[y * w + x]) {
      if (x < b.x0) b.x0 = x; if (x > b.x1) b.x1 = x; if (y < b.y0) b.y0 = y; if (y > b.y1) b.y1 = y;
    }
    return b.x1 < 0 ? null : b;
  }
  function clip(g, w, h, b) {
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (x < b.x0 || x > b.x1 || y < b.y0 || y > b.y1) g[y * w + x] = 0;
    return g;
  }
  /* uma grade limpa (piso + isoladas [+ grupos pequenos]) */
  function frame(src, k, n, o) {
    o = o || {}; var g = isolated(dither(lum(src, k, n, o.crop), n, o.floor), n, n);
    if (o.minGroup > 1) g = small(g, n, n, o.minGroup);
    return g;
  }
  /* os 101 quadros pré-calculados, recortados na caixa do C:
     altura pela caixa do quadro 0; largura pela união dos quadros (o C gira, o quadro 0 não é o mais largo); 1 célula de folga */
  function frames(src, n, o) {
    o = o || {}; var grids = [], U = null;
    for (var k = 0; k < META.count; k++) {
      var g = frame(src, k, n, o); grids.push(g); var b = bbox(g, n);
      if (b) U = U ? { x0: Math.min(U.x0, b.x0), x1: Math.max(U.x1, b.x1) } : { x0: b.x0, x1: b.x1 };
    }
    var b0 = bbox(grids[0], n) || { y0: 0, y1: n - 1 };
    var box = { x0: Math.max(0, (U ? U.x0 : 0) - 1), x1: Math.min(n - 1, (U ? U.x1 : n - 1) + 1), y0: Math.max(0, b0.y0 - 1), y1: Math.min(n - 1, b0.y1 + 1) };
    for (var i = 0; i < grids.length; i++) clip(grids[i], n, n, box);
    return { n: n, grids: grids, box: box };
  }
  /* corta a grade na própria caixa → {g, w, h} */
  function trim(g, n) {
    var b = bbox(g, n); if (!b) return { g: new Uint8Array(0), w: 0, h: 0 };
    var w = b.x1 - b.x0 + 1, h = b.y1 - b.y0 + 1, out = new Uint8Array(w * h);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) out[y * w + x] = g[(y + b.y0) * n + x + b.x0];
    return { g: out, w: w, h: h };
  }
  /* desenha: cada célula acesa = quadrado sólido de tamanho inteiro, em coordenadas inteiras, sem suavização */
  function draw(ctx, g, w, h, cell, gap, color, x0, y0) {
    ctx.imageSmoothingEnabled = false; ctx.fillStyle = color;
    var sq = Math.max(1, cell - (gap || 0)); x0 = Math.round(x0 || 0); y0 = Math.round(y0 || 0);
    for (var y = 0; y < h; y++) { var py = y0 + y * cell; for (var x = 0; x < w; x++) if (g[y * w + x]) ctx.fillRect(x0 + x * cell, py, sq, sq); }
  }
  /* SVG: sem respiro, corridas horizontais unidas num path; com respiro, um quadrado por célula */
  function svgPath(g, w, h, cell, gap, x0, y0) {
    var d = '', sq = cell - (gap || 0); x0 = x0 || 0; y0 = y0 || 0;
    for (var y = 0; y < h; y++) {
      var x = 0;
      while (x < w) {
        if (!g[y * w + x]) { x++; continue; }
        if (gap) { d += 'M' + (x0 + x * cell) + ' ' + (y0 + y * cell) + 'h' + sq + 'v' + sq + 'h-' + sq + 'z'; x++; continue; }
        var e = x; while (e < w && g[y * w + e]) e++;
        var L = (e - x) * cell; d += 'M' + (x0 + x * cell) + ' ' + (y0 + y * cell) + 'h' + L + 'v' + cell + 'h-' + L + 'z'; x = e;
      }
    }
    return d;
  }
  /* ---------- modo "massa" (VOLUME EM PIXEL): falhas por ruído azul, divisões cavadas, silhueta limpa ---------- */
  var BN = {};
  function blueMap(seed) {
    if (BN[seed]) return BN[seed];
    var S = 64, N = S * S, s = seed >>> 0 || 1, rnd = function () { s = (s * 16807) % 2147483647; return s / 2147483647; }, a = new Float32Array(N), b = new Float32Array(N), i, x, y;
    for (i = 0; i < N; i++) a[i] = rnd();
    /* passa-alta leve + um pouco de média local: buracos espalhados, em aglomerados pequenos (sem padrão regular) */
    for (y = 0; y < S; y++) for (x = 0; x < S; x++) {
      var m = 0; for (var j = -1; j <= 1; j++) for (var k = -1; k <= 1; k++) if (j || k) m += a[((y + j + S) % S) * S + (x + k + S) % S];
      b[y * S + x] = a[y * S + x] * .5 + m / 8 * .5;
    }
    var idx = Array.from({ length: N }, function (_, q) { return q; }).sort(function (p, q) { return b[p] - b[q]; }), out = new Float32Array(N);
    for (i = 0; i < N; i++) out[idx[i]] = (i + .5) / N;
    return (BN[seed] = out);
  }
  function blue(x, y, seed) { return blueMap(seed || 1)[(y & 63) * 64 + (x & 63)]; }
  /* T: preenchimento por célula (topo 1, esquerda .85, direita .60, sombra .15; 0 = cavado), ID: face (-1 fundo, -2 sombra), Z: profundidade */
  function mass(T, ID, Z, w, h, o) {
    o = o || {}; var seed = o.seed || 1, drop = o.edge == null ? .12 : o.edge, out = new Uint8Array(w * h), N4 = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = y * w + x, id = ID[i]; if (id === -1) continue;
      var n = blue(x, y, seed), lit;
      if (id === -2) {
        var near = false; for (var b2 = -2; b2 <= 2 && !near; b2++) for (var a2 = -2; a2 <= 2; a2++) { var X = x + a2, Y = y + b2; if (X >= 0 && Y >= 0 && X < w && Y < h && ID[Y * w + X] >= 0) { near = true; break; } }
        lit = near && n < T[i];
      } else {
        var f = T[i]; lit = f > 0 && n < f; if (id >= 1e6) { out[i] = 1; continue; }
        var edge = false, cut = false;
        for (var q = 0; q < 4; q++) {
          var X2 = x + N4[q][0], Y2 = y + N4[q][1], j2 = X2 < 0 || Y2 < 0 || X2 >= w || Y2 >= h ? -1 : Y2 * w + X2, nid = j2 < 0 ? -1 : ID[j2];
          if (nid < 0) edge = true;
          else if (nid !== id && (T[j2] > f + 1e-6 || (Math.abs(T[j2] - f) < 1e-6 && Z[j2] > Z[i]))) cut = true;
        }
        if (edge && f > 0) lit = n >= drop;
        if (cut && !o.noCut) lit = false;
      }
      out[i] = lit ? 1 : 0;
    }
    /* limpeza: nenhuma célula solta */
    var g = new Uint8Array(out);
    for (y = 0; y < h; y++) for (x = 0; x < w; x++) {
      i = y * w + x; if (!out[i]) continue; var has = false;
      for (var b3 = -1; b3 <= 1 && !has; b3++) for (var a3 = -1; a3 <= 1; a3++) { if (!a3 && !b3) continue; var X3 = x + a3, Y3 = y + b3; if (X3 >= 0 && Y3 >= 0 && X3 < w && Y3 < h && out[Y3 * w + X3]) { has = true; break; } }
      if (!has) g[i] = 0;
    }
    return g;
  }
  /* célula com respiro: quadrado = 72% do passo, sempre inteiro */
  function sqGap(cell, ratio) { var sq = Math.max(1, Math.round(cell * (ratio || .72))); return Math.max(0, cell - sq); }
  G.CDither = { META: META, B8: B8, bay: bay, tone: tone, lum: lum, dither: dither, isolated: isolated, small: small, bbox: bbox, clip: clip, frame: frame, frames: frames, trim: trim, draw: draw, svgPath: svgPath, blue: blue, mass: mass, sqGap: sqGap, RATIO: .72 };
})(typeof self !== 'undefined' ? self : window);
