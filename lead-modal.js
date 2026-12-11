/* CHOSING© — lead modal: open/close choreography, validation, fetch submit, success screen.
   Shared by the home, Sobre and Projetos. Needs GSAP (falls back to a plain fade without it). */
(function () {
  'use strict';
  /* destino dos leads: configurado em lead-config.js (window.ChosingLead) */
  var modal = document.getElementById('lead-modal'); if (!modal) return;
  var card = modal.querySelector('.lead-modal__card'), form = modal.querySelector('.lead-modal__form');
  var scrim = modal.querySelector('.lead-modal__scrim'), media = modal.querySelector('.lead-modal__media');
  var title = modal.querySelector('.lead-modal__title'), closeBtn = modal.querySelector('.lead-modal__close');
  var submit = form.querySelector('.lead-modal__submit'), status = form.querySelector('.lead-modal__status');
  var G = !!window.gsap, RM = matchMedia('(prefers-reduced-motion: reduce)').matches, root = document.documentElement;
  var lastFocus = null, tl = null, isOpen = false, busy = false;

  /* ---------- success view (built once) ---------- */
  var done = document.createElement('div');
  done.className = 'lead-done'; done.hidden = true; done.setAttribute('tabindex', '-1');
  done.innerHTML = '<canvas class="lead-done__c" aria-hidden="true"></canvas>' +
    '<p class="lead-done__lbl">Solicitação recebida // CHOSING© DEPT.</p>' +
    '<h2 class="lead-done__t" id="lead-done-title">Recebemos, <span data-done-name></span>.</h2>' +
    '<p class="lead-done__p">Um especialista da CHOSING© vai falar com você pelo e-mail <b data-done-email></b> para marcar a conversa em até 24h.</p>' +
    '<ol class="lead-done__steps"><li>01 — Analisamos o seu cenário</li><li>02 — Um especialista entra em contato</li><li>03 — Reunião online de até 30 minutos</li></ol>' +
    '<div class="lead-done__act"><a class="lead-done__btn lead-done__btn--fill" href="projetos.html">Ver projetos ↳</a><button type="button" class="lead-done__btn" data-close>Fechar</button></div>' +
    '<a class="lead-done__ig" href="https://www.instagram.com/poweredbychosing/" target="_blank" rel="noopener">Enquanto isso, acompanhe a CHOSING© no Instagram ↗</a>';
  var inner = modal.querySelector('.lead-modal__in'); inner.parentNode.insertBefore(done, inner.nextSibling);

  /* title mask */
  if (title && !title.querySelector('.lm-mask')) { title.innerHTML = '<span class="lm-mask"><span class="lm-mask__i">' + title.innerHTML + '</span></span>'; }
  var titleI = title && title.querySelector('.lm-mask__i');
  function items() { return [].slice.call(modal.querySelectorAll('.lead-modal__sub, .lead-modal__form > *, .lead-modal__foot')); }

  /* ---------- image column "enters in resolution" (24 → 12 → 6px → sharp) ---------- */
  var B8 = [0,32,8,40,2,34,10,42,48,16,56,24,50,18,58,26,12,44,4,36,14,46,6,38,60,28,52,20,62,30,54,22,3,35,11,43,1,33,9,41,51,19,59,27,49,17,57,25,15,47,7,39,13,45,5,37,63,31,55,23,61,29,53,21];
  var dcv = document.createElement('canvas'); dcv.className = 'lead-modal__dither'; dcv.setAttribute('aria-hidden', 'true');
  if (media) media.appendChild(dcv);
  function mediaSrc() {
    var vv = media && media.querySelector('video');
    if (vv) return vv.readyState >= 2 && vv.videoWidth ? vv : null;
    var slot = media && media.querySelector('image-slot'), im = slot && slot._img;
    if (!im) im = media && media.querySelector('img');
    return im && im.naturalWidth && im.getAttribute('src') ? im : null;
  }
  function dither(cell) {
    if (!media) return; var r = media.getBoundingClientRect(); if (!r.width) return;
    var d = Math.min(devicePixelRatio || 1, 2), c = dcv.getContext('2d'); dcv.width = Math.round(r.width * d); dcv.height = Math.round(r.height * d);
    c.fillStyle = '#000'; c.fillRect(0, 0, dcv.width, dcv.height); dcv.style.opacity = '1';
    var im = mediaSrc(), cols = Math.ceil(r.width / cell), rows = Math.ceil(r.height / cell), px = null;
    if (im) {
      var o = document.createElement('canvas'), oc = o.getContext('2d'); o.width = cols; o.height = rows;
      var iw = im.videoWidth || im.naturalWidth, ih = im.videoHeight || im.naturalHeight;
      var ar = cols / rows, sr = iw / ih, sw, sh, sx, sy;
      var op = (im.tagName === 'IMG' ? getComputedStyle(im).objectPosition : '50% 50%').split(' '), fx = parseFloat(op[0]) / 100, fy = parseFloat(op[1] || op[0]) / 100;
      if (!(fx >= 0 && fx <= 1)) fx = .5; if (!(fy >= 0 && fy <= 1)) fy = .5;
      if (sr > ar) { sh = ih; sw = sh * ar; sx = (iw - sw) * fx; sy = 0; } else { sw = iw; sh = sw / ar; sx = 0; sy = (ih - sh) * fy; }
      try { oc.drawImage(im, sx, sy, sw, sh, 0, 0, cols, rows); px = oc.getImageData(0, 0, cols, rows).data; } catch (e) { px = null; }
    }
    c.fillStyle = '#F5F5F3'; var cs = cell * d;
    for (var y = 0; y < rows; y++) for (var x = 0; x < cols; x++) {
      var l = px ? (px[(y * cols + x) * 4] * .3 + px[(y * cols + x) * 4 + 1] * .59 + px[(y * cols + x) * 4 + 2] * .11) / 255 : .16;
      if (l > (B8[(y & 7) * 8 + (x & 7)] + .5) / 64) c.fillRect(Math.floor(x * cs), Math.floor(y * cs), Math.ceil(cs), Math.ceil(cs));
    }
  }

  /* ---------- open / close ---------- */
  function build() {
    var t = gsap.timeline({ paused: true, defaults: { overwrite: 'auto' } });
    t.fromTo(scrim, { opacity: 0 }, { opacity: .6, duration: .25, ease: 'none' }, 0)
     .fromTo(card, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: .7, ease: 'expo.inOut' }, 0)
     .call(function () { if (t.reversed()) { dcv.style.opacity = '1'; dither(24); } else dither(24); }, null, .3)
     .call(dither, [12], .48).call(dither, [6], .64)
     .fromTo(dcv, { opacity: 1 }, { opacity: 0, duration: .25, ease: 'power2.out' }, .8);
    if (titleI) t.fromTo(titleI, { yPercent: 105 }, { yPercent: 0, duration: .8, ease: 'expo.out' }, .42);
    t.fromTo(items(), { y: 12, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .05 }, .5);
    /* close button: no delayed entrance — it's visible as soon as the card is */
    gsap.set(closeBtn, { clearProps: 'opacity,transform,scale' });
    return t;
  }
  function open(trigger) {
    if (isOpen) return; isOpen = true; lastFocus = trigger || document.activeElement;
    var org = trigger && trigger.getAttribute && trigger.getAttribute('data-org'), sel = form.querySelector('[name="organizacao"]');
    if (org && sel && !busy) { sel.value = org; sel.classList.add('filled'); }
    if (modal.classList.contains('is-done')) resetDone();
    modal.classList.add('open'); modal.setAttribute('aria-hidden', 'false'); root.classList.add('lm-lock');
    var mv = media && media.querySelector('video'); if (mv) { mv.preload = 'auto'; mv.muted = true; var pp = mv.play(); if (pp && pp.catch) pp.catch(function () {}); }
    var first = form.querySelector('input, select');
    if (!G || RM) {
      modal.style.opacity = '0'; modal.style.transition = 'opacity .2s ease'; dcv.style.opacity = '0';
      requestAnimationFrame(function () { modal.style.opacity = '1'; });
      setTimeout(function () { first && first.focus({ preventScroll: true }); }, 60);
      return;
    }
    tl = tl || build(); tl.timeScale(1).play(0);
    gsap.delayedCall(.75, function () { if (isOpen && first) first.focus({ preventScroll: true }); });
  }
  function close() {
    if (!isOpen) return; isOpen = false;
    function finish() {
      modal.classList.remove('open'); modal.setAttribute('aria-hidden', 'true'); root.classList.remove('lm-lock');
      var mv = media && media.querySelector('video'); if (mv) mv.pause();
      modal.style.opacity = ''; if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    }
    if (!G || RM || !tl) { modal.style.opacity = '0'; setTimeout(finish, 200); return; }
    tl.eventCallback('onReverseComplete', function () { tl.eventCallback('onReverseComplete', null); finish(); });
    tl.timeScale(tl.duration() / .45).reverse();
  }
  document.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-open-lead]');
    if (t) { e.preventDefault(); open(t); return; }
    if (isOpen && e.target.closest('[data-close]') && modal.contains(e.target)) { e.preventDefault(); close(); }
  });
  document.addEventListener('keydown', function (e) {
    if (!isOpen) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    var f = [].filter.call(card.querySelectorAll('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])'), function (el) { return !el.disabled && el.offsetParent !== null; });
    if (!f.length) return; var a = f[0], z = f[f.length - 1];
    if (!card.contains(document.activeElement)) { e.preventDefault(); a.focus(); }
    else if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  });

  /* ---------- validation ---------- */
  var R = {
    nome: function (v) { return v.trim().split(/\s+/).filter(function (w) { return w.length > 1; }).length >= 2 || 'Informe nome e sobrenome.'; },
    telefone: function (v) { var d = v.replace(/\D/g, ''); return (d.length === 10 || d.length === 11) || (d ? 'Telefone incompleto.' : 'Informe seu telefone.'); },
    email: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || (v.trim() ? 'E-mail inválido.' : 'Informe seu e-mail.'); },
    organizacao: function (v) { return !!v || 'Selecione uma opção.'; },
    empresa: function (v) { return v.trim().length >= 2 || 'Informe o nome da empresa.'; },
    cargo: function (v) { return v.trim().length >= 2 || 'Informe seu cargo.'; },
    time: function (v) { return !!v || 'Selecione uma opção.'; },
    necessidade: function (v) { return !!v || 'Selecione uma opção.'; }
  };
  var tried = false;
  function host(el) { return el.type === 'checkbox' ? el.closest('.lead-modal__check') : el.closest('.lead-modal__field'); }
  function set(el, msg) {
    var h = host(el); if (!h) return; var e = h.querySelector('.lead-modal__err');
    if (msg) { if (!e) { e = document.createElement('span'); e.className = 'lead-modal__err'; e.id = el.id + '-err'; h.appendChild(e); } e.textContent = msg; h.classList.add('is-err'); el.setAttribute('aria-invalid', 'true'); el.setAttribute('aria-describedby', e.id); }
    else { if (e) e.remove(); h.classList.remove('is-err'); el.removeAttribute('aria-invalid'); el.removeAttribute('aria-describedby'); }
  }
  function check(el) {
    var r; if (el.type === 'checkbox') r = el.checked || 'Aceite a Política de Privacidade para continuar.';
    else { var fn = R[el.name]; if (!fn) return true; r = fn(el.value); }
    set(el, r === true ? '' : r); return r === true;
  }
  function all() { var ok = true, first = null; form.querySelectorAll('input, select').forEach(function (el) { if (!check(el)) { ok = false; if (!first) first = el; } }); return { ok: ok, first: first }; }
  ['input', 'change'].forEach(function (ev) { form.addEventListener(ev, function (e) { if (e.target.classList.contains('lead-modal__select')) e.target.classList.toggle('filled', !!e.target.value); if (tried) check(e.target); }); });
  form.addEventListener('focusout', function (e) { var el = e.target; if (el.matches('input:not([type="checkbox"]), select') && (tried || el.value)) check(el); });

  /* phone mask */
  var ph = form.querySelector('[data-mask-phone]');
  if (ph) {
    var fmt = function (v) { var d = v.replace(/\D/g, '').slice(0, 11); if (!d) return ''; if (d.length < 3) return '(' + d; var r = '(' + d.slice(0, 2) + ') ', n = d.slice(2); if (d.length <= 10) return r + n.slice(0, 4) + (n.length > 4 ? '-' + n.slice(4) : ''); return r + n.slice(0, 5) + '-' + n.slice(5); };
    ph.addEventListener('input', function () { var p = ph.selectionStart, l = ph.value.length; ph.value = fmt(ph.value); var np = p + (ph.value.length - l); try { ph.setSelectionRange(np, np); } catch (e) {} });
    ph.addEventListener('blur', function () { if (/^\($/.test(ph.value)) ph.value = ''; });
  }

  /* ---------- submit ---------- */
  var label = submit.textContent.trim();
  function setBusy(on) {
    busy = on; form.classList.toggle('is-busy', on);
    form.querySelectorAll('input, select, button').forEach(function (el) { el.disabled = on; });
    submit.innerHTML = on ? '<span>Enviando</span><span class="lm-dots" aria-hidden="true"><i></i><i></i><i></i></span>' : label;
    submit.setAttribute('aria-busy', on ? 'true' : 'false');
  }
  function payload() {
    var v = function (n) { var el = form.elements[n]; return el ? el.value.trim() : ''; };
    return { nome: v('nome'), telefone: v('telefone'), email: v('email'), organizacao: v('organizacao'), empresa: v('empresa'), cargo: v('cargo'), time: v('time'), necessidade: v('necessidade'), termos_aceitos: !!(form.elements.termos && form.elements.termos.checked), origem: 'modal:' + (location.pathname.split('/').pop() || 'index.html') };
  }
  function send(data) {
    /* sem sucesso simulado: sem endpoint configurado o envio falha e o visitante vê a alternativa por e-mail */
    if (!window.ChosingLead) return Promise.reject(new Error('lead-config.js ausente'));
    return window.ChosingLead.send(data);
  }
  form.addEventListener('submit', function (e) {
    e.preventDefault(); if (busy) return; tried = true;
    var r = all(); if (!r.ok) { r.first.focus({ preventScroll: false }); return; }
    status.textContent = ''; status.hidden = true;
    var data = payload(); setBusy(true);
    send(data).then(function () {
      showDone(data);
    }).catch(function () {
      setBusy(false);
      if (window.ChosingLead) status.innerHTML = window.ChosingLead.errorHTML(data);
      else status.textContent = 'Não foi possível enviar agora. Tente de novo.';
      status.hidden = false;
      submit.focus();
    });
  });

  /* ---------- success screen ---------- */
  function playC() {
    var cv = done.querySelector('.lead-done__c'), C = window.ChosingC; if (!cv || !C) return;
    var d = Math.min(devicePixelRatio || 1, 2), S = 140; cv.width = S * d; cv.height = S * d;
    var img = new Image(); img.onload = function () {
      var t0 = performance.now(), rr = C.make(cv, img, { D: d, size: S, cx: S / 2, cy: S / 2, LOOP: C.loop, t0: t0, bg: null, fg: '#fff', cellK: .5 });
      if (RM) { rr.frame(t0 + C.loop - 1); return; }
      (function loop(now) { var e = now - t0; rr.frame(e >= C.loop ? t0 + C.loop - 1 : now); if (e < C.loop && modal.classList.contains('is-done')) requestAnimationFrame(loop); })(t0);
    };
    img.src = C.src;
  }
  function showDone(data) {
    done.querySelector('[data-done-name]').textContent = data.nome.split(/\s+/)[0];
    done.querySelector('[data-done-email]').textContent = data.email;
    var parts = [].slice.call(done.children);
    function enter() {
      inner.hidden = true; done.hidden = false; modal.classList.add('is-done');
      card.setAttribute('aria-labelledby', 'lead-done-title'); done.focus({ preventScroll: true });
      playC();
      if (G && !RM) {
        gsap.fromTo(parts, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out', stagger: .05, clearProps: 'transform,opacity' });
        gsap.fromTo(done.querySelectorAll('.lead-done__steps li'), { '--ln': 0 }, { '--ln': 1, duration: .6, ease: 'power3.out', stagger: .08, delay: .25 });
      }
    }
    if (G && !RM) gsap.to([title].concat(items()).filter(function (el) { return el && !el.classList.contains('lead-modal__foot'); }), { y: -12, opacity: 0, duration: .3, ease: 'power3.in', stagger: .03, onComplete: enter });
    else enter();
  }
  function resetDone() {
    modal.classList.remove('is-done'); done.hidden = true; inner.hidden = false; card.setAttribute('aria-labelledby', 'lead-modal-title');
    setBusy(false); form.reset(); tried = false; form.querySelectorAll('.lead-modal__select').forEach(function (s) { s.classList.remove('filled'); });
    form.querySelectorAll('input, select').forEach(function (el) { set(el, ''); });
    if (G) gsap.set(items().concat(title ? [title] : []), { clearProps: 'transform,opacity' });
  }
})();
