(() => {
  const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  if (!(window.CSS && CSS.supports && CSS.supports('animation-timeline', 'view()'))) root.classList.add('no-sda');

  // image state: .is-loaded / .is-missing (missing files fall back to the striped placeholder)
  document.querySelectorAll('#case img').forEach((img) => {
    const ok = () => { img.classList.remove('is-missing'); img.classList.add('is-loaded'); };
    const bad = () => {
      const alt = img.dataset.alt;
      if (alt && !img.dataset.tried) { img.dataset.tried = '1'; img.src = alt; return; }
      img.classList.add('is-missing');
    };
    if (img.complete) { img.naturalWidth ? ok() : (img.currentSrc || img.src) && bad(); }
    img.addEventListener('load', ok); img.addEventListener('error', bad);
  });

  // looping videos: play while visible, restart from 0 each time they re-enter view
  document.querySelectorAll('video[data-restart]').forEach(v => {
    let away = false;
    new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { if (away) { v.currentTime = 0; away = false; } v.play().catch(() => {}); }
      else { away = true; v.pause(); }
    }, { threshold: 0 }).observe(v.closest('section') || v);
  });

  // in-view: .is-on while visible (loops run), .is-in once (one-shot reveals)
  const io = new IntersectionObserver((es) => es.forEach((e) => {
    const el = e.target; clearTimeout(el._mt);
    if (e.isIntersecting) {
      el._mt = setTimeout(() => { el.classList.add('is-on', 'is-in'); el.dispatchEvent(new CustomEvent('mse:on')); }, 60);
    } else if (el.classList.contains('is-on')) {
      el.classList.remove('is-on'); if (el.closest('.mse-comp')) el.classList.remove('is-in'); el.dispatchEvent(new CustomEvent('mse:off'));
    }
  }), { threshold: 0.15 });
  document.querySelectorAll('.mse-io').forEach((el) => io.observe(el));

  // browser windows: video only loads/plays while on screen; fallback scroll runs until it can play
  document.querySelectorAll('.mse-browser__view').forEach((view) => {
    const v = view.querySelector('video'); if (!v) return;
    if (RM) {
      if (v.poster) { const i = new Image(); i.onload = () => view.classList.add('has-video'); i.src = v.poster; }
      return;
    }
    let loaded = false;
    const show = () => view.classList.add('has-video');
    v.addEventListener('loadeddata', show); v.addEventListener('canplay', show);
    const load = () => {
      if (loaded) return; loaded = true;
      v.preload = 'auto';
      [['mp4', 'video/mp4'], ['webm', 'video/webm']].forEach(([k, t]) => {
        if (!v.dataset[k]) return;
        const s = document.createElement('source'); s.src = v.dataset[k]; s.type = t; v.appendChild(s);
      });
      v.load();
    };
    // prefetch well before it scrolls into view, and in the background after page load
    const pre = new IntersectionObserver(([e]) => { if (e.isIntersecting) { load(); pre.disconnect(); } }, { rootMargin: '1500px 0px' });
    pre.observe(view);
    const idle = () => setTimeout(load, 800);
    document.readyState === 'complete' ? idle() : addEventListener('load', idle, { once: true });
    view.addEventListener('mse:on', () => {
      load();
      const p = v.play(); if (p && p.catch) p.catch(() => {});
    });
    view.addEventListener('mse:off', () => { v.pause(); try { v.currentTime = 0; } catch (e) {} });
    if (view.classList.contains('is-on')) view.dispatchEvent(new CustomEvent('mse:on'));
  });

  // PT/EN switch every 3s while visible
  document.querySelectorAll('[data-lang-swap]').forEach((el) => {
    let id;
    el.addEventListener('mse:on', () => { if (RM) return; clearInterval(id); id = setInterval(() => el.classList.toggle('is-en'), 3000); });
    el.addEventListener('mse:off', () => clearInterval(id));
  });

  // simulated hover loop (site components): toggles every 2.5s while visible
  document.querySelectorAll('[data-hover-loop]').forEach((el) => {
    let id;
    el.addEventListener('mse:on', () => { if (RM) return; clearInterval(id); id = setInterval(() => el.classList.toggle('is-h'), 2500); });
    el.addEventListener('mse:off', () => { clearInterval(id); el.classList.remove('is-h'); });
  });

  // gallery: mouse drag-to-scroll (touch scrolls natively), snap restores on release
  document.querySelectorAll('[data-drag]').forEach((tr) => {
    let down = false, sx = 0, sl = 0;
    tr.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; sx = e.clientX; sl = tr.scrollLeft; tr.classList.add('is-drag'); tr.setPointerCapture(e.pointerId);
    });
    tr.addEventListener('pointermove', (e) => { if (down) tr.scrollLeft = sl - (e.clientX - sx); });
    const up = () => { if (!down) return; down = false; tr.classList.remove('is-drag'); };
    tr.addEventListener('pointerup', up); tr.addEventListener('pointercancel', up);
    tr.addEventListener('dragstart', (e) => e.preventDefault());
  });
})();
