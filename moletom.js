/* CHOSING© — Moletom: arte das costas a partir do C do loader (assets/c-dither.js) */
(function () {
  var CD = window.CDither, $ = function (id) { return document.getElementById(id); };
  var FILE = 3543, FILE_CAP = 4134, CM = 30, DPI = 300, MIN_MM = 3;
  var st = { img: null, front: 0, bw: 218, frame: 0, N: 72, gap: true, cap: true, cap2: 'AI_FIRST_TEAM_PROGRAM', art: null };
  var img = new Image();
  img.onload = function () { st.img = img; analyse(); st.frame = st.front; $('fr').value = st.front; update(); };
  img.src = 'assets/c-anim-v6.webp';

  /* largura do C por quadro (na fonte, 1:1) → quadro de frente = o mais largo (meio da sequência mais larga) */
  function analyse() {
    var n = CD.META.crop.s, W = [], best = 0;
    for (var k = 0; k < CD.META.count; k++) {
      var L = CD.lum(img, k, n), x0 = n, x1 = -1;
      for (var y = 0; y < n; y++) for (var x = 0; x < n; x++) if (L[y * n + x] >= .12) { if (x < x0) x0 = x; if (x > x1) x1 = x; }
      W[k] = x1 - x0 + 1; if (W[k] > best) best = W[k];
    }
    var run = [], runs = [], k2;
    for (k2 = 0; k2 < W.length; k2++) { if (W[k2] >= best - 1) run.push(k2); else if (run.length) { runs.push(run); run = []; } }
    if (run.length) runs.push(run);
    runs.sort(function (a, b) { return b.length - a.length; });
    st.front = runs[0][Math.floor(runs[0].length / 2)]; st.bw = best;
  }
  /* grade do quadro: a célula é fixada pela largura do C de frente, então o pixel não muda ao girar */
  function art() {
    var n = Math.max(16, Math.round(st.N * CD.META.crop.s / st.bw));
    var g = CD.frame(st.img, st.frame, n, { floor: .12, minGroup: 2 }), t = CD.trim(g, n);
    var cell = Math.floor(Math.min(FILE / t.w, FILE / t.h)), gap = st.gap && cell > 2 ? Math.max(1, Math.round(cell / 4)) : 0, lit = 0;
    for (var i = 0; i < t.g.length; i++) lit += t.g[i];
    return { g: t.g, w: t.w, h: t.h, cell: cell, gap: gap, lit: lit, x0: Math.floor((FILE - t.w * cell) / 2), y0: Math.floor((FILE - t.h * cell) / 2) };
  }
  /* legenda: ~3% da altura da arte */
  function capGeo(a) {
    var ch = a.h * a.cell, c1 = Math.round(ch * .03), c2 = Math.round(c1 * .62), y1 = a.y0 + ch + Math.round(c1 * 1.6), y2 = y1 + c1 + Math.round(c1 * .9) + c2;
    return { c1: c1, c2: c2, f1: c1 / .717, f2: c2 / .717, y1: y1 + c1, y2: y2 };
  }
  var FONT = '"Helvetica Neue","HelveticaNeue",Helvetica,Arial,sans-serif';
  var L1 = 'CHOSING© DEPT.';

  function update() {
    if (!st.img) return;
    st.frame = +$('fr').value; st.N = +$('dn').value; st.gap = $('gp').checked; st.cap = $('cp').checked; st.cap2 = $('cp2').value.trim().toUpperCase().replace(/\s+/g, '_');
    $('frV').textContent = String(st.frame).padStart(3, '0'); $('dnV').textContent = st.N + ' células';
    var a = st.art = art(), pxmm = a.cell / DPI * 25.4, cm = function (px) { return (px / DPI * 2.54).toFixed(1).replace('.', ','); };
    var H = st.cap ? FILE_CAP : FILE;
    $('ms').innerHTML = [
      ['Arte (C)', cm(a.w * a.cell) + ' × ' + cm(a.h * a.cell) + ' cm'],
      ['Arquivo', CM + ' × ' + (st.cap ? 35 : 30) + ' cm · ' + FILE + ' × ' + H + ' px · 300 DPI'],
      ['Pixel impresso', pxmm.toFixed(2).replace('.', ',') + ' mm' + (a.gap ? ' · respiro ' + (a.gap / DPI * 25.4).toFixed(2).replace('.', ',') + ' mm' : '')],
      ['Células', a.w + ' × ' + a.h + ' · ' + a.lit + ' acesas'],
      ['Quadro', String(st.frame).padStart(3, '0') + (st.frame === st.front ? ' · de frente' : '')]
    ].map(function (r) { return '<li><span>' + r[0] + '</span><span>' + r[1] + '</span></li>'; }).join('');
    var w = $('warn');
    if (pxmm < MIN_MM) { w.className = 'warn on'; w.textContent = 'Pixel impresso abaixo de ' + MIN_MM + ' mm: na serigrafia os vãos podem fechar. Use menos células.'; } else w.className = 'warn';
    mock(a);
  }

  /* mockup: costas de moletom preto, gola careca, manga longa — medidas em cm (largura das costas 50 cm) */
  function mock(a) {
    var cpx = CM / FILE, cw = a.w * a.cell * cpx, chh = a.h * a.cell * cpx, x = 25 - cw / 2, y = 7.5, s = a.cell * cpx;
    var body = 'M16 -2 Q25 1 34 -2 L45 2 Q48.5 12 50 24 L49.6 64 L0.4 64 L0 24 Q1.5 12 5 2 Z';
    var sl = function (m) { var p = [[5, 2], [-16, 57], [-17.5, 64], [-8.5, 66.5], [-6.8, 60.5], [0, 26]]; return 'M' + p.map(function (q) { return (m ? 50 - q[0] : q[0]) + ' ' + q[1]; }).join('L') + 'Z'; };
    var cuff = function (m) { var p = [[-16.6, 59.8], [-17.5, 64], [-8.5, 66.5], [-7.6, 62.4]]; return 'M' + p.map(function (q) { return (m ? 50 - q[0] : q[0]) + ' ' + q[1]; }).join('L') + 'Z'; };
    var rib = function (x0, x1, y0, y1, step) { var d = ''; for (var i = x0 + step; i < x1; i += step) d += 'M' + i.toFixed(2) + ' ' + y0 + 'V' + y1; return d; };
    var h = '<g fill="#121212" stroke="#2c2c2c" stroke-width=".18" stroke-linejoin="round">' +
      '<path d="' + sl(0) + '"/><path d="' + sl(1) + '"/><path d="' + body + '"/>' +
      '<path d="' + cuff(0) + '"/><path d="' + cuff(1) + '"/>' +
      '<path d="M0.4 64 H49.6 L49.4 70 H0.6 Z"/>' +
      '<path d="M16 -2 Q25 1 34 -2 L34.6 -4.6 Q25 -1.6 15.4 -4.6 Z"/></g>' +
      '<path d="' + rib(0.6, 49.4, 64.3, 69.7, .7) + rib(16.2, 33.8, -3.9, -1.2, .6) + '" stroke="#1e1e1e" stroke-width=".14" fill="none"/>';
    h += '<path fill="#F2F2F0" transform="translate(' + x.toFixed(3) + ' ' + y + ') scale(' + s.toFixed(5) + ')" d="' + CD.svgPath(a.g, a.w, a.h, 1, a.gap / a.cell) + '"/>';
    if (st.cap) {
      var c = capGeo(a), dy = y - a.y0 * cpx;
      h += '<g fill="#F2F2F0" text-anchor="middle" font-family=\'' + FONT + '\' font-weight="700">' +
        '<text x="25" y="' + (c.y1 * cpx + dy).toFixed(2) + '" font-size="' + (c.f1 * cpx).toFixed(3) + '">' + L1 + '</text>' +
        (st.cap2 ? '<text x="25" y="' + (c.y2 * cpx + dy).toFixed(2) + '" font-size="' + (c.f2 * cpx).toFixed(3) + '" letter-spacing="' + (c.f2 * cpx * .04).toFixed(3) + '">' + esc(st.cap2) + '</text>' : '') + '</g>';
    }
    h += '<g font-family=\'' + FONT + '\' font-size="1.3" fill="#000" font-weight="500" letter-spacing=".08"><path d="M' + x.toFixed(2) + ' 74.6H' + (x + cw).toFixed(2) + 'M' + x.toFixed(2) + ' 73.9V75.3M' + (x + cw).toFixed(2) + ' 73.9V75.3" stroke="#000" stroke-width=".12"/><text x="25" y="77.4" text-anchor="middle">' + (cw).toFixed(1).replace('.', ',') + ' CM</text>' +
      '<path d="M' + (x + cw + 3) + ' -0.5V' + y + 'M' + (x + cw + 2.3) + ' -0.5H' + (x + cw + 3.7) + 'M' + (x + cw + 2.3) + ' ' + y + 'H' + (x + cw + 3.7) + '" stroke="#000" stroke-width=".12"/><text x="' + (x + cw + 4.4) + '" y="' + (y / 2 + .2) + '">8 CM DA GOLA</text></g>';
    var svg = $('mock'); svg.setAttribute('viewBox', '-24 -8 98 88'); svg.innerHTML = h;
    void chh;
  }
  function esc(t) { return t.replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- exportação ---------- */
  function render(color) {
    var a = st.art, H = st.cap ? FILE_CAP : FILE, c = document.createElement('canvas'); c.width = FILE; c.height = H;
    var x = c.getContext('2d'); x.imageSmoothingEnabled = false;
    CD.draw(x, a.g, a.w, a.h, a.cell, a.gap, color, a.x0, a.y0);
    if (st.cap) {
      var g = capGeo(a), top = a.y0 + a.h * a.cell;
      x.fillStyle = color; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
      x.font = '700 ' + g.f1 + 'px ' + FONT; x.fillText(L1, FILE / 2, g.y1);
      if (st.cap2) { x.font = '700 ' + g.f2 + 'px ' + FONT; if ('letterSpacing' in x) x.letterSpacing = (g.f2 * .04) + 'px'; x.fillText(st.cap2, FILE / 2, g.y2); }
      /* texto em 1 bit: sem antialias nem semitransparência */
      var y0 = Math.max(0, top), d = x.getImageData(0, y0, FILE, H - y0), p = d.data, rgb = color === '#FFFFFF' ? 255 : 0;
      for (var i = 0; i < p.length; i += 4) { var on = p[i + 3] >= 128; p[i] = p[i + 1] = p[i + 2] = on ? rgb : 0; p[i + 3] = on ? 255 : 0; }
      x.putImageData(d, 0, y0);
    }
    return c;
  }
  /* PNG com chunk pHYs (300 DPI = 11811 px/m) logo após o IHDR */
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function withDPI(buf) {
    var u = new Uint8Array(buf), ppm = Math.round(DPI / .0254), ch = new Uint8Array(21), dv = new DataView(ch.buffer);
    dv.setUint32(0, 9); ch.set([112, 72, 89, 115], 4); dv.setUint32(8, ppm); dv.setUint32(12, ppm); ch[16] = 1;
    dv.setUint32(17, crc(ch.subarray(4, 17)));
    var at = 8 + 25, out = new Uint8Array(u.length + 21); out.set(u.subarray(0, at)); out.set(ch, at); out.set(u.subarray(at), at + 21);
    return new Blob([out], { type: 'image/png' });
  }
  function save(blob, name) { var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1500); }
  function png(color, name, btn) {
    if (!st.art) return; btn.disabled = true;
    setTimeout(function () {
      var c = render(color);
      c.toBlob(function (b) { b.arrayBuffer().then(function (buf) { save(withDPI(buf), name); c.width = c.height = 0; btn.disabled = false; }); }, 'image/png');
    }, 30);
  }
  function svg() {
    var a = st.art, H = st.cap ? FILE_CAP : FILE, s = '<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="300mm" height="' + (H === FILE ? 300 : 350) + 'mm" viewBox="0 0 ' + FILE + ' ' + H + '" shape-rendering="crispEdges">\n<title>CHOSING© — moletom, costas · quadro ' + st.frame + ' · ' + a.w + '×' + a.h + ' células</title>\n<path fill="#000000" d="' + CD.svgPath(a.g, a.w, a.h, a.cell, a.gap, a.x0, a.y0) + '"/>\n';
    if (st.cap) { var g = capGeo(a); s += '<g fill="#000000" text-anchor="middle" font-family=\'' + FONT + '\' font-weight="700"><text x="' + FILE / 2 + '" y="' + g.y1 + '" font-size="' + g.f1.toFixed(1) + '">CHOSING© DEPT.</text>' + (st.cap2 ? '<text x="' + FILE / 2 + '" y="' + g.y2 + '" font-size="' + g.f2.toFixed(1) + '" letter-spacing="' + (g.f2 * .04).toFixed(1) + '">' + esc(st.cap2) + '</text>' : '') + '</g>\n'; }
    save(new Blob([s + '</svg>\n'], { type: 'image/svg+xml' }), 'chosing-moletom-costas.svg');
  }

  ['fr', 'dn'].forEach(function (id) { $(id).addEventListener('input', update); });
  ['gp', 'cp'].forEach(function (id) { $(id).addEventListener('change', update); });
  $('cp2').addEventListener('input', update);
  $('frP').onclick = function () { $('fr').value = (+$('fr').value + 100) % 101; update(); };
  $('frN').onclick = function () { $('fr').value = (+$('fr').value + 1) % 101; update(); };
  $('frF').onclick = function () { $('fr').value = st.front; update(); };
  $('dW').onclick = function () { png('#FFFFFF', 'chosing-moletom-costas-branco.png', this); };
  $('dB').onclick = function () { png('#000000', 'chosing-moletom-costas-preto.png', this); };
  $('dS').onclick = svg;
})();
