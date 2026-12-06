/* ============================================================
   Mobile / tablet navigation (≤1100px).
   Self-contained: builds a burger button into .nav-aux and a
   fullscreen overlay menu cloned from the page's own .nav__links,
   plus an "Agendar reunião" CTA. No per-page markup needed —
   every page just loads this script. The desktop centred links
   and the language switcher are left untouched.
   ============================================================ */
(function () {
  function init() {
    var nav = document.getElementById('nav') || document.querySelector('.nav');
    var aux = document.querySelector('.nav-aux');
    var links = document.querySelector('.nav__links');
    if (!nav || !aux) return;
    if (document.getElementById('nav-mb')) return; // page ships its own .mo menu (home / Sobre / Projetos)
    if (aux.querySelector('.nav__burger')) return; // already initialised
    // keep right-aligned desktop links clear of the lang pill + CTA
    var syncAux = function () {
      var lang = aux.querySelector('.nav__lang');
      var w = lang ? lang.getBoundingClientRect().width : 0;
      document.documentElement.style.setProperty('--nav-aux-w', Math.round(w) + 'px');
      var cta = aux.querySelector('.nav__cta');
      if (cta) document.documentElement.style.setProperty('--nav-cta-w', (cta.scrollWidth - (parseFloat(getComputedStyle(cta).paddingLeft) || 0) * 2 + 48) + 'px');
      var ct = links && links.querySelector('a[href$="contato.html"]');
      if (ct) document.documentElement.style.setProperty('--nav-contato-w', (ct.getBoundingClientRect().width + 36) + 'px');
    };
    syncAux();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(syncAux);
    if (window.ResizeObserver) new ResizeObserver(syncAux).observe(aux);
    // Pages with no centre links (e.g. the thank-you page) need no menu —
    // the logo + language pill already fit a phone width on their own.
    if (!links || links.querySelectorAll('a').length === 0) return;

    // ---- Burger button (lives in the fixed top-right aux bar) ----
    var burger = document.createElement('button');
    burger.className = 'nav__burger';
    burger.type = 'button';
    burger.setAttribute('aria-label', 'Abrir menu');
    burger.setAttribute('aria-expanded', 'false');
    burger.innerHTML = '<span></span><span></span><span></span>';
    aux.appendChild(burger);

    // ---- Fullscreen overlay menu ----
    var overlay = document.createElement('div');
    overlay.className = 'nav-mobile';
    overlay.setAttribute('aria-hidden', 'true');

    var inner = document.createElement('div');
    inner.className = 'nav-mobile__inner';

    var list = document.createElement('div');
    list.className = 'nav-mobile__links';
    if (links) {
      links.querySelectorAll('a').forEach(function (a) {
        var c = a.cloneNode(true);
        c.removeAttribute('id');
        list.appendChild(c);
      });
    }
    inner.appendChild(list);

    // Reuse the same lead-modal trigger as the rest of the site.
    // This CTA is created after each page's inline script has already bound
    // its [data-open-lead] buttons, so it forwards the click to the page's
    // own trigger instead of relying on a listener it never received.
    var cta = document.createElement('a');
    cta.className = 'nav-mobile__cta';
    cta.href = 'contato.html';
    cta.setAttribute('data-open-lead', ''); // keeps nav-transition.js from hijacking it as a page change
    cta.textContent = 'Agendar reunião';
    cta.addEventListener('click', function (e) {
      var trigger = document.querySelector('.nav__cta[data-open-lead]') ||
        Array.prototype.find.call(document.querySelectorAll('[data-open-lead]'), function (el) {
          return !overlay.contains(el);
        });
      if (!trigger) return; // no modal on this page: follow the link to contato.html
      e.preventDefault();
      close(true);
      trigger.click();
    });
    inner.appendChild(cta);

    overlay.appendChild(inner);
    overlay.inert = true; // closed menu must not be reachable by keyboard
    document.body.appendChild(overlay);

    var root = document.documentElement;
    function open() {
      overlay.classList.add('open');
      overlay.setAttribute('aria-hidden', 'false');
      overlay.inert = false;
      burger.classList.add('is-open');
      burger.setAttribute('aria-expanded', 'true');
      burger.setAttribute('aria-label', 'Fechar menu');
      root.classList.add('nav-open');
      var first = list.querySelector('a');
      if (first) first.focus({ preventScroll: true });
    }
    function close(keepFocus) {
      var hadFocus = overlay.contains(document.activeElement);
      overlay.classList.remove('open');
      overlay.setAttribute('aria-hidden', 'true');
      overlay.inert = true;
      burger.classList.remove('is-open');
      burger.setAttribute('aria-expanded', 'false');
      burger.setAttribute('aria-label', 'Abrir menu');
      root.classList.remove('nav-open');
      if (hadFocus && keepFocus !== true) burger.focus({ preventScroll: true });
    }
    function toggle() { overlay.classList.contains('open') ? close() : open(); }

    burger.addEventListener('click', toggle);
    overlay.addEventListener('click', function (e) {
      // Close when a link/CTA is chosen, or when the backdrop is tapped.
      if (e.target.closest('a') || e.target === overlay) close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && overlay.classList.contains('open')) close();
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1100 && overlay.classList.contains('open')) close();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
