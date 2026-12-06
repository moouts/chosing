/* CHOSING© — pure black/white "difference": a threshold layer (backdrop grayscale + max contrast) sits over every
   difference-blended element, masked to that element's own shape, so the inverted result is always #000 or #fff. */
(function () {
  'use strict';
  var FILTER = 'grayscale(1) contrast(1000)';
  var probe = document.createElement('div').style;
  if (!('backdropFilter' in probe || 'webkitBackdropFilter' in probe)) return;
  var dpr = function () { return Math.min(window.devicePixelRatio || 1, 2); };
  function layer(z) {
    var d = document.createElement('div'); d.className = 'bw-layer'; d.setAttribute('aria-hidden', 'true');
    d.style.cssText = 'position:fixed;left:0;top:0;pointer-events:none;z-index:' + z + ';backdrop-filter:' + FILTER + ';-webkit-backdrop-filter:' + FILTER + ';-webkit-mask-repeat:no-repeat;mask-repeat:no-repeat;-webkit-mask-size:100% 100%;mask-size:100% 100%;display:none';
    document.body.appendChild(d); return d;
  }
  function rgba(c) { var m = c && c.match(/[\d.]+/g); return m ? [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1] : [0, 0, 0, 0]; }
  function visible(c) { return rgba(c)[3] > 0; }
  var svgCache = {};
  /* ---- rasterise an element subtree (real colours), then turn luminance into mask alpha ---- */
  function raster(root, R, inv) {
    var d = dpr(), cv = document.createElement('canvas'); cv.width = Math.max(1, Math.ceil(R.width * d)); cv.height = Math.max(1, Math.ceil(R.height * d));
    var x = cv.getContext('2d'); x.scale(d, d); x.translate(-R.left, -R.top);
    (function walk(el, alpha) {
      var cs = getComputedStyle(el);
      if (cs.display === 'none' || cs.visibility === 'hidden') return;
      alpha *= +cs.opacity; if (alpha <= .01) return;
      var r = el.getBoundingClientRect(); if (!r.width && !r.height && cs.display !== 'contents') return;
      x.save(); x.globalAlpha = alpha;
      if (cs.overflow !== 'visible' || cs.overflowX !== 'visible') { x.beginPath(); x.rect(r.left, r.top, r.width, r.height); x.clip(); }
      var ins = cs.clipPath && cs.clipPath.match(/^inset\(([^)]+)\)/);
      if (ins) {
        var v = ins[1].replace(/round.*/, '').trim().split(/\s+/).map(function (s, i) { return s.indexOf('%') > -1 ? parseFloat(s) / 100 * (i % 2 ? r.width : r.height) : parseFloat(s) || 0; });
        var t = v[0], rt = v[1] == null ? t : v[1], b = v[2] == null ? t : v[2], l = v[3] == null ? rt : v[3];
        x.beginPath(); x.rect(r.left + l, r.top + t, Math.max(0, r.width - l - rt), Math.max(0, r.height - t - b)); x.clip();
      }
      /* local box (handles rotated carets / burger lines): centre of the client rect + linear part of the matrix */
      var w = el.offsetWidth || r.width, h = el.offsetHeight || r.height, m = cs.transform !== 'none' && cs.transform.match(/matrix\(([^)]+)\)/);
      x.save(); x.translate(r.left + r.width / 2, r.top + r.height / 2);
      if (m) { var k = m[1].split(',').map(Number); x.transform(k[0], k[1], k[2], k[3], 0, 0); }
      x.translate(-w / 2, -h / 2);
      var rad = parseFloat(cs.borderTopLeftRadius) || 0;
      if (visible(cs.backgroundColor)) { x.fillStyle = cs.backgroundColor; x.beginPath(); if (x.roundRect) x.roundRect(0, 0, w, h, Math.min(rad, w / 2, h / 2)); else x.rect(0, 0, w, h); x.fill(); }
      var bt = parseFloat(cs.borderTopWidth), br = parseFloat(cs.borderRightWidth), bb = parseFloat(cs.borderBottomWidth), bl = parseFloat(cs.borderLeftWidth);
      if (bt && visible(cs.borderTopColor)) { x.fillStyle = cs.borderTopColor; x.fillRect(0, 0, w, bt); }
      if (bb && visible(cs.borderBottomColor)) { x.fillStyle = cs.borderBottomColor; x.fillRect(0, h - bb, w, bb); }
      if (bl && visible(cs.borderLeftColor)) { x.fillStyle = cs.borderLeftColor; x.fillRect(0, 0, bl, h); }
      if (br && visible(cs.borderRightColor)) { x.fillStyle = cs.borderRightColor; x.fillRect(w - br, 0, br, h); }
      if (cs.boxShadow !== 'none') cs.boxShadow.split(/,(?![^(]*\))/).forEach(function (s) {
        if (s.indexOf('inset') < 0) return; var col = (s.match(/rgba?\([^)]+\)/) || ['#000'])[0], n = s.replace(/rgba?\([^)]+\)/, '').match(/-?[\d.]+px/g) || [];
        var ox = parseFloat(n[0]) || 0, oy = parseFloat(n[1]) || 0, sp = parseFloat(n[3]) || 0; if (!visible(col)) return; x.fillStyle = col;
        if (sp) { x.fillRect(0, 0, w, sp); x.fillRect(0, h - sp, w, sp); x.fillRect(0, 0, sp, h); x.fillRect(w - sp, 0, sp, h); }
        if (ox > 0) x.fillRect(0, 0, ox, h); if (ox < 0) x.fillRect(w + ox, 0, -ox, h); if (oy > 0) x.fillRect(0, 0, w, oy); if (oy < 0) x.fillRect(0, h + oy, w, -oy);
      });
      if (el.tagName === 'IMG' && el.complete && el.naturalWidth) x.drawImage(el, 0, 0, w, h);
      x.restore();
      if (el.tagName === 'svg' || el.tagName === 'SVG') {
        var key = el.outerHTML + cs.color, im = svgCache[key];
        if (!im) { im = svgCache[key] = new Image(); im.onload = queue; var s2 = el.cloneNode(true); s2.setAttribute('xmlns', 'http://www.w3.org/2000/svg'); s2.setAttribute('width', r.width); s2.setAttribute('height', r.height); s2.style.color = cs.color; im.src = 'data:image/svg+xml,' + encodeURIComponent(s2.outerHTML.replace(/currentColor/g, cs.color)); }
        if (im.complete && im.naturalWidth) x.drawImage(im, r.left, r.top, r.width, r.height);
        x.restore(); return;
      }
      [].forEach.call(el.childNodes, function (n) {
        if (n.nodeType === 1) walk(n, alpha);
        else if (n.nodeType === 3 && n.textContent.trim()) {
          var rg = document.createRange(); rg.selectNodeContents(n); var rs = rg.getClientRects(); if (!rs.length) return;
          var txt = n.textContent.replace(/\s+/g, ' ').trim(); if (cs.textTransform === 'uppercase') txt = txt.toUpperCase(); else if (cs.textTransform === 'lowercase') txt = txt.toLowerCase();
          x.font = cs.fontStyle + ' ' + cs.fontWeight + ' ' + cs.fontSize + ' ' + cs.fontFamily; if ('letterSpacing' in x) x.letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
          x.fillStyle = cs.color; x.textBaseline = 'alphabetic';
          var mt = x.measureText(txt), a = mt.fontBoundingBoxAscent, de = mt.fontBoundingBoxDescent, rr = rs[0];
          x.fillText(txt, rr.left, rr.top + (a != null ? (rr.height - a - de) / 2 + a : rr.height * .8));
        }
      });
      x.restore();
    })(root, 1);
    var id; try { id = x.getImageData(0, 0, cv.width, cv.height); } catch (e) { return null; }
    var p = id.data;
    for (var i = 0; i < p.length; i += 4) { var L = (p[i] * .2126 + p[i + 1] * .7152 + p[i + 2] * .0722) / 255; if (inv) L = 1 - L; p[i] = p[i + 1] = p[i + 2] = 255; p[i + 3] = Math.round(p[i + 3] * L); }
    x.putImageData(id, 0, 0);
    return cv.toDataURL('image/png');
  }
  /* ---- targets ---- */
  var T = [];
  function target(el, z, mode) { if (el) T.push({ el: el, z: z, mode: mode, lay: layer(z), sig: '' }); }
  target(document.getElementById('nav'), 50, 'mask');
  target(document.querySelector('.nav-aux'), 51, 'mask');
  target(document.getElementById('case-cursor'), 60, 'box');
  if (!T.length) return;
  function update(t) {
    var el = t.el, cs = getComputedStyle(el), L = t.lay;
    if (cs.mixBlendMode !== 'difference' || cs.display === 'none' || +cs.opacity === 0 || cs.visibility === 'hidden') { L.style.display = 'none'; t.sig = ''; return; }
    var r = el.getBoundingClientRect();
    if (t.mode === 'mask') {
      /* tight box around the visible children (the nav bar is full-width but mostly empty) */
      var u = null; [].forEach.call(el.children, function (c) { var q = c.getBoundingClientRect(); if (!q.width || !q.height || getComputedStyle(c).display === 'none') return; u = u ? { l: Math.min(u.l, q.left), t: Math.min(u.t, q.top), r: Math.max(u.r, q.right), b: Math.max(u.b, q.bottom) } : { l: q.left, t: q.top, r: q.right, b: q.bottom }; });
      if (u) r = { left: Math.floor(u.l) - 2, top: Math.floor(u.t) - 2, width: Math.ceil(u.r - u.l) + 4, height: Math.ceil(u.b - u.t) + 4 };
    }
    if (!r.width || !r.height) { L.style.display = 'none'; return; }
    L.style.opacity = cs.opacity;
    if (t.mode === 'box') {
      L.style.display = 'block';
      /* cursor bubble: the whole disc is thresholded (bubble + label = exact inverse pair) */
      L.style.width = r.width + 'px'; L.style.height = r.height + 'px'; L.style.transform = 'translate(' + r.left + 'px,' + r.top + 'px)'; L.style.borderRadius = '50%'; L.style.clipPath = cs.clipPath;
      return;
    }
    var url = raster(el, r, /invert\(1\)/.test(cs.filter)); if (!url) { L.style.display = 'none'; return; }
    var g = { w: r.width, h: r.height, x: r.left, y: r.top };
    if (url === t.sig) { place(L, g); L.style.display = 'block'; return; }
    /* swap mask + geometry together only once the new mask is decoded: setting an undecoded data-URL mask leaves the
       layer blank (or stretched to the new box) for a frame — that was the CTA "blink" while the header changed state */
    var seq = t.seq = (t.seq || 0) + 1, im = new Image(); im.src = url;
    (im.decode ? im.decode() : Promise.resolve()).catch(function () {}).then(function () {
      if (seq < (t.done || 0)) return; t.done = seq; t.sig = url;
      L.style.webkitMaskImage = L.style.maskImage = 'url(' + url + ')'; place(L, g); L.style.display = 'block';
    });
  }
  function place(L, g) { L.style.width = g.w + 'px'; L.style.height = g.h + 'px'; L.style.transform = 'translate(' + g.x + 'px,' + g.y + 'px)'; }
  /* re-raster only while something changes (scroll state, hover, transitions, language), then idle */
  var until = 0, raf = 0;
  function frame(now) { T.forEach(update); raf = now < until ? requestAnimationFrame(frame) : 0; }
  function queue(ms) { until = Math.max(until, performance.now() + (typeof ms === 'number' ? ms : 700)); if (!raf) raf = requestAnimationFrame(frame); }
  var cur = document.getElementById('case-cursor'), curT = T.filter(function (t) { return t.el === cur; })[0];
  if (curT) { var cr = 0; (function track() { if (cur.classList.contains('active') || curT.lay.style.display === 'block') update(curT); cr = requestAnimationFrame(track); })(); }
  var mo = new MutationObserver(function () { queue(); });
  T.forEach(function (t) { if (t.mode === 'mask') mo.observe(t.el, { attributes: true, childList: true, subtree: true, characterData: true }); });
  mo.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
  window.addEventListener('resize', function () { queue(500); });
  ['pointerover', 'pointerout', 'transitionrun', 'focusin', 'focusout'].forEach(function (e) { document.addEventListener(e, function (ev) { if (ev.target.closest && ev.target.closest('.nav,.nav-aux')) queue(); }, true); });
  window.addEventListener('load', function () { queue(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { queue(); });
  queue(1500);
})();
