/* CHOSING© DEPT. — "Para quem construímos": dither textures, system screens, motion, i18n, lead org type. */
(function () {
  'use strict';
  var root = document.getElementById('para-quem'); if (!root) return;
  var RM = matchMedia('(prefers-reduced-motion: reduce)').matches, G = !!(window.gsap && window.ScrollTrigger), A = G && !RM;
  var MOB = matchMedia('(max-width: 767px)'), DESK = matchMedia('(min-width: 1101px)');
  if (G) gsap.registerPlugin(ScrollTrigger);
  if (!A) root.classList.add('pq--static');

  var D = {
    pt: { sig: 'Para quem construímos', a: 'Do setor privado ao público', b: '', s: 'Ajudamos companhias e órgãos com o mesmo desafio: colocar tecnologia em produção sobre dados sensíveis\ne regras que não admitem erros. Muda o contexto, a engenharia é a mesma.',
      l1: 'Setor privado', h1: 'Para empresas', p1: 'Plataformas, produtos e operações com IA no núcleo, do MVP à escala. Um departamento de tecnologia completo, sem você precisar montar um, e com a autonomia sempre do seu lado.', b1: 'Ver soluções',
      l2: 'Setor público', h2: 'Para instituições governamentais', p2: 'Sistemas para gestão de processos, licitações, atendimento e dados, com cada decisão rastreável e arquitetura desenhada para LGPD, auditoria e fiscalização.', b2: 'Ver soluções', sig2: 'O que criamos',
      n1: 'Novo', n2: 'Agentes', n3: 'Dados', n4: 'Mais',
      e_bc: 'Operação · Comercial', e_t: 'Previsão de fechamento', e_ag: 'Agentes revisaram 214 oportunidades desde ontem', e_k1: 'Prontas para contato', e_k2: 'Em risco', e_t1: 'Pipeline', e_t2: 'Scoring', e_t3: 'Forecast', opp: 'Oportunidade', st1: 'Proposta', st2: 'Negociação', st3: 'Qualificação',
      o_bc: 'Gestão · Contratações', o_t: 'Processos e licitações', o_ag: 'Cada decisão registrada na trilha de auditoria', o_k1: 'Processos em análise', o_k2: 'Prazos nesta semana', o_t1: 'Processos', o_t2: 'Documentos', o_t3: 'Auditoria', o_t4: 'LGPD',
      r1: 'Pregão eletrônico nº 0042/2026', r1s: 'Em análise', r2: 'Dispensa nº 0118/2026', r2s: 'Parecer emitido', r3: 'Contrato nº 0031/2026', r3s: 'Vigente' },
    en: { sig: 'Who we build for', a: 'From the private to the public sector.', b: '', s: 'We help companies and public agencies with the same challenge: putting AI into production on sensitive data and rules that leave no room for improvisation. The context changes, the engineering stays the same.',
      l1: 'Private sector', h1: 'For companies', p1: 'Platforms, products and operations with AI at the core, from MVP to scale. A complete technology department, without you having to build one, and with autonomy always on your side.', b1: 'See solutions',
      l2: 'Public sector', h2: 'For public agencies', p2: 'Systems for process management, procurement, public services and data, with every decision traceable and an architecture designed for LGPD, audits and oversight.', b2: 'See solutions', sig2: 'What we build',
      n1: 'New', n2: 'Agents', n3: 'Data', n4: 'More',
      e_bc: 'Operations · Sales', e_t: 'Close forecast', e_ag: 'Agents reviewed 214 opportunities since yesterday', e_k1: 'Ready for outreach', e_k2: 'At risk', e_t1: 'Pipeline', e_t2: 'Scoring', e_t3: 'Forecast', opp: 'Opportunity', st1: 'Proposal', st2: 'Negotiation', st3: 'Qualification',
      o_bc: 'Management · Procurement', o_t: 'Processes and tenders', o_ag: 'Every decision logged in the audit trail', o_k1: 'Processes under review', o_k2: 'Deadlines this week', o_t1: 'Processes', o_t2: 'Documents', o_t3: 'Audit', o_t4: 'LGPD',
      r1: 'Electronic auction no. 0042/2026', r1s: 'Under review', r2: 'Direct award no. 0118/2026', r2s: 'Opinion issued', r3: 'Contract no. 0031/2026', r3s: 'In force' },
    es: { sig: 'Para quién construimos', a: 'Del sector privado al público.', b: '', s: 'Ayudamos a empresas y organismos públicos con el mismo desafío: poner IA en producción sobre datos sensibles y reglas que no admiten improvisación. Cambia el contexto, la ingeniería es la misma.',
      l1: 'Sector privado', h1: 'Para empresas', p1: 'Plataformas, productos y operaciones con IA en el núcleo, del MVP a la escala. Un departamento de tecnología completo, sin que tengas que montar uno, y con la autonomía siempre de tu lado.', b1: 'Ver soluciones',
      l2: 'Sector público', h2: 'Para organismos públicos', p2: 'Sistemas para gestión de procesos, licitaciones, atención y datos, con cada decisión trazable y una arquitectura diseñada para la LGPD, la auditoría y la fiscalización.', b2: 'Ver soluciones', sig2: 'Lo que creamos',
      n1: 'Nuevo', n2: 'Agentes', n3: 'Datos', n4: 'Más',
      e_bc: 'Operación · Comercial', e_t: 'Previsión de cierre', e_ag: 'Los agentes revisaron 214 oportunidades desde ayer', e_k1: 'Listas para contacto', e_k2: 'En riesgo', e_t1: 'Pipeline', e_t2: 'Scoring', e_t3: 'Forecast', opp: 'Oportunidad', st1: 'Propuesta', st2: 'Negociación', st3: 'Calificación',
      o_bc: 'Gestión · Contrataciones', o_t: 'Procesos y licitaciones', o_ag: 'Cada decisión registrada en la pista de auditoría', o_k1: 'Procesos en análisis', o_k2: 'Plazos esta semana', o_t1: 'Procesos', o_t2: 'Documentos', o_t3: 'Auditoría', o_t4: 'LGPD',
      r1: 'Subasta electrónica n.º 0042/2026', r1s: 'En análisis', r2: 'Contratación directa n.º 0118/2026', r2s: 'Dictamen emitido', r3: 'Contrato n.º 0031/2026', r3s: 'Vigente' },
    it: { sig: 'Per chi costruiamo', a: 'Dal settore privato al pubblico.', b: '', s: 'Aiutiamo aziende ed enti pubblici con la stessa sfida: portare l’IA in produzione su dati sensibili e regole che non ammettono improvvisazione. Cambia il contesto, l’ingegneria è la stessa.',
      l1: 'Settore privato', h1: 'Per le aziende', p1: 'Piattaforme, prodotti e operazioni con l’IA al centro, dall’MVP alla scala. Un reparto tecnologico completo, senza doverne costruire uno, e con l’autonomia sempre dalla tua parte.', b1: 'Vedi le soluzioni',
      l2: 'Settore pubblico', h2: 'Per gli enti pubblici', p2: 'Sistemi per la gestione di processi, gare d’appalto, servizi al cittadino e dati, con ogni decisione tracciabile e un’architettura progettata per LGPD, audit e controlli.', b2: 'Vedi le soluzioni', sig2: 'Cosa creiamo',
      n1: 'Nuovo', n2: 'Agenti', n3: 'Dati', n4: 'Altro',
      e_bc: 'Operazioni · Commerciale', e_t: 'Previsione di chiusura', e_ag: 'Gli agenti hanno esaminato 214 opportunità da ieri', e_k1: 'Pronte per il contatto', e_k2: 'A rischio', e_t1: 'Pipeline', e_t2: 'Scoring', e_t3: 'Forecast', opp: 'Opportunità', st1: 'Proposta', st2: 'Trattativa', st3: 'Qualifica',
      o_bc: 'Gestione · Appalti', o_t: 'Processi e gare', o_ag: 'Ogni decisione registrata nella traccia di audit', o_k1: 'Processi in esame', o_k2: 'Scadenze questa settimana', o_t1: 'Processi', o_t2: 'Documenti', o_t3: 'Audit', o_t4: 'LGPD',
      r1: 'Gara telematica n. 0042/2026', r1s: 'In esame', r2: 'Affidamento diretto n. 0118/2026', r2s: 'Parere emesso', r3: 'Contratto n. 0031/2026', r3s: 'In vigore' },
    fr: { sig: 'Pour qui nous construisons', a: 'Du secteur privé au public.', b: '', s: 'Nous accompagnons entreprises et organismes publics face au même défi : mettre l’IA en production sur des données sensibles et des règles qui ne tolèrent aucune improvisation. Le contexte change, l’ingénierie reste la même.',
      l1: 'Secteur privé', h1: 'Pour les entreprises', p1: 'Plateformes, produits et opérations avec l’IA au cœur, du MVP au passage à l’échelle. Un département technologique complet, sans avoir à en monter un, et avec l’autonomie toujours de votre côté.', b1: 'Voir les solutions',
      l2: 'Secteur public', h2: 'Pour les organismes publics', p2: 'Des systèmes pour la gestion des procédures, les marchés publics, l’accueil et les données, avec chaque décision traçable et une architecture conçue pour la LGPD, l’audit et le contrôle.', b2: 'Voir les solutions', sig2: 'Ce que nous créons',
      n1: 'Nouveau', n2: 'Agents', n3: 'Données', n4: 'Plus',
      e_bc: 'Opérations · Commercial', e_t: 'Prévision de signature', e_ag: 'Les agents ont analysé 214 opportunités depuis hier', e_k1: 'Prêtes à contacter', e_k2: 'À risque', e_t1: 'Pipeline', e_t2: 'Scoring', e_t3: 'Forecast', opp: 'Opportunité', st1: 'Proposition', st2: 'Négociation', st3: 'Qualification',
      o_bc: 'Gestion · Achats publics', o_t: 'Procédures et appels d’offres', o_ag: 'Chaque décision consignée dans la piste d’audit', o_k1: 'Procédures en analyse', o_k2: 'Échéances cette semaine', o_t1: 'Procédures', o_t2: 'Documents', o_t3: 'Audit', o_t4: 'LGPD',
      r1: 'Appel d’offres électronique n° 0042/2026', r1s: 'En analyse', r2: 'Marché de gré à gré n° 0118/2026', r2s: 'Avis rendu', r3: 'Contrat n° 0031/2026', r3s: 'En vigueur' }
  };
  function L() { var l = (document.documentElement.getAttribute('lang') || 'pt').slice(0, 2).toLowerCase(); return D[l] ? D[l] : D.pt; }
  function once(el, start, fn) { if (G) ScrollTrigger.create({ trigger: el, start: start, once: true, onEnter: fn }); else fn(); }

  /* ---------- title: words in mask lines (same choreography as the other section titles) ---------- */
  var T = root.querySelector('.pq__t'), S = root.querySelector('.pq__s'), entry = null, played = false;
  function words() {
    var out = []; T.textContent = '';
    L().a.split(/\s+/).forEach(function (w) {
      if (!w) return; if (out.length) T.appendChild(document.createTextNode(' '));
      var s = document.createElement('span'); s.className = 'pq-w'; s.textContent = w; T.appendChild(s); out.push(s);
    });
    return out;
  }
  function lines(ws) {
    var ls = [], cur, top = null;
    ws.forEach(function (w) { var t = w.offsetTop; if (top === null || Math.abs(t - top) > 4) { cur = []; ls.push(cur); top = t; } cur.push(w); });
    T.textContent = '';
    return ls.map(function (l, i) {
      var a = document.createElement('span'), b = document.createElement('span'); a.className = 'pq-ln'; b.className = 'pq-ln__i';
      l.forEach(function (w, k) { if (k) b.appendChild(document.createTextNode(' ')); b.appendChild(w); });
      a.appendChild(b); if (i) T.appendChild(document.createTextNode(' ')); T.appendChild(a); return b;
    });
  }
  function split() {
    if (entry) { entry.kill(); entry = null; }
    var ws = words(); T.classList.add('is-split');
    if (!A || played) { T.classList.add('done'); return; }
    T.classList.remove('done');
    var inn = lines(ws); gsap.set(inn, { yPercent: 105 });
    entry = gsap.to(inn, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: .07, paused: true,
      onStart: function () { gsap.set(inn, { willChange: 'transform' }); },
      onComplete: function () { T.classList.add('done'); gsap.set(inn, { clearProps: 'transform,willChange' }); entry = null; } });
  }
  function play() {
    if (played) return; played = true; if (entry) entry.play();
    gsap.to(S, { opacity: 1, y: 0, duration: .8, ease: 'expo.out', delay: .12, onComplete: function () { gsap.set(S, { clearProps: 'transform,opacity' }); } });
  }
  if (A) {
    gsap.set(S, { opacity: 0, y: 14 });
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(function () {
      split();
      once(T, 'top 82%', play);
      document.addEventListener('chosing:resplit', function () { if (entry && entry.isActive()) entry.progress(1); else split(); });
    });
  } else { words(); T.classList.add('done', 'is-split'); }

  /* ---------- i18n ---------- */
  function apply() {
    var d = L();
    [].forEach.call(document.querySelectorAll('[data-pqt]'), function (el) { var k = el.getAttribute('data-pqt'); if (d[k] != null) el.textContent = d[k]; });
    if (entry) { entry.progress(1); entry = null; }
    played = true; words(); T.classList.add('done', 'is-split'); if (A) gsap.set(S, { clearProps: 'transform,opacity' });
    if (G) ScrollTrigger.refresh();
  }
  var curLang = document.documentElement.getAttribute('lang');
  if (L() !== D.pt) apply();
  new MutationObserver(function () { var l = document.documentElement.getAttribute('lang'); if (l !== curLang) { curLang = l; apply(); } }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

  /* ---------- lead modal: pre-select organisation type ---------- */
  var sel = document.getElementById('lead-org'), org = document.querySelector('#lead-modal input[name="empresa"]');
  function syncOrg() { sel.classList.toggle('filled', !!sel.value); if (org) org.placeholder = sel.value === 'orgao-publico' ? 'Nome do órgão' : 'Nome da sua empresa'; }
  if (sel) {
    sel.addEventListener('change', syncOrg);
    [].forEach.call(root.querySelectorAll('[data-org]'), function (b) { b.addEventListener('click', function () { sel.value = b.getAttribute('data-org'); syncOrg(); }); });
  }
})();

/* O que criamos — accordion (one open at a time); panel height animated with GSAP (height:auto) */
(function () {
  var items = [].slice.call(document.querySelectorAll('.b-acc__i')); if (!items.length) return;
  var A = !!window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  function set(it, open) {
    if (it.classList.contains('is-open') === open) return;
    var p = it.querySelector('.b-acc__p');
    it.querySelector('.b-acc__b').setAttribute('aria-expanded', open ? 'true' : 'false');
    if (!A) { it.classList.toggle('is-open', open); return; }
    var h = p.getBoundingClientRect().height;
    it.classList.toggle('is-open', open);
    gsap.killTweensOf(p);
    gsap.fromTo(p, { height: h }, { height: open ? 'auto' : 0, duration: .55, ease: 'power3.inOut', onComplete: function () { gsap.set(p, { clearProps: 'height' }); if (window.ScrollTrigger) ScrollTrigger.refresh(); } });
  }
  items.forEach(function (it) {
    it.querySelector('.b-acc__b').addEventListener('click', function () {
      var open = !it.classList.contains('is-open');
      items.forEach(function (o) { if (o !== it) set(o, false); });
      set(it, open);
    });
  });
})();
