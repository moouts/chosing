/* Home — mobile header behaviour + language row in the mobile menu (≤767px). */
(function () {
  var root = document.documentElement;
  var mq = window.matchMedia('(max-width: 767px)');
  var lastY = window.scrollY || 0, ticking = false;
  function update() {
    ticking = false;
    var y = Math.max(0, window.scrollY || 0);
    if (!mq.matches) { root.classList.remove('hdr-solid', 'hdr-hidden'); lastY = y; return; }
    root.classList.toggle('hdr-solid', y > 8);
    if (root.classList.contains('nav-open') || y < 72) root.classList.remove('hdr-hidden');
    else if (y - lastY > 4) root.classList.add('hdr-hidden');
    else if (lastY - y > 4) root.classList.remove('hdr-hidden');
    if (Math.abs(y - lastY) > 4) lastY = y;
  }
  window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  (mq.addEventListener ? mq.addEventListener('change', update) : mq.addListener(update));
  update();

  var inner = document.querySelector('.nav-mobile__inner');
  var opts = document.querySelectorAll('#nav-lang button[data-lang]');
  if (!inner || !opts.length) return;
  var row = document.createElement('div');
  row.className = 'nav-mobile__lang';
  row.setAttribute('role', 'group');
  row.setAttribute('aria-label', 'Idioma');
  row.innerHTML = '<span class="nav-mobile__lang-label">Idioma:</span>';
  var btns = [];
  opts.forEach(function (o, i) {
    if (i) { var s = document.createElement('span'); s.className = 'nav-mobile__lang-sep'; s.setAttribute('aria-hidden', 'true'); s.textContent = '/'; row.appendChild(s); }
    var b = document.createElement('button');
    b.type = 'button';
    var code = o.getAttribute('data-lang');
    b.textContent = code === 'pt-BR' ? 'PT-BR' : code.split('-')[0].toUpperCase();
    b.addEventListener('click', function (e) { e.stopPropagation(); o.click(); sync(); });
    row.appendChild(b); btns.push([b, o]);
  });
  function sync() { btns.forEach(function (p) { p[0].setAttribute('aria-pressed', p[1].getAttribute('aria-selected') === 'true' ? 'true' : 'false'); }); }
  sync();
  inner.appendChild(row);
})();
