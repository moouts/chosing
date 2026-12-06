/* CHOSING© — VOLUME EM PIXEL · build das 3 cenas da home (rodar no ambiente de script do projeto).
   Gera assets/illus/{empresas,governo,obra}.png (1×, fundo do card) e assets/illus/illus-data.js (camadas de animação). */
const files = ['assets/px-city.js', 'assets/px-city-kit.js', 'assets/px-city-a.js', 'assets/px-city-b.js', 'assets/px-city-c.js'];
let code = ''; for (const f of files) code += (await readFile(f)) + '\n';
const W = {}; new Function('self', code)(W);
const P = W.PXC, S = W.PXCS, mk = (w, h) => createCanvas(w, h);
const big = async (s, bg, F, path) => { const c = P.toCanvas(s, bg, mk), b = createCanvas(c.width * F, c.height * F), x = b.getContext('2d'); x.imageSmoothingEnabled = false; x.drawImage(c, 0, 0, b.width, b.height); await saveFile(path, b); };
const winsOf = (s, pref) => { const g = {}; s.marks.forEach(m => { if (pref && !pref(m.k)) return; (g[m.k] = g[m.k] || { p: [], on: m.on, off: m.off, lit: m.lit ? 1 : 0 }).p.push(m.i); }); return Object.values(g).filter(w => w.p.length >= 3); };
const spritePx = (s) => { const o = []; for (let i = 0; i < s.out.length; i++) if (s.out[i] !== 255) o.push(i % s.W, Math.floor(i / s.W), s.out[i]); return o; };
const D = {}, rep = [];
{ const s = S.empresas(); await saveFile('assets/illus/empresas.png', P.toCanvas(s, 0, mk)); if (PREVIEW) await big(s, 0, 3, 'scratch/A.png');
  const leds = s.marks.filter(m => m.k.startsWith('led')).map(m => [m.i, m.lit ? 1 : 0]);
  const wins = winsOf(s, k => !k.startsWith('led'));
  const k0 = -54, steps = 150, cpx = spritePx(S.empresasCar(40));
  const sweep = new Set(); for (let k = k0; k < k0 + steps; k++) for (let q = 0; q < cpx.length; q += 3) { const X = cpx[q] - 2 * k, Y = cpx[q + 1] + k; if (X >= 0 && Y >= 0 && X < s.W && Y < s.H) sweep.add(Y * s.W + X); }
  const occ = [...sweep].filter(i => { const o = s.O[s.ID[i]]; return o && o.tag === 'fg'; }).flatMap(i => [i, s.out[i]]);
  D.empresas = { w: s.W, h: s.H, bg: 0, cover: 1, fy: .55, safe: [240, 176], leds: leds.flat(), wins };
  rep.push('A leds ' + leds.length + ' wins ' + wins.length + ' lit ' + wins.filter(w => w.lit).length + ''); }
{ const s = S.governo({ lit: 8 }), s0 = S.governo({ lit: 0 }), inv = c => c === 255 ? 255 : c === 4 ? 9 : 9 - c; [s, s0].forEach(q => { for (let i = 0; i < q.out.length; i++) q.out[i] = inv(q.out[i]); }); s.marks.forEach(m => { m.on = inv(m.on); m.off = inv(m.off); });
  /* governo: card branco — mesma cena, rampa invertida (i → 9 − i; topo #3A3A3A → #FFF): contorno escuro sobre superfícies claras */
  await saveFile('assets/illus/governo.png', P.toCanvas(s, 9, mk)); if (PREVIEW) await big(s, 9, 3, 'scratch/B.png');
  const plates = []; for (let i = 0; i < 8; i++) { const id = s.G['plate' + i], id0 = s0.G['plate' + i], on = [], off = []; for (let p = 0; p < s.out.length; p++) if ((s.ID[p] === id || s0.ID[p] === id0) && s.out[p] !== s0.out[p]) { on.push(p, s.out[p]); off.push(p, s0.out[p]); } plates.push({ on, off }); }
  const wins = winsOf(s);
  D.governo = { w: s.W, h: s.H, bg: 9, cover: 1, fy: .6, safe: [240, 176], plates, wins };
  rep.push('B wins ' + wins.length + ' lit ' + wins.filter(w => w.lit).length + ' plates ' + plates.map(p => p.on.length / 2).join(',')); }
{ const s = S.obra(), s0 = S.obra({ block: false }); await saveFile('assets/illus/obra.png', P.toCanvas(s, 0, mk)); if (PREVIEW) await big(s, 0, 2, 'scratch/C.png');
  const empty = []; for (let i = 0; i < s.out.length; i++) if (s.out[i] !== s0.out[i]) empty.push(i, s0.out[i] === 255 ? 0 : s0.out[i]);
  const blk = spritePx(S.obraBlock()), geo = S.obraGeo(), wins = winsOf(s, k => k !== 'c.6.0');
  D.obra = { w: s.W, h: s.H, bg: 0, safe: [240, 300], empty, block: blk, trolley: geo.trolley.map(Math.floor), slotTop: geo.slotTop.map(Math.floor), wins };
  rep.push('C wins ' + wins.length + ' lit ' + wins.filter(w => w.lit).length + ' empty ' + empty.length / 2 + ' blk ' + blk.length / 3); }
/* auditoria: só cinzas da rampa */
const js = '/* CHOSING© — VOLUME EM PIXEL · camadas de animação das 3 cenas da home. Gerado por tools/px-build.js a partir de assets/px-city*.js — não editar à mão.\n   Pixels: índice linear (y·w + x); cor: índice da rampa de 10 cinzas (pal). */\nwindow.PXC_DATA=' + JSON.stringify({ pal: P.PAL, ...D }) + ';\n';
await saveFile('assets/illus/illus-data.js', js); rep.push('data KB ' + (js.length / 1024).toFixed(1));
log(rep.join('\n'));
