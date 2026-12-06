/* CHOSING© — intro: black screen, the pixelated C spinning in the centre; at the end of the loop the whole loader fades out (.6s)
   and intro-lock is released. The C is re-dithered at its final size (assets/c-dither.js): the sprite is only a luminance source,
   each frame is averaged into an integer cell grid, Bayer 8×8, and drawn as equal integer squares. Worker (OffscreenCanvas) with a
   main-thread fallback; the 101 grids are computed once on load. */
(function () {
  var html = document.documentElement, loader = document.getElementById('intro-loader');
  var SRC = 'assets/c-anim-v6.webp', DSRC = new URL('assets/c-dither.js', location.href).href, LOOP = 3300, FADE = 600;
  /* shared dither module on the main thread (lead modal + fallback) */
  var dReady = new Promise(function (res) {
    if (window.CDither) return res(true);
    var s = document.createElement('script'); s.src = DSRC; s.onload = function () { res(true); }; s.onerror = function () { res(false); };
    (document.head || html).appendChild(s);
  });
  /* the same renderer drives the C on the lead modal's success screen */
  window.ChosingC = { make: makeMain, src: SRC, loop: LOOP };
  if (!loader) return;
  var cv = loader.querySelector('canvas');
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (RM) { teardown(); return; }
  html.classList.add('intro-lock');
  var GATE = window.ChosingIntroGate || null;

  /* ---- renderer: shared by the worker and the main thread (stringified into the worker) ---- */
  function makeRenderer(cv, bmp, g) {
    var CD = self.CDither, ctx = cv.getContext('2d'), F = CD.frames(bmp, g.n), BG = g.bg === undefined ? '#000' : g.bg, FG = g.fg || '#F5F5F3';
    ctx.imageSmoothingEnabled = false;
    return {
      frame: function (now) {
        var t = Math.max(0, now - g.t0), k = Math.floor(t / (g.LOOP / CD.META.count)) % CD.META.count;
        if (BG) { ctx.fillStyle = BG; ctx.fillRect(0, 0, cv.width, cv.height); } else ctx.clearRect(0, 0, cv.width, cv.height);
        CD.draw(ctx, F.grids[k], g.n, g.n, g.cell, g.gap, FG, g.x0, g.y0);
      }
    };
  }
  /* lead modal API: make(cv, img, {D, size, cx, cy, LOOP, t0, bg, fg, cellK}) */
  function makeMain(cv, img, g) {
    if (!window.CDither) return { frame: function () {} };
    var D = g.D || 1, css = 8 * (g.cellK || .5), cell = Math.max(1, Math.round(css * D)), n = Math.max(8, Math.round(g.size / css));
    return makeRenderer(cv, img, { n: n, cell: cell, gap: cell > 2 ? Math.round(D) : 0, x0: Math.round(g.cx * D - n * cell / 2), y0: Math.round(g.cy * D - n * cell / 2), LOOP: g.LOOP, t0: g.t0, bg: g.bg, fg: g.fg });
  }

  function abs() { return (performance.timeOrigin || 0) + performance.now(); }
  var img = new Image(), gone = false, out = false, worker = null, raf = 0, R = null, t0 = 0;
  var cap = setTimeout(exit, 1800);
  /* hard failsafe — never cleared by the render path: if a device stalls (worker never answers, rAF frozen, decode hangs) the page still opens */
  var hard = setTimeout(exit, GATE ? (GATE.max || 8000) + 1500 : LOOP + 2200);
  loader.addEventListener('click', exit);
  addEventListener('pageshow', function (e) { if (e.persisted) teardown(); });
  var imgReady = new Promise(function (res) { img.onload = function () { res(true); }; img.onerror = function () { res(false); }; });
  img.src = SRC;
  Promise.all([imgReady, dReady]).then(function (r) {
    if (gone || out) return;
    if (!r[0]) { exit(); return; }
    clearTimeout(cap); cap = setTimeout(exit, 2000); /* render must confirm within 2s */
    /* C size = the current visual size (C = 218/300 of the canvas box), rounded to whole cells;
       cell = 4 CSS px on desktop, 3 on phones, × DPR (max 2), always an integer number of device pixels */
    var dpr = Math.min(window.devicePixelRatio || 1, 2), box = cv.getBoundingClientRect().width || 300;
    var css = (window.matchMedia && matchMedia('(max-width: 767px)').matches) ? 3 : 4;
    var cell = Math.max(1, Math.round(css * dpr)), n = Math.max(16, Math.round(box * 218 / 300 / css));
    var W = n * cell, vw = Math.round(innerWidth * dpr), vh = Math.round(innerHeight * dpr);
    cv.width = W; cv.height = W;
    cv.style.cssText = 'position:absolute;margin:0;aspect-ratio:auto;image-rendering:pixelated;width:' + (W / dpr) + 'px;height:' + (W / dpr) + 'px;left:' + (Math.round((vw - W) / 2) / dpr) + 'px;top:' + (Math.round((vh - W) / 2) / dpr) + 'px';
    t0 = abs();
    start({ n: n, cell: cell, gap: cell > 2 ? Math.round(dpr) : 0, x0: 0, y0: 0, LOOP: LOOP, t0: t0 });
  });

  /* a page can gate the exit on its own readiness (Sobre waits for its video buffer): min/max in ms */
  function gate() {
    if (gone || out) return;
    var el = abs() - t0;
    if ((GATE.ready() && el >= (GATE.min || 0)) || el >= (GATE.max || 8000)) { exit(); return; }
    setTimeout(gate, 100);
  }
  function go() {
    if (gone || out) return; clearTimeout(cap);
    loader.classList.add('intro-ready');
    if (GATE) gate(); else setTimeout(exit, Math.max(0, LOOP - (abs() - t0)));
  }

  function start(g) {
    var canWorker = !!(window.Worker && window.createImageBitmap && cv.transferControlToOffscreen && window.OffscreenCanvas);
    if (canWorker) {
      try {
        var src = 'importScripts(' + JSON.stringify(DSRC) + ');var R=null;' + makeRenderer.toString() +
          ';function abs(){return (performance.timeOrigin||0)+performance.now()}' +
          'function loop(){if(R)R.frame(abs());(self.requestAnimationFrame?requestAnimationFrame(loop):setTimeout(loop,16))}' +
          'self.onmessage=function(e){var d=e.data;if(d.cv){try{R=makeRenderer(d.cv,d.bmp,d.g);R.frame(abs());self.postMessage({ok:1});loop()}catch(err){self.postMessage({fail:1})}}}';
        var url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
        var oc = cv.transferControlToOffscreen();
        worker = new Worker(url); URL.revokeObjectURL(url);
        worker.onmessage = function (e) { if (e.data && e.data.ok) go(); else exit(); };
        worker.onerror = function () { exit(); };
        createImageBitmap(img).then(function (bmp) {
          if (gone) return;
          worker.postMessage({ cv: oc, bmp: bmp, g: g }, [oc, bmp]);
        }).catch(exit);
        return;
      } catch (e) { if (worker) { worker.terminate(); worker = null; } }
      if (cv.width === 0) { exit(); return; }
    }
    try { R = makeRenderer(cv, img, g); } catch (e) { exit(); return; }
    (function loop() { if (gone) return; R.frame(abs()); raf = requestAnimationFrame(loop); })();
    go();
  }
  function exit() {
    if (gone || out) return; out = true; clearTimeout(cap); clearTimeout(hard);
    loader.classList.add('intro-hide');
    html.classList.remove('intro-lock');
    if (GATE && GATE.exit) try { GATE.exit(); } catch (e) {}
    loader.addEventListener('transitionend', function (e) { if (e.target === loader) teardown(); });
    setTimeout(teardown, FADE + 150);
  }
  function teardown() {
    if (gone) return;
    gone = true; out = true; clearTimeout(cap); clearTimeout(hard); cancelAnimationFrame(raf); html.classList.remove('intro-lock');
    if (worker) { worker.terminate(); worker = null; }
    if (loader.parentNode) loader.parentNode.removeChild(loader);
  }
})();
