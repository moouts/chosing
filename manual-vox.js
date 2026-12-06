/* CHOSING© — Manual: VOLUME EM PIXEL (critério de pixel art isométrica 2:1; referência de técnica: Habbo, nenhum sprite copiado).
   Paleta exclusiva de 7 cinzas, contorno #000 por objeto, luz fixa de cima/esquerda (topo #F5F5F3, esquerda #8C8C8C, direita #262626),
   brilho de aresta #FFF, motivos regulares. Cena em 1× ampliada só por fator inteiro. Motor: assets/px-iso.js + assets/px-scenes.js.
   Os helpers antigos (ht, xp, wire, globe, axo, st, hti) passam a desenhar neste critério. */
(function () {
  var X = window.PXI, S = window.PXS, P = '#F5F5F3', MX = M.X, FONT = "'Helvetica Neue',Helvetica,Arial,sans-serif";
  /* SVG na maior escala inteira que cabe em w×h (com faixa de rótulos à direita) */
  function fitF(r, w, h, tw) { return Math.max(1, Math.floor(Math.min((w - (tw || 0)) / r.w, h / r.h))); }
  function pxs(r, w, h, o) {
    o = o || {}; var labs = r.labels || [], tw = labs.length && o.labels !== false ? (o.textW == null ? 150 : o.textW) : 0, F = o.F || fitF(r, w, h, tw), fs = (o.fs || 12) / F;
    var s = nsvg(r, F, { st: 'margin:auto;' + (o.st || '') });
    if (!tw) return s;
    var W = r.w + tw / F, head = s.slice(0, s.indexOf('>') + 1).replace('width="' + r.w * F + '"', 'width="' + Math.round(W * F) + '"').replace('viewBox="0 0 ' + r.w + ' ' + r.h + '"', 'viewBox="0 0 ' + W + ' ' + r.h + '"');
    var body = s.slice(s.indexOf('>') + 1, -6), lx = r.w + 4 / F, q = 4 / F, add = '';
    labs.forEach(function (L) {
      var y = L.y + .5; add += '<path d="M' + (L.x + 1) + ' ' + y + 'H' + lx + '" stroke="' + P + '" stroke-width="' + (1 / F) + '" fill="none" shape-rendering="crispEdges"/><rect x="' + (lx - q / 2) + '" y="' + (y - q / 2) + '" width="' + q + '" height="' + q + '" fill="' + P + '"/>';
      add += '<text x="' + (lx + 8 / F) + '" y="' + (y + fs * .36) + '" fill="' + P + '" style="font:500 ' + fs + 'px ' + FONT + ';letter-spacing:.06em;text-transform:uppercase">' + L.t + '</text>';
      if (L.s) add += '<text x="' + (lx + 8 / F) + '" y="' + (y + fs * 1.76) + '" fill="#8C8C8C" style="font:500 ' + fs + 'px ' + FONT + ';letter-spacing:.06em;text-transform:uppercase">' + L.s + '</text>';
    });
    return head + body + add + '</svg>';
  }
  function sc(name, w, h, o) { o = o || {}; return pxs(S.S[name](o.opt || {}), w, h, o); }
  M.pxs = pxs; M.pxsc = sc;
  /* ---------- helpers antigos → pixel art isométrica ---------- */
  M.ht = function (w, h) { return sc('terrain', w, h); };
  M.xp = function (g, cell, ink, o) { return sc('minds', g[0].length * cell, g.length * cell, { st: (o || {}).st }); };
  M.wire = function (w, h, o) { return sc('terrain', w, h, { st: (o || {}).st }); };
  M.globe = function (w, h, o) { return sc('globe', w, h, { st: (o || {}).st }); };
  M.axo = function (w, h, layers, o) { return sc('dept', w, h, { st: (o || {}).st, opt: { layers: layers, squad: false }, textW: 140 }); };
  M.st = function (src, w, h, o) { o = o || {}; if (/chosing-c/.test(src)) return '<div style="width:' + w + 'px;height:' + h + 'px;display:grid;place-items:center;' + (o.st || '') + '">' + sc('matriz', w, h) + '</div>'; return '<img class="ph" data-ph="' + src + '" alt="' + (o.alt || '') + '" style="width:' + w + 'px;height:' + h + 'px;object-fit:cover;' + (o.st || '') + '">'; };
  M.hti = function (src, w, h, step, o) { o = o || {}; return '<img class="ph" data-ph="' + src + '" alt="" style="display:block;width:' + w + 'px;height:' + h + 'px;object-fit:cover;' + (o.st || '') + '">'; };

  var hd = M.hd, add = M.add, CH = M.CH;
  /* modo noturno (referência 06): mesmo desenho, contorno claro, superfícies escuras — troca de tons na saída do motor */
  var NIGHT = ['#111111', '#111111', '#1C1C1C', '#262626', '#5C5C5C', '#3A3A3A', '#FFFFFF', '#F5F5F3'], DAY = X.PAL.slice();
  var NON = false;
  function night(fn) { return function () { NON = true; try { return fn.apply(this, arguments); } finally { NON = false; } }; }
  /* saída noturna: contorno (máscara ol do motor) → #F5F5F3; demais tons trocados pela tabela NIGHT */
  function nsvg(r, F, o) { if (!NON) return X.svg(r, F, o); var q = { px: new Uint8Array(r.px), w: r.w, h: r.h }; if (r.ol) for (var i = 0; i < q.px.length; i++) if (r.ol[i]) q.px[i] = 7; for (i = 0; i < 8; i++) X.PAL[i] = NIGHT[i]; try { return X.svg(q, F, o); } finally { for (i = 0; i < 8; i++) X.PAL[i] = DAY[i]; } }
  function ncv(r) { if (!NON) return X.canvas1x(r); var q = { px: new Uint8Array(r.px), w: r.w, h: r.h }; if (r.ol) for (var i = 0; i < q.px.length; i++) if (r.ol[i]) q.px[i] = 7; for (i = 0; i < 8; i++) X.PAL[i] = NIGHT[i]; try { return X.canvas1x(q); } finally { for (i = 0; i < 8; i++) X.PAL[i] = DAY[i]; } }
  var RAMP = [['#000000', 'fundo'], ['#111111', 'piso · terreno · skyline'], ['#1C1C1C', 'face direita'], ['#262626', 'face esquerda · contorno da skyline'], ['#3A3A3A', 'topo'], ['#5C5C5C', 'frisos · caixilhos · juntas'], ['#8C8C8C', 'detalhe · sombra da copa'], ['#D4D4D2', 'janela acesa · copa'], ['#F5F5F3', 'contorno claro'], ['#FFFFFF', 'brilho · LED']];
  var ramp = function (sz) { return '<div class="g" style="grid-template-columns:repeat(5,minmax(0,1fr));gap:14px 12px">' + RAMP.map(function (r) { return '<div class="col" style="gap:6px"><span style="display:block;height:' + (sz || 44) + 'px;background:' + r[0] + ';box-shadow:inset 0 0 0 1px #3A3A3A"></span><span class="mt" style="font-size:11px">' + r[0] + '</span><span class="mt cg" style="font-size:10px;line-height:1.3">' + r[1] + '</span></div>'; }).join('') + '</div>'; };
  var scn = function (n, w, h, F) { return '<img alt="" src="assets/illus/' + n + '.png?v=3" width="' + w * F + '" height="' + h * F + '" style="display:block;width:' + w * F + 'px;height:' + h * F + 'px;image-rendering:pixelated;margin:auto">'; };
  var ul = function (a) { return '<ul class="rows">' + a.map(function (t) { return '<li class="sm" style="padding:11px 0">' + t + '</li>'; }).join('') + '</ul>'; };
  var DEPT_L = [{ t: 'PESSOAS', k: 'people' }, { t: 'PRODUTO', k: 'boxes' }, { t: 'DADOS', k: 'rows' }, { t: 'INFRAESTRUTURA', k: 'grid' }];

  /* ---------- cap 02 — uma linguagem, cinco assuntos ---------- */
  var vc = function (lock, subj, vis, role) { return '<div class="b k np" style="display:grid;grid-template-rows:minmax(0,1fr) auto"><div style="position:relative;overflow:hidden;display:grid;place-items:center">' + vis + '</div><div class="col" style="gap:14px;padding:24px 26px 28px;border-top:1px solid #262626"><span class="mt cg">' + role + '</span><div style="min-height:44px;display:flex;align-items:flex-end">' + lock + '</div><span class="mt">VOLUME EM PIXEL · ' + subj + '</span></div></div>'; };
  MX.voxVert = night(function () {
    var F = 2, W = 320, H = 560;
    add('Uma linguagem, cinco assuntos', '', '<div class="pd"><div class="hdr">' + hd('02 // Ilustração por vertente', 'Uma linguagem. Cinco assuntos.') + '<p class="sm dim" style="max-width:520px;text-align:right">Mesmo ângulo 2:1, mesma luz, mesma paleta de 7 cinzas, mesma escala 2×. A vertente muda o assunto, não o estilo.</p></div>' +
      '<div class="g" style="grid-template-columns:repeat(5,minmax(0,1fr))">' +
      vc(M.LW('v', 220), 'O © NO PEDESTAL', sc('matriz', W, H, { F: F }), 'MATRIZ') +
      vc(M.L('d', 22), 'A PILHA DO SQUAD', sc('dept', W, H, { F: F, opt: { layers: DEPT_L, squad: true }, textW: 0, labels: false }), 'PESSOAS') +
      vc(M.L('m', 22), 'A REDE', sc('minds', W, H, { F: F, opt: { R: 1.8 } }), 'IA') +
      vc(M.LK('ACADEMY', 22), 'A ESCADA', sc('academy', W, H, { F: F }), 'CONHECIMENTO') +
      vc(M.LK2(M.T, 14), 'A COMUNIDADE', sc('tsl', W, H, { F: F, opt: { compact: true } }), 'IMPACTO') +
      '</div></div>');
    add('Assinaturas — DEPT. e MINDS', '', '<div class="pd" style="grid-template-rows:auto minmax(0,1fr)"><p class="lbl">02 // Imagens de assinatura — ' + CH + ' DEPT. e ' + CH + ' MINDS</p><div class="g" style="grid-template-columns:1fr 1fr">' +
      '<div class="b k" style="justify-content:space-between"><div class="fx" style="justify-content:space-between">' + M.L('d', 26) + '<span class="mt cg">VOLUME EM PIXEL · PILHA EXPLODIDA</span></div>' + sc('dept', 820, 660, { fs: 13, textW: 200, opt: { layers: [{ t: 'PESSOAS', s: 'SQUAD', k: 'people' }, { t: 'PRODUTO', s: 'INTERFACES E APIS', k: 'boxes' }, { t: 'DADOS', s: 'MODELOS E PIPELINES', k: 'rows' }, { t: 'INFRAESTRUTURA', s: 'NUVEM E SEGURANÇA', k: 'grid' }] } }) + '<p class="sm cg">Pessoas → produto → dados → infraestrutura. O squad em volta da pilha que se lê de cima para baixo.</p></div>' +
      '<div class="b k" style="justify-content:space-between"><div class="fx" style="justify-content:space-between">' + M.L('m', 26) + '<span class="mt cg">VOLUME EM PIXEL · REDE COM NÚCLEO</span></div>' + sc('minds', 820, 660) + '<p class="sm cg">Oito cubos ligados por barras e um núcleo maior: os agentes, modelos e dados que os times usam.</p></div>' +
      '</div></div>');
  });

  /* ---------- cap 06 — VOLUME EM PIXEL ---------- */
  function cube(o) { return X.render(Object.assign({ items: [X.box(0, 0, 0, 1.5, 1.5, 3), X.box(1.6, .2, 0, 1, 1, 1.5)], pad: 2 }, o || {})); }
  function crop(r, x0, y0, w, h) { var px = new Uint8Array(w * h); for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) px[y * w + x] = r.px[(y + y0) * r.w + x + x0]; return { px: px, w: w, h: h }; }
  MX.voxPrinc = night(function () {
    var c = cube(), z = crop(c, Math.max(0, Math.round(c.w / 2) - 34), 0, 40, 30);
    add('Ilustração — VOLUME EM PIXEL', 'dk', '<div class="pd" style="grid-template-rows:auto minmax(0,1fr)">' + hd('06 // Ilustração', 'VOLUME EM PIXEL. Pixel art isométrica, em cinzas.') +
      '<div class="g" style="grid-template-columns:1.25fr 1fr 1fr">' +
      '<div class="b k" style="justify-content:space-between"><p class="lbl">Exemplo-mestre · o © como escultura</p>' + sc('matriz', 640, 560) + '<p class="sm cg">Projeção 2:1, superfícies escuras e contorno claro de 1 px na silhueta e nas arestas principais (modo noturno). A técnica da pixel art isométrica de jogo, na rampa de 10 cinzas.</p></div>' +
      '<div class="b k" style="justify-content:space-between"><p class="lbl">Forma</p>' + sc('empresas', 440, 460) + '<p class="sm cg">Volumes simples na grade de piso: placas, blocos, torres, escadas, racks, pessoas. Alturas em múltiplos de 8 px, tudo apoiado no losango de 32×16 px.</p></div>' +
      '<div class="b k" style="justify-content:space-between"><p class="lbl">Acabamento · recorte em 10×</p>' + pxs(z, 440, 340, { F: 10 }) + '<p class="sm cg">Degraus de 2×1 px sempre iguais, verticais retas, contorno #F5F5F3, brilho #FFF onde o topo encontra as laterais. Sem antialias.</p></div>' +
      '</div></div>');
  });
  MX.voxReceita = night(function () {
    var items = function () { return [X.box(0, 0, 0, 4, 3, .5, { motif: X.MOTIF.tile(1) }), X.box(.5, .5, .5, 1.5, 1.5, 6, { motif: X.MOTIF.win() }), X.box(2.4, .6, .5, 1, 1.4, 4, { motif: X.MOTIF.rack() }), X.cyl(3, 2.3, .5, .45, 2)]; };
    var F = 2, st = function (n, t, r, d) { return '<div class="b k" style="justify-content:space-between"><p class="lbl on">' + n + ' · ' + t + '</p><div style="flex:1;display:grid;place-items:center">' + pxs(r, 400, 560, { F: F }) + '</div><p class="sm cg">' + d + '</p></div>'; };
    add('VOLUME EM PIXEL — receita', '', '<div class="pd">' + hd('06 // Receita em 4 etapas', 'Modelo, luz, contorno, motivos.') +
      '<div class="g" style="grid-template-columns:repeat(4,minmax(0,1fr))">' +
      st('01', 'Modelo 2:1', X.render({ items: items(), pad: 3, flat: true, noOutline: true, noHi: true }), 'Volumes simples, câmera ortográfica 2:1 (26,565° de elevação, 45° de rotação), renderizados em 1×. No máximo 6 a 8 volumes.') +
      st('02', 'Luz em 3 tons', X.render({ items: items(), pad: 3, noOutline: true, noHi: true, noMotif: true }), 'Superfícies escuras: topo #3A3A3A, face esquerda #262626, face direita #1C1C1C. Piso e terreno #111111, fundo #000.') +
      st('03', 'Contorno + brilho', X.render({ items: items(), pad: 3, noMotif: true }), 'Contorno claro de 1 px #F5F5F3 na silhueta e nas arestas principais: é ele que desenha a cena. Brilho #FFF onde o topo encontra as laterais.') +
      st('04', 'Motivos', X.render({ items: items(), pad: 3 }), 'Detalhe por repetição regular em #5C5C5C/#8C8C8C: janelas (no máximo 25% acesas, por andar), ranhuras, juntas, telas. Depois, retoque pixel a pixel.') +
      '</div></div>');
  });
  MX.voxPrim = night(function () {
    var names = Object.keys(S.PRIM);
    add('VOLUME EM PIXEL — primitivos', '', '<div class="pd" style="grid-template-rows:auto minmax(0,1fr)"><div class="hdr">' + hd('06 // Biblioteca de primitivos', 'Oito peças. Escala inteira, sempre.') + '<p class="sm dim" style="max-width:480px;text-align:right">Cada peça desenhada em 1× e mostrada no maior fator inteiro que cabe no quadro (aqui, 3× ou 4×).</p></div>' +
      '<div class="g" style="grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:1fr 1fr">' + names.map(function (n) { var r = X.render({ items: S.PRIM[n](), pad: 3 }), F = Math.min(4, fitF(r, 380, 300)); return '<div class="b k np" style="display:grid;grid-template-rows:auto minmax(0,1fr) auto"><p class="lbl on" style="padding:16px 18px 0">' + n + '</p><div style="display:grid;place-items:center">' + pxs(r, 400, 320, { F: F }) + '</div><span class="mt cg" style="padding:0 18px 14px">' + r.w + ' × ' + r.h + ' PX · ' + F + '×</span></div>'; }).join('') + '</div></div>');
  });
  MX.voxParam = night(function () {
    var c = cube({ pad: 2 }), sw = X.PAL.map(function (h, i) { return '<div class="col" style="gap:8px"><span style="display:block;width:58px;height:58px;background:' + h + ';box-shadow:inset 0 0 0 1px #262626"></span><span class="mt" style="font-size:11px">' + h + '</span></div>'; }).join('');
    add('VOLUME EM PIXEL — parâmetros', '', '<div class="pd">' + hd('06 // Parâmetros', 'Os números da linguagem.') +
      '<div class="g" style="grid-template-columns:1fr 1fr 1fr;grid-template-rows:1fr 1fr">' +
      '<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:12px">Projeção e grade</p>' + ul(['Isométrica 2:1: 2 px na horizontal para 1 px na vertical, sempre. Verticais retas.', 'Losango de piso 32×16 px em 1× (64×32 px nas cenas grandes).', 'Alturas em múltiplos de 8 px. Tudo apoiado na grade.', 'No máximo 6 a 8 volumes por cena.']) + '</div>' +
      '<div class="b k" style="justify-content:space-between"><p class="lbl">Rampa neutra · 10 cinzas, sem matiz</p>' + ramp(40) + '<p class="sm cg">Modo noturno: fundo #000, superfícies escuras, contorno claro #F5F5F3. Nenhuma outra cor.</p></div>' +
      '<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:12px">Escala</p>' + ul(['Desenhe em 1×; amplie só por fator inteiro (2×, 3×, 4×…), vizinho mais próximo.', 'Em cada tela, o maior fator inteiro que cabe, contando o DPR. Sobra vira margem.', 'Posições sempre em pixel inteiro. Nunca escala fracionária.']) + '</div>' +
      '<div class="b k" style="justify-content:space-between"><p class="lbl">Fatores 1× · 2× · 3×</p><div class="fx" style="align-items:flex-end;gap:24px">' + [1, 2, 3].map(function (F) { return pxs(c, 999, 999, { F: F }); }).join('') + '</div><p class="sm cg">O mesmo desenho, sem um pixel novo: só cresce o tamanho do pixel.</p></div>' +
      '<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:12px">Detalhe</p>' + ul(['Motivos pequenos e regulares: janelas 2×3 px, ladrilhos, ranhuras, linhas de texto de 1 px.', 'Xadrez 50% só em área pequena (vidro, tela, sombra), até 10% da cena.', 'Curvas em degraus; no máximo 1 tom intermediário da paleta.', 'Pessoas: ~16 px, contorno claro, em pequenos grupos; time CHOSING de camiseta #000 com © de 2 px. Nunca clientes nem pessoas reais.']) + '</div>' +
      '<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:12px">Código</p>' + ul(['assets/px-iso.js · projeção 2:1, faces → tons, contorno, brilho de aresta, motivos, saída 1×.', 'assets/px-scenes.js · cenas da marca e primitivos.', 'assets/px-city*.js · cenas detalhadas da home (empresas, governo, obra); tools/px-build.js gera os PNG 1× e as camadas de animação.', 'Tokens --px-* em brand.css. No PDF, SVG de retângulos em escala inteira.']) + '</div>' +
      '</div></div>');
  });
  /* modo noturno (referência 06) — cor e checklist de detalhe, com as 3 cenas da home */
  MX.voxNoite = function () {
    var box = function (n, cap) { return '<div class="b k np" style="display:grid;grid-template-rows:minmax(0,1fr) auto"><div style="display:grid;place-items:center;overflow:hidden">' + scn(n, 320, 240, 2) + '</div><p class="sm cg" style="padding:16px 20px 20px">' + cap + '</p></div>'; };
    add('VOLUME EM PIXEL — modo noturno', 'dk', '<div class="pd" style="grid-template-rows:auto minmax(0,1fr)">' + hd('06 // Cor · modo noturno', 'Contorno claro sobre superfícies escuras.') +
      '<div class="g" style="grid-template-columns:minmax(0,1fr) 640px 640px">' +
      '<div class="b k" style="gap:20px"><p class="lbl">Rampa de ilustração · 10 cinzas</p>' + ramp(36) + ul(['Fundo #000. Topo #3A3A3A, face esquerda #262626, face direita #1C1C1C, piso e terreno #111.', 'Contorno claro de 1 px #F5F5F3 na silhueta e nas arestas principais. É ele que desenha a cena.', 'Detalhe interno em #5C5C5C ou #8C8C8C. Luz em #D4D4D2 ou #FFF: no máximo 25% das janelas acesas, por andar.', 'Skyline: #111 com contorno #262626 e janelas #1C1C1C. Copas #D4D4D2 com sombra #8C8C8C; nuvens só em contorno.']) + '</div>' +
      box('empresas', 'Para empresas · galpão → prédio médio → torre de 14 andares; átrio de vidro com racks e LEDs #FFF de 1 px.') +
      box('governo', 'Para instituições governamentais · colunata, frontão escalonado, torre-arquivo com cúpula, trilha de 8 placas.') +
      '</div></div>');
  };
  MX.voxCheck = function () {
    var cl = function (t, a) { return '<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:12px">' + t + '</p>' + ul(a) + '</div>'; };
    add('VOLUME EM PIXEL — checklist de detalhe', '', '<div class="pd" style="grid-template-rows:auto minmax(0,1fr)">' + hd('06 // Checklist de detalhe', 'Densidade de cena, não blocos soltos.') +
      '<div class="g" style="grid-template-columns:minmax(0,1fr) minmax(0,1fr) 600px">' +
      cl('Cada prédio principal', ['Base (embasamento).', 'Entrada com marquise, degraus e capacho.', 'Pelo menos 2 recuos de volume.', 'Frisos horizontais claros entre blocos.', 'Grade de janelas que muda por tipo de andar.', 'Uma faixa vertical de vidro.', 'No mínimo 4 elementos de cobertura: antena, caixa d\'água, ar-condicionado, painel solar, guarda-corpo, heliponto, terraço.']) +
      cl('Cada cena', ['Calçada e rua com faixa tracejada.', 'Pelo menos 6 árvores de 2 tipos, postes, cerca ou cerca viva.', 'Pelo menos 2 carros comuns, sem viaturas.', 'Skyline ao fundo sobre uma parede de cenário.', 'Primeiro plano sobrepõe o segundo; nada solto no vazio.', 'Pessoas de ~16 px em pequenos grupos; time CHOSING de camiseta #000 com © de 2 px.', 'Movimento só em camadas sobre o PNG 1×, em pixel inteiro e em passos.']) +
      '<div class="b k np" style="display:grid;place-items:center;overflow:hidden">' + scn('obra', 300, 380, 2) + '</div>' +
      '</div></div>');
  };

  /* raster de polígonos em 1× (para os exemplos errados) */
  function raster(w, h, polys) {
    var px = new Uint8Array(w * h).fill(255), inP = function (x, y, P) { var c = false; for (var i = 0, j = P.length - 1; i < P.length; j = i++) if (((P[i][1] > y) !== (P[j][1] > y)) && (x < (P[j][0] - P[i][0]) * (y - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0])) c = !c; return c; };
    polys.forEach(function (pg) { for (var y = 0; y < h; y++) for (var x = 0; x < w; x++) if (inP(x + .5, y + .5, pg[0])) px[y * w + x] = pg[1]; });
    return { px: px, w: w, h: h };
  }
  MX.voxErros = night(function () {
    var ok = cube(), okS = pxs(ok, 170, 150), F = fitF(ok, 170, 150);
    var cvURL = function (r, smooth) { try { var c = ncv(r); return c.toDataURL(); } catch (e) { return ''; } };
    var a = 30 * Math.PI / 180, cx = 24, s = 18, p = function (x, y, z) { return [cx + (x - y) * Math.cos(a) * s, 22 + (x + y) * Math.sin(a) * s - z * s]; };
    var bad30 = raster(48, 56, [[[p(0, 0, 1), p(1, 0, 1), p(1, 1, 1), p(0, 1, 1)], 5], [[p(0, 1, 1), p(1, 1, 1), p(1, 1, 0), p(0, 1, 0)], 3], [[p(1, 0, 1), p(1, 1, 1), p(1, 1, 0), p(1, 0, 0)], 2]]);
    var noisy = { px: new Uint8Array(ok.px), w: ok.w, h: ok.h }; for (var i = 0; i < noisy.px.length; i++) if (noisy.px[i] !== 255 && noisy.px[i] > 1 && ((i * 2654435761) >>> 0) % 100 < 22) noisy.px[i] = 0;
    var inv = X.render({ items: [X.box(0, 0, 0, 1.5, 1.5, 3, { tone: [2, 5, 3] }), X.box(1.6, .2, 0, 1, 1, 1.5, { tone: [2, 5, 3] })], pad: 2 });
    var cv = function (inner) { return '<svg width="120" height="120" viewBox="0 0 140 140" style="display:block;margin:auto">' + inner + '</svg>'; }, iso = 'M70 18 L118 46 L118 102 L70 130 L22 102 L22 46 Z';
    var img = function (r, k, mode) { return '<img alt="" src="' + cvURL(r) + '" style="display:block;margin:auto;width:' + (r.w * k) + 'px;height:' + (r.h * k) + 'px;image-rendering:' + mode + '">'; };
    var wrong = [
      ['Diagonal fora de 2:1', pxs(bad30, 170, 150, { F: Math.min(F, fitF(bad30, 170, 150)) })],
      ['Escala fracionária', img(ok, F - .5, 'pixelated')],
      ['Pixel borrado', img(ok, F, 'auto').replace('image-rendering:auto', 'image-rendering:auto;filter:blur(.8px)')],
      ['Sem contorno', pxs(X.render({ items: [X.box(0, 0, 0, 1.5, 1.5, 3), X.box(1.6, .2, 0, 1, 1, 1.5)], pad: 2, noOutline: true, noHi: true }), 170, 150, { F: F })],
      ['Luz invertida', pxs(inv, 170, 150, { F: F })],
      ['Ruído ou falhas aleatórias', pxs(noisy, 170, 150, { F: F })],
      ['Cor fora da paleta', pxs(ok, 170, 150, { F: F }).replace('fill="#F5F5F3"', 'fill="#6FA8FF"').replace('fill="#8C8C8C"', 'fill="#3E6FD8"')],
      ['Traço vetorial fino', cv('<path d="' + iso + 'M22 46 L70 74 L118 46 M70 74 V130" fill="none" stroke="' + P + '" stroke-width="1"/>')],
      ['Degradê', cv('<defs><linearGradient id="pxg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + P + '"/><stop offset="1" stop-color="#111"/></linearGradient></defs><path d="' + iso + '" fill="url(#pxg)"/>')],
      ['Perspectiva cônica', cv('<path d="M30 40 L110 40 L96 64 L44 64Z" fill="' + P + '"/><path d="M30 40 L44 64 L44 128 L30 112Z" fill="#8C8C8C"/><path d="M110 40 L96 64 L96 128 L110 112Z" fill="#262626"/>')],
      ['Volumes demais', pxs(X.render({ items: Array.from({ length: 24 }, function (_, i) { return X.box((i % 6) * .9, Math.floor(i / 6) * .9, 0, .6, .6, 1 + (i * 7 % 5)); }), pad: 1 }), 170, 150)],
      ['Rótulo em outra fonte', '<div style="margin:auto;position:relative">' + okS + '<span style="position:absolute;left:100%;top:26px;margin-left:4px;font:italic 400 15px Georgia,serif;color:' + P + ';white-space:nowrap">núcleo</span></div>']
    ];
    add('VOLUME EM PIXEL — certo e errado', '', '<div class="pd">' + hd('06 // Certo e errado', 'Doze erros que tiram a ilustração da linguagem.') +
      '<div class="g" style="grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:repeat(3,minmax(0,1fr));gap:16px">' +
      wrong.map(function (w) { return '<div class="b k np" style="display:grid;grid-template-rows:auto minmax(0,1fr) auto"><p class="lbl" style="padding:14px 18px 0">' + w[0] + '</p><div style="display:grid;grid-template-columns:1fr 1fr;align-items:center"><div style="position:relative;display:grid;place-items:center;height:100%;border-right:1px solid #262626;overflow:hidden">' + w[1] + '</div><div style="display:grid;place-items:center">' + okS + '</div></div><div style="display:grid;grid-template-columns:1fr 1fr;border-top:1px solid #262626"><span class="mt cg strike" style="padding:9px 18px">Assim, não</span><span class="mt" style="padding:9px 18px">Assim, sim</span></div></div>'; }).join('') +
      '</div></div>');
  });

  /* ---------- cap 09 — movimento (pixel inteiro, steps) ---------- */
  MX.voxMov = function () {
    var box = function (kind, t, spec, d) { return '<div class="b k" style="justify-content:space-between"><p class="lbl on">' + t + '</p><div style="flex:1;display:grid;place-items:center"><canvas class="pxa" data-pxa="' + kind + '" width="1" height="1" style="image-rendering:pixelated"></canvas></div><p class="mt">' + spec + '</p><p class="sm cg">' + d + '</p></div>'; };
    add('Movimento — VOLUME EM PIXEL', '', '<div class="pd">' + hd('09 // Movimento em VOLUME EM PIXEL', 'Pixel inteiro, sempre em steps.') +
      '<div class="g" style="grid-template-columns:repeat(3,minmax(0,1fr))">' +
      box('explode', '01 · Camadas explodindo e recolhendo', '12 FPS · STEPS() · 1 PX NATIVO POR QUADRO, SÓ EM Y', 'Cada quadro é redesenhado em 1×; as camadas sobem e descem de 1 em 1 pixel.') +
      box('rot', '02 · Rotação lenta', '12 FPS · 24 VISTAS POR VOLTA · COMO O C DO LOADER', 'Os voxels são reposicionados na grade a cada vista: a escultura gira sem sair do 2:1.') +
      box('res', '03 · Chegando em resolução', '0,6 S · BLOCOS DE 8 PX ATÉ 1 PX', 'A cena entra em blocos grandes e se resolve até o pixel nativo, sempre em escala inteira.') +
      '</div><div class="b o" style="flex-direction:row;align-items:center;gap:32px;padding:26px 36px;margin-top:24px"><p class="lbl on" style="flex:none">Reduzir movimento</p><p class="sm">Com prefers-reduced-motion, cada peça mostra só o quadro final, parado. No PDF, idem.</p></div></div>');
  };
  var RM = matchMedia('(prefers-reduced-motion: reduce)'), printing = false, anims = [];
  addEventListener('beforeprint', function () { printing = true; anims.forEach(function (a) { a.show(a.last); }); });
  addEventListener('afterprint', function () { printing = false; });
  function blocky(r, b) { var px = new Uint8Array(r.px.length); for (var y = 0; y < r.h; y++) for (var x = 0; x < r.w; x++) { var sx = Math.min(r.w - 1, Math.floor(x / b) * b + (b >> 1)), sy = Math.min(r.h - 1, Math.floor(y / b) * b + (b >> 1)); px[y * r.w + x] = r.px[sy * r.w + sx]; } return { px: px, w: r.w, h: r.h }; }
  function setupAnim(cv) {
    var kind = cv.dataset.pxa, frames = [], A = { cv: cv, i: 0, vis: false, last: 0, built: false }, F = 2, W = 0, H = 0;
    A.build = function () {
      if (A.built) return; A.built = true;
      if (kind === 'explode') { var seq = []; for (var g = 8; g <= 24; g++) seq.push(g); for (g = 23; g > 8; g--) seq.push(g); frames = seq.map(function (g) { return S.S.dept({ gap: g / 8, squad: false, labels: false }); }); A.last = 0; }
      if (kind === 'rot') { for (var k = 0; k < 24; k++) frames.push(S.S.matriz({ rot: k / 24 * 2 * Math.PI, pad: 6 })); A.last = 0; }
      if (kind === 'res') { var r = S.S.academy({}); [8, 6, 4, 3, 2].forEach(function (b) { frames.push(blocky(r, b)); }); for (var h = 0; h < 12; h++) frames.push(r); A.last = frames.length - 1; }
      frames.forEach(function (r) { W = Math.max(W, r.w); H = Math.max(H, r.h); });
      F = Math.max(1, Math.min(3, Math.floor(Math.min(440 / W, 380 / H))));
      cv.width = W * F * 2; cv.height = H * F * 2; cv.style.width = W * F + 'px'; cv.style.height = H * F + 'px';
      frames = frames.map(function (r) { return X.canvas1x(r); });
    };
    A.show = function (i) { A.build(); var c = frames[i], x = cv.getContext('2d'); x.imageSmoothingEnabled = false; x.clearRect(0, 0, cv.width, cv.height); var s = F * 2; x.drawImage(c, Math.round((cv.width - c.width * s) / 2 / s) * s, kind === 'explode' ? cv.height - c.height * s : Math.round((cv.height - c.height * s) / 2 / s) * s, c.width * s, c.height * s); A.i = i; A.n = frames.length; };
    anims.push(A); return A;
  }
  setInterval(function () { if (printing) return; anims.forEach(function (a) { if (!a.vis) return; if (RM.matches) { if (a.i !== a.last || !a.built) a.show(a.last); return; } a.show((a.i + 1) % a.n); }); }, 1000 / 12);
  M.hooks.push(function (root) {
    var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (es) { es.forEach(function (e) { var a = anims.find(function (q) { return q.cv === e.target; }); if (a) { a.vis = e.isIntersecting; if (a.vis && !a.built) a.show(a.last); } }); }, { rootMargin: '200px 0px' }) : null;
    [].slice.call(root.querySelectorAll('canvas[data-pxa]')).forEach(function (cv) { var a = setupAnim(cv); if (io) io.observe(cv); else { a.vis = true; a.show(a.last); } });
    return [];
  });
  var _f = M.flush; M.flush = function () { _f && _f(); anims.forEach(function (a) { a.show(a.last); }); };
})();
