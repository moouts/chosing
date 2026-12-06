/* CHOSING© — VOLUME EM PIXEL · critério de pixel art isométrica 2:1 (referência de técnica: Habbo; nenhum sprite copiado).
   Mundo: x, y em tiles (losango 32×16 px em 1×), z em unidades de 8 px. Projeção exata: sx = (x − y)·16, sy = (x + y)·8 − z·8.
   Toda aresta inclinada anda 2 px na horizontal para 1 px na vertical; verticais retas. Saída em 1× (índices da paleta),
   ampliada só por fator inteiro (vizinho mais próximo).
   Pipeline: faces → tom da paleta por orientação → contorno #000 por objeto → brilho de aresta #FFF → motivos por máscara. */
(function (G) {
  /* paleta exclusiva (7 tons) */
  var PAL = ['#000000', '#111111', '#262626', '#8C8C8C', '#D4D4D2', '#F5F5F3', '#FFFFFF', '#000000']; /* 7 = contorno (no modo noturno vira #F5F5F3, ver manual-vox.js) */
  var K = { ink: 0, floor: 1, dark: 2, mid: 3, light2: 4, top: 5, white: 6 };
  var TONE = [5, 3, 2]; /* topo, esquerda, direita */
  var TW = 16, TH = 8, ZH = 8;
  function proj(p) { return [(p[0] - p[1]) * TW, (p[0] + p[1]) * TH - p[2] * ZH]; }
  function depth(p) { return p[0] + p[1] + 2 * p[2]; }
  /* ---------- primitivos (faces 3D) ---------- */
  function prism(poly, z0, h, o) {
    o = o || {}; var n = poly.length, F = [], top = [], bot = [];
    for (var i = 0; i < n; i++) { top.push([poly[i][0], poly[i][1], z0 + h]); bot.push([poly[i][0], poly[i][1], z0]); }
    F.push({ v: top }); F.push({ v: bot.slice().reverse() });
    for (i = 0; i < n; i++) { var j = (i + 1) % n; F.push({ v: [bot[i], bot[j], top[j], top[i]] }); }
    return obj(F, o);
  }
  function obj(F, o) { o = o || {}; return { faces: F, tone: o.tone, motif: o.motif, group: o.group, shadow: o.shadow !== false, hi: o.hi !== false, id: o.id }; }
  function box(x, y, z, w, d, h, o) { return prism([[x, y], [x + w, y], [x + w, y + d], [x, y + d]], z, h, o); }
  function cyl(cx, cy, z, r, h, o) { var p = [], seg = Math.max(16, Math.round(r * 28)); for (var i = 0; i < seg; i++) { var a = i / seg * 2 * Math.PI; p.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); } var b = prism(p, z, h, o); b.round = 1; return b; }
  function wedge(x, y, z, w, d, h, o) { /* frontão: prisma triangular ao longo de x */
    var ym = y + d / 2, a = [x, y, z], b = [x + w, y, z], c = [x + w, y + d, z], e = [x, y + d, z], t1 = [x, ym, z + h], t2 = [x + w, ym, z + h];
    return obj([{ v: [a, b, c, e].reverse() }, { v: [e, c, t2, t1] }, { v: [b, a, t1, t2] }, { v: [a, e, t1] }, { v: [c, b, t2] }], o);
  }
  /* glifo em voxels, de pé no plano x–z (face na direção +y = face esquerda) */
  function glyph(mask, mw, mh, x0, y0, z0, vx, vz, thick, o) {
    o = o || {}; var out = [], g = o.group || ('g' + Math.random());
    for (var j = 0; j < mh; j++) for (var i = 0; i < mw; i++) if (mask[j * mw + i]) out.push(box(x0 + i * vx, y0, z0 + (mh - 1 - j) * vz, vx, thick, vz, { group: g, tone: o.tone, shadow: false }));
    return out;
  }
  /* ---------- rasterização exata ---------- */
  function inPoly(x, y, P) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) { if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; } return c; }
  function plane(Q, D) {
    for (var i = 2; i < Q.length; i++) {
      var a = Q[0], b = Q[1], c = Q[i], det = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1]); if (Math.abs(det) < 1e-9) continue;
      var A = ((D[1] - D[0]) * (c[1] - a[1]) - (D[i] - D[0]) * (b[1] - a[1])) / det, B = ((D[i] - D[0]) * (b[0] - a[0]) - (D[1] - D[0]) * (c[0] - a[0])) / det;
      return [A, B, D[0] - A * a[0] - B * a[1]];
    }
    return null;
  }
  function sub(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
  function cross(a, b) { return [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]]; }
  /* spec: {items, floor:{x,y,w,d}, bg:'dark'|'light', pad, w, h, ox, oy} → {px (índices), w, h, oid, face, ox, oy} */
  function render(spec) {
    var items = [].concat.apply([], spec.items).filter(Boolean), faces = [], sh = [], gid = {}, ng = 0;
    items.forEach(function (it, ii) {
      var key = it.group != null ? it.group : '#' + ii; if (gid[key] == null) gid[key] = ++ng; it._g = gid[key];
      var cen = [0, 0, 0], cnt = 0; it.faces.forEach(function (f) { f.v.forEach(function (p) { cen[0] += p[0]; cen[1] += p[1]; cen[2] += p[2]; cnt++; }); }); cen = [cen[0] / cnt, cen[1] / cnt, cen[2] / cnt];
      var zmin = Infinity; it.faces.forEach(function (f) { f.v.forEach(function (p) { if (p[2] < zmin) zmin = p[2]; }); });
      it.faces.forEach(function (f) {
        var v = f.v, n = cross(sub(v[1], v[0]), sub(v[2], v[0]));
        var fc = [0, 0, 0]; v.forEach(function (p) { fc[0] += p[0] / v.length; fc[1] += p[1] / v.length; fc[2] += p[2] / v.length; });
        var out = sub(fc, cen); if (n[0] * out[0] + n[1] * out[1] + n[2] * out[2] < 0) n = [-n[0], -n[1], -n[2]];
        var L = Math.hypot(n[0], n[1], n[2]) || 1; n = [n[0] / L, n[1] / L, n[2] / L];
        if (n[0] + n[1] + 2 * n[2] <= 1e-6) return;
        var kind = n[2] > .55 ? 0 : (n[1] > n[0] ? 1 : 2);
        faces.push({ P: v.map(proj), D: v.map(depth), V: v, kind: kind, it: it, n: n });
      });
      if (it.shadow && spec.shadow !== false && zmin < 1e-6) {
        var fp = []; it.faces.forEach(function (f) { f.v.forEach(function (p) { if (p[2] < 1e-6) fp.push([p[0], p[1]]); }); });
        if (fp.length) { var x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity; fp.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
          var e = spec.shadowLen == null ? .5 : spec.shadowLen; sh.push([[x0, y0], [x1 + e, y0], [x1 + e, y1 + e], [x0, y1 + e]].map(function (q) { return proj([q[0], q[1], 0]); })); }
      }
    });
    var fl = spec.floor ? [[spec.floor.x, spec.floor.y], [spec.floor.x + spec.floor.w, spec.floor.y], [spec.floor.x + spec.floor.w, spec.floor.y + spec.floor.d], [spec.floor.x, spec.floor.y + spec.floor.d]].map(function (q) { return proj([q[0], q[1], 0]); }) : null;
    var X0 = Infinity, Y0 = Infinity, X1 = -Infinity, Y1 = -Infinity, ext = function (p) { if (p[0] < X0) X0 = p[0]; if (p[0] > X1) X1 = p[0]; if (p[1] < Y0) Y0 = p[1]; if (p[1] > Y1) Y1 = p[1]; };
    faces.forEach(function (f) { f.P.forEach(ext); }); sh.forEach(function (P) { P.forEach(ext); }); if (fl) fl.forEach(ext);
    var pad = spec.pad == null ? 2 : spec.pad, ox = spec.ox != null ? spec.ox : Math.round(pad - Math.floor(X0)), oy = spec.oy != null ? spec.oy : Math.round(pad - Math.floor(Y0));
    var w = spec.w || Math.ceil(X1 - X0) + 2 * pad + 1, h = spec.h || Math.ceil(Y1 - Y0) + 2 * pad + 1, N = w * h;
    var px = new Uint8Array(N).fill(255), Z = new Float32Array(N).fill(-Infinity), OID = new Int32Array(N).fill(0), FK = new Int8Array(N).fill(-1);
    var bgSh = spec.bg === 'light' ? K.light2 : K.floor;
    var fill = function (P, fn) { var Q = P.map(function (p) { return [p[0] + ox, p[1] + oy]; }); var a = Infinity, b = Infinity, c = -Infinity, d = -Infinity; Q.forEach(function (p) { a = Math.min(a, p[0]); c = Math.max(c, p[0]); b = Math.min(b, p[1]); d = Math.max(d, p[1]); });
      for (var y = Math.max(0, Math.floor(b)); y <= Math.min(h - 1, Math.ceil(d)); y++) for (var x = Math.max(0, Math.floor(a)); x <= Math.min(w - 1, Math.ceil(c)); x++) if (inPoly(x + .5, y + .5, Q)) fn(x, y, y * w + x, Q); };
    /* piso em losangos (juntas #262626) */
    if (fl) fill(fl, function (x, y, i) { var u = (x - ox + .5) / TW, v = (y - oy + .5) / TH, wx = (u + v) / 2, wy = (v - u) / 2, fx = wx - Math.floor(wx), fy = wy - Math.floor(wy); px[i] = (fx < .07 || fy < .07) ? K.dark : K.floor; OID[i] = -1; });
    sh.forEach(function (P) { fill(P, function (x, y, i) { if (OID[i] <= 0) { px[i] = bgSh; OID[i] = -2; } }); });
    faces.forEach(function (f) {
      var A = plane(f.P, f.D), tone = f.it.tone ? f.it.tone[f.kind] : TONE[f.kind];
      fill(f.P, function (x, y, i, Q) {
        var zz = A ? A[0] * (x + .5 - ox) + A[1] * (y + .5 - oy) + A[2] : f.D[0];
        if (zz < Z[i] - 1e-7) return; Z[i] = zz; OID[i] = f.it._g; FK[i] = f.kind;
        var t = spec.flat ? K.mid : tone;
        if (!spec.flat && f.it.round && f.kind > 0) { var s = f.n[0] - f.n[1]; t = f.it.tone ? f.it.tone[f.kind] : (s < -.35 ? K.mid : s > .35 ? K.dark : (s < 0 ? K.mid : K.dark)); }
        if (f.it.motif && !spec.noMotif && !spec.flat) { var m = f.it.motif(f, x + .5 - ox, y + .5 - oy, t); if (m != null) t = m; }
        px[i] = t;
      });
    });
    /* contorno: borda de cada objeto (grupo) com fundo ou com outro objeto → #000 */
    var out = new Uint8Array(px), OL = new Uint8Array(N);
    for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) {
      var i = y * w + x, g = OID[i]; if (g <= 0) continue;
      var edge = false, hl = false;
      for (var q = 0; q < 4; q++) { var X = x + [1, -1, 0, 0][q], Y = y + [0, 0, 1, -1][q]; if (X < 0 || Y < 0 || X >= w || Y >= h) { edge = true; break; } var j = Y * w + X; if (OID[j] !== g) { edge = true; break; } }
      if (edge) { if (!spec.noOutline) { out[i] = K.ink; OL[i] = 1; } continue; }
      if (spec.noHi) continue;
      /* brilho de aresta: topo encostado na face lateral do mesmo objeto (pixel de baixo) */
      if (FK[i] === 0 && y + 1 < h) { var jb = i + w; if (OID[jb] === g && FK[jb] > 0) hl = true; }
      var it = null; if (hl) out[i] = K.white;
    }
    return { px: out, w: w, h: h, ox: ox, oy: oy, oid: OID, fk: FK, ol: OL };
  }
  /* ---------- motivos (regulares, por máscara) ---------- */
  function local(f, sx, sy) {
    var V = f.V, z;
    if (f.kind === 0) { var a = sx / TW, b = (sy + V[0][2] * ZH) / TH; return { u: (a + b) / 2, v: (b - a) / 2, z: V[0][2] }; }
    if (f.kind === 1) { var y0 = V[0][1], x = sx / TW + y0; z = ((x + y0) * TH - sy) / ZH; return { u: x, v: z }; }
    var x0 = V[0][0], y = x0 - sx / TW; z = ((x0 + y) * TH - sy) / ZH; return { u: -y, v: z };
  }
  function zmin(f) { var m = Infinity; f.V.forEach(function (p) { m = Math.min(m, p[2]); }); return m; }
  function umin(f) { var m = Infinity; f.V.forEach(function (p) { m = Math.min(m, f.kind === 1 ? p[0] : -p[1]); }); return m; }
  var MOTIF = {
    /* janelas de 2×3 px nas laterais, em grade de 4×6 px */
    win: function (lit) { return function (f, sx, sy, t) { if (f.kind === 0) return null; var L = local(f, sx, sy), cu = Math.floor((L.u - umin(f)) * TW + 1e-6), cv = Math.floor((L.v - zmin(f)) * ZH + 1e-6); if (cv < 3 || cu < 1) return null; if (cu % 4 >= 1 && cu % 4 <= 2 && cv % 6 >= 2 && cv % 6 <= 4) return lit && lit(f, cu, cv) ? K.white : (f.kind === 1 ? K.dark : K.ink); return null; }; },
    /* ranhuras de rack: linhas de 1 px a cada 3 px nas laterais, com LEDs de 1 px */
    rack: function () { return function (f, sx, sy, t) { if (f.kind === 0) return null; var L = local(f, sx, sy), cv = Math.floor((L.v - zmin(f)) * ZH + 1e-6), cu = Math.floor((L.u - umin(f)) * TW + 1e-6); if (cv < 2) return null; if (cv % 4 === 0) return K.ink; if (cv % 4 === 2 && cu % 7 === 2 && f.kind === 1) return K.white; return null; }; },
    /* tela: fundo escuro, linhas de texto de 1 px */
    screen: function (side) { return function (f, sx, sy, t) { if (f.kind !== side) return null; var L = local(f, sx, sy), cv = Math.floor((L.v - zmin(f)) * ZH + 1e-6), cu = Math.floor((L.u - umin(f)) * TW + 1e-6); if (cu < 2 || cv < 2) return K.dark; return cv % 3 === 0 && (cu * 7 + cv * 3) % 11 > 2 ? K.white : K.dark; }; },
    /* ladrilhos no topo */
    tile: function (s) { s = s || .5; return function (f, sx, sy, t) { if (f.kind !== 0) return null; var L = local(f, sx, sy), a = L.u / s - Math.floor(L.u / s), b = L.v / s - Math.floor(L.v / s); return a < .09 || b < .09 ? K.light2 : null; }; },
    /* xadrez 50% só em área pequena */
    dither: function (side, tone) { return function (f, sx, sy, t) { if (side != null && f.kind !== side) return null; return ((Math.floor(sx) + Math.floor(sy)) & 1) ? tone : null; }; }
  };
  /* tons override */
  var TONES = { core: [[3, 2, 1], [4, 3, 2], [6, 5, 3]], ink: [2, 0, 0], shirt: [2, 1, 0], skin: [5, 4, 3], lit: [6, 5, 3], soft: [4, 3, 2], deep: [3, 2, 1] };
  /* pessoa (~40 px): pernas, tronco (camiseta #000 com ©), braços, cabeça; olhos de 1 px */
  function person(x, y, o) {
    o = o || {}; var Z0 = o.z || 0, g = o.group || ('p' + Math.random()), s = .14, it = [];
    it.push(box(x, y, 0, s, s, 1.6, { group: g, tone: TONES.ink }), box(x + s * 1.3, y, 0, s, s, 1.6, { group: g, tone: TONES.ink }));
    var torso = box(x - .02, y - .02, 1.6, s * 2.6, s * 1.5, 1.9, { group: g, tone: o.shirt || TONES.shirt, motif: function (f, sx, sy) { if (f.kind !== 1) return null; var L = local(f, sx, sy), cu = Math.floor((L.u - umin(f)) * TW), cv = Math.floor((L.v - zmin(f)) * ZH); return (o.logo !== false && cv >= 9 && cv <= 11 && cu >= 2 && cu <= 4 && !(cu === 3 && cv === 10)) ? K.top : null; } });
    it.push(torso, box(x - .14, y + .02, 2.0, .12, .12, 1.4, { group: g, tone: o.shirt || TONES.shirt }), box(x + s * 2.6, y + .02, 2.0, .12, .12, 1.4, { group: g, tone: o.shirt || TONES.shirt }));
    it.push(box(x + .02, y - .02, 3.5, s * 2.2, s * 1.6, 1.25, { group: g, tone: TONES.skin, motif: function (f, sx, sy) { if (f.kind !== 1) return null; var L = local(f, sx, sy), cu = Math.floor((L.u - umin(f)) * TW), cv = Math.floor((L.v - zmin(f)) * ZH); return cv === 6 && (cu === 2 || cu === 4) ? K.ink : null; } }));
    it.push(box(x, y - .04, 4.75, s * 2.4, s * 1.8, .35, { group: g, tone: TONES.deep }));
    it.forEach(function (q, i) { if (i) q.shadow = false; if (Z0) q.faces.forEach(function (f) { f.v = f.v.map(function (p) { return [p[0], p[1], p[2] + Z0]; }); }); });
    return it;
  }
  /* ---------- saída ---------- */
  function svg(r, F, o) {
    o = o || {}; F = F || 2; var s = '<svg class="px" xmlns="http://www.w3.org/2000/svg" width="' + r.w * F + '" height="' + r.h * F + '" viewBox="0 0 ' + r.w + ' ' + r.h + '" shape-rendering="crispEdges" style="display:block;flex:none;image-rendering:pixelated;' + (o.st || '') + '">';
    if (o.bg != null) s += '<rect width="100%" height="100%" fill="' + o.bg + '"/>';
    for (var c = 0; c < PAL.length; c++) {
      if (o.skip && o.skip.indexOf(c) >= 0) continue;
      var d = ''; for (var y = 0; y < r.h; y++) { var x = 0; while (x < r.w) { if (r.px[y * r.w + x] !== c) { x++; continue; } var e = x; while (e < r.w && r.px[y * r.w + e] === c) e++; d += 'M' + x + ' ' + y + 'h' + (e - x) + 'v1h-' + (e - x) + 'z'; x = e; } }
      if (d) s += '<path fill="' + PAL[c] + '" d="' + d + '"/>';
    }
    return s + '</svg>';
  }
  /* canvas 1× com a paleta */
  function canvas1x(r, o) {
    o = o || {}; var c = typeof document !== 'undefined' ? document.createElement('canvas') : new OffscreenCanvas(r.w, r.h); c.width = r.w; c.height = r.h;
    var x = c.getContext('2d'), id = x.createImageData(r.w, r.h), rgb = PAL.map(function (h) { return [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)]; });
    for (var i = 0; i < r.w * r.h; i++) { var p = r.px[i]; if (p === 255 || (o.transparentInk && p === 0)) continue; var q = i * 4; id.data[q] = rgb[p][0]; id.data[q + 1] = rgb[p][1]; id.data[q + 2] = rgb[p][2]; id.data[q + 3] = 255; }
    x.putImageData(id, 0, 0); return c;
  }
  /* maior fator inteiro que cabe (em px de dispositivo) */
  function factor(w, h, cssW, cssH, dpr) { dpr = dpr || 1; return Math.max(1, Math.floor(Math.min(cssW * dpr / w, cssH * dpr / h))); }
  /* põe a cena num canvas na escala inteira F (px de dispositivo), centralizada em px inteiro */
  function blit(ctx, src, F, cx, cy) { ctx.imageSmoothingEnabled = false; var W = src.width * F, H = src.height * F; ctx.drawImage(src, Math.round(cx - W / 2), Math.round(cy - H / 2), W, H); }
  G.PXI = { PAL: PAL, K: K, TONE: TONE, TONES: TONES, TW: TW, TH: TH, ZH: ZH, proj: proj, box: box, prism: prism, cyl: cyl, wedge: wedge, glyph: glyph, person: person, obj: obj, render: render, local: local, MOTIF: MOTIF, svg: svg, canvas1x: canvas1x, factor: factor, blit: blit };
})(typeof self !== 'undefined' ? self : window);
