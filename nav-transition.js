/* ============================================================
   Page-to-page transition.
   Intercepts clicks on internal navigation links and fades the
   screen to black before navigating; the destination page then
   plays the intro loading animation, so navigation reads as one
   continuous loading transition.

   EXCLUDED (no transition):
   - [data-open-lead]  → buttons that open the contact pop-up
   - href="#..."       → in-page anchor links (smooth scroll)
   - target="_blank" / external origin / download links
   - links to the current page
   ============================================================ */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;

  var overlay = null;
  function makeOverlay() {
    overlay = document.createElement('div');
    overlay.id = 'page-exit';
    overlay.style.cssText =
      'position:fixed;inset:0;z-index:99999;background:#000;opacity:0;' +
      'transition:opacity .3s cubic-bezier(.4,0,.2,1);pointer-events:none;will-change:opacity;';
    document.body.appendChild(overlay);
  }

  function isInternalNav(a) {
    if (!a) return false;
    if (a.hasAttribute('data-open-lead')) return false;   // contact pop-up triggers
    if (a.target === '_blank') return false;              // opens a new tab
    if (a.hasAttribute('download')) return false;
    var href = a.getAttribute('href');
    if (!href || href[0] === '#') return false;           // in-page anchor
    if (/^(mailto:|tel:|javascript:)/i.test(href)) return false;
    var url;
    try { url = new URL(a.href, location.href); } catch (e) { return false; }
    if (url.origin !== location.origin) return false;     // external site
    // same page (only hash / identical URL) → not a real navigation
    if (url.pathname === location.pathname && url.search === location.search) return false;
    return true;
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented) return;
    // let modified clicks (new tab / new window / download) behave normally
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || !isInternalNav(a)) return;

    e.preventDefault();
    var dest = a.href;
    if (!overlay) makeOverlay();
    overlay.getBoundingClientRect();   // force reflow so the transition runs
    overlay.style.opacity = '1';
    // navigate once the screen is covered; the destination paints black instantly
    setTimeout(function () { window.location.href = dest; }, 290);
  }, true);

  // If the page is restored from the bfcache (back/forward), clear the overlay.
  window.addEventListener('pageshow', function (e) {
    if (e.persisted && overlay) overlay.style.opacity = '0';
  });
})();
