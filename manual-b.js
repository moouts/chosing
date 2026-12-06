/* CHOSING© — Manual de Marca: cap. 04–09 */
(function(){
const {CH,cc,V,L,LW,LK,dz,pc,hd,add,chap,ic}=M;
/* cap 04 cor */
chap('04','Cor',['Paleta','Proporção de uso','Contraste','Regra: nenhuma cor de destaque']);
const pal=[['Preto','#000000','0 · 0 · 0','0 · 0 · 0 · 100',1],['Grafite','#111111','17 · 17 · 17','0 · 0 · 0 · 93',1],['Linha','#262626','38 · 38 · 38','0 · 0 · 0 · 85',1],['Cinza','#8C8C8C','140 · 140 · 140','0 · 0 · 0 · 45',1],['Cinza claro','#D4D4D2','212 · 212 · 210','0 · 0 · 1 · 17',0],['Papel','#F5F5F3','245 · 245 · 243','0 · 0 · 1 · 4',0],['Branco','#FFFFFF','255 · 255 · 255','0 · 0 · 0 · 0',0]];
add('Paleta','',`<div class="pd"><div class="hdr">${hd('04 // Cor','A cor da CHOSING é o contraste.')}<div class="col" style="align-items:flex-end;gap:10px"><p class="sm dim">CMYK: conversão de referência. Pantone:</p>${V('a validar com a gráfica')}</div></div>
<div class="g" style="grid-template-columns:2fr 1fr 1fr 1fr 1fr 2fr 1fr">${pal.map(([n,h,rgb,cmyk,d])=>`<div class="b" style="background:${h};color:${d?'#F5F5F3':'#000'};justify-content:flex-end;${h==='#F5F5F3'||h==='#FFFFFF'?'box-shadow:inset 0 0 0 1px #D4D4D2;':''}padding:28px"><p class="t5" style="font-size:32px;margin-bottom:12px">${n}</p><dl style="margin:0;display:grid;gap:6px;font:400 16px/1.3 var(--f)">${[['HEX',h],['RGB',rgb],['CMYK',cmyk]].map(([a,b])=>`<div><dt style="font-weight:500;letter-spacing:.06em;opacity:1;color:${d?'#8C8C8C':'#6E6E6E'}">${a}</dt><dd style="margin:0">${b}</dd></div>`).join('')}</dl></div>`).join('')}</div></div>`);
const pairs=[['#F5F5F3','#000000','Papel sobre preto'],['#FFFFFF','#000000','Branco sobre preto'],['#000000','#F5F5F3','Preto sobre papel'],['#000000','#FFFFFF','Preto sobre branco'],['#F5F5F3','#111111','Papel sobre grafite'],['#8C8C8C','#000000','Cinza sobre preto'],['#8C8C8C','#F5F5F3','Cinza sobre papel'],['#D4D4D2','#000000','Cinza claro sobre preto'],['#262626','#000000','Linha sobre preto'],['#D4D4D2','#F5F5F3','Cinza claro sobre papel']];
add('Proporção e contraste','',`<div class="pd">${hd('04 // Proporção e contraste','Preto e papel. O resto é cinza.')}
<div class="g" style="grid-template-columns:1fr 1fr">
<div class="g" style="grid-template-rows:1fr auto">
<div class="b"><p class="lbl">Proporção de uso</p><div class="end" style="display:flex;height:260px;border-radius:8px;overflow:hidden;box-shadow:inset 0 0 0 1px #D4D4D2"><span style="flex:45;background:#000"></span><span style="flex:45;background:#F5F5F3"></span>${['#111111','#262626','#8C8C8C','#D4D4D2'].map(c=>`<span style="flex:2.5;background:${c}"></span>`).join('')}</div><div class="fx" style="justify-content:space-between"><p class="t5">Preto + papel <b style="font-weight:500">90%</b></p><p class="t5">Cinzas <b style="font-weight:500">10%</b></p></div></div>
<div class="b k"><p class="lbl">Regra</p><p class="t4">Nenhuma cor de destaque.</p><p class="tx cg">Cor só existe nas fotos e mídias dos cases dos clientes.</p></div>
</div>
<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:16px">Contraste · WCAG 2.2, razão calculada</p><ul class="rows">${pairs.map(([f,b,n])=>`<li data-cr="${f},${b}" style="display:grid;grid-template-columns:64px 1fr 120px 200px;align-items:center;gap:20px;padding:10px 0"><span style="width:64px;height:48px;border-radius:6px;background:${b};color:${f};display:grid;place-items:center;font:500 20px/1 var(--f);box-shadow:inset 0 0 0 1px #D4D4D2">Aa</span><span class="sm">${n}</span><span class="cr-r t5" style="font-size:26px"></span><span class="cr-v sm dim"></span></li>`).join('')}</ul></div>
</div></div>`);
/* cap 05 tipografia */
chap('05','Tipografia',['Helvetica Neue em 4 papéis','Espécime','Escala tipográfica','Microtipografia de sistema','Microtipografia técnica','Destaque invertido e lista em foco']);
const role=(w,l,s)=>`<div class="b" style="justify-content:space-between"><p class="lbl">${w}</p><div class="col" style="gap:12px">${s}<p class="sm dim">${l}</p></div></div>`;
add('Tipografia — papéis','',`<div class="pd" style="grid-template-rows:1fr;grid-template-columns:1.05fr 1fr">
<div class="b k" style="justify-content:space-between"><p class="lbl">05 // Helvetica Neue</p><p style="font:400 230px/.88 var(--f);letter-spacing:-.04em">AaBbCc<br>0123</p><p class="tx cg" style="letter-spacing:.02em">ABCDEFGHIJKLMNOPQRSTUVWXYZ<br>abcdefghijklmnopqrstuvwxyz<br>0123456789 © ↗ ↳ // _</p></div>
<div class="g" style="grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr auto">
${role('Bold 700','Logo e declarações em caixa alta.','<p class="dec" style="font-size:52px;line-height:.95">Não usamos IA.</p>')}
${role('Roman 400','Títulos de frase.','<p class="t4" style="font-size:52px">Vamos construir juntos.</p>')}
${role('Italic','Complementos dos lockups e ênfases.','<p style="font:italic 500 52px/1 var(--f);letter-spacing:-.01em">DEPT. MINDS</p>')}
${role('Medium 500','Rótulos.','<p class="mono" style="font-size:24px">RÓTULO_DE_SISTEMA</p>')}
<div class="b o" style="grid-column:1/-1;padding:28px 36px"><p class="sm">Fonte comercial (Linotype/Monotype): uso exige licença. Fallback: Helvetica → Arial.</p></div>
</div></div>`);
const sc=[[160,'.92','−0,04 em','Display','Abertura'],[120,'.95','−0,04 em','Capítulo','Título 1'],[96,'.98','−0,04 em','Seção','Título 2'],[72,'1','−0,04 em','Título de slide','Título 3'],[48,'1,08','−0,03 em','Frase de destaque','Frase'],[32,'1,2','−0,02 em','Texto grande para abrir blocos.','Texto grande'],[24,'1,45','0','Texto corrido em 24 sobre 1,45.','Texto'],[18,'1,2','+0,06 em','RÓTULO // 18 PX','Rótulo']];
add('Tipografia — escala e microtipografia','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr)"><p class="lbl">05 // Escala tipográfica e microtipografia</p>
<div class="g" style="grid-template-columns:1.45fr 1fr">
<div class="b" style="gap:0;justify-content:center"><ul class="rows">${sc.map(([s,l,t,x,n])=>`<li style="display:grid;grid-template-columns:minmax(0,1fr) 300px;align-items:center;gap:24px;padding:8px 0"><span style="font:${s===18?500:400} ${s}px/${l.replace(',','.')} var(--f);letter-spacing:${s===18?'.06em':t.replace('−','-').replace(',','.').replace(' em','em')};white-space:nowrap;overflow-x:clip;overflow-y:visible">${x}</span><span class="sm"><b style="font-weight:500">${n}</b><br><span class="dim">${s} px · ${l} · ${t}</span></span></li>`).join('')}</ul></div>
<div class="b k" style="gap:0"><p class="lbl" style="margin-bottom:20px">Microtipografia de sistema</p><ul class="rows end">
<li style="padding:24px 0;display:grid;gap:14px"><span class="sm cg">CAIXA_ALTA_COM_UNDERLINE · assinaturas e etiquetas</span><span class="mono" style="font-size:26px;line-height:1.45">AI_FIRST_TEAM_PROGRAM<br>FORTIS_FIDES<br>EXCLUSIVE_SQUAD</span></li>
<li style="padding:24px 0;display:grid;gap:14px"><span class="sm cg">// · separador editorial</span><span class="t5" style="font-size:30px">01 // Essência<br>${CH} // Manual de Marca</span></li>
<li style="padding:24px 0;display:grid;gap:14px"><span class="sm cg">↗ ↳ · setas de texto (↗ sai, ↳ continua)</span><span class="t5" style="font-size:30px">Agendar reunião ↗<br>Ver projetos ↳</span></li>
</ul></div></div></div>`);
M.X.micro();M.X.destaque();
/* cap 06 elementos */
chap('06','Elementos',['Grade aparente','Ilustração: VOLUME EM PIXEL','Bordas dissolvendo','Dados como imagem','Colchetes de foco','Foto como fundo','Formatos de componente','O C em três estados']);
M.X.grade();['voxPrinc','voxNoite','voxCheck','voxReceita','voxPrim','voxParam','voxErros'].forEach(k=>M.X[k]());
const bay=M.B.map(r=>r.map(v=>`<span style="display:grid;place-items:center;font:500 15px/1 var(--f);${v<32?'background:#000;color:#F5F5F3':'background:#fff;color:#000'}">${v}</span>`).join('')).join('');
const PH='assets/about/dept.png';
['bordas','dados','focus','fundo','comp'].forEach(k=>M.X[k]());
add('O C em três estados','',`<div class="pd">${hd('06 // O C em três estados','Vetor, cromado, pixel.')}
<div class="g" style="grid-template-columns:repeat(3,1fr)">
<div class="b" style="justify-content:space-between"><p class="lbl">01 · Vetor ©</p><i class="lg lg-s" style="width:340px;height:340px;align-self:center"></i><p class="tx">Logo, documentos e interface. É a fonte de verdade.</p></div>
<div class="b k np"><img src="assets/chosing-c.png" alt="C 3D cromado" class="ph" style="position:absolute;inset:0"><div class="col" style="position:relative;height:100%;padding:36px;justify-content:space-between"><p class="lbl">02 · 3D cromado</p><p class="tx">Renders de campanha, vídeo e capas. Nunca em tamanho pequeno.</p></div></div>
<div class="b k" style="justify-content:space-between"><p class="lbl">03 · Pixelado</p>${pc(340,-1,'align-self:center')}<p class="tx">Loader, momentos de marca e ícones Pixel.</p></div>
</div></div>`);
const IW=1080,IH=Math.round(1080*540/924),pxK=IW/924;
/* cap 07 iconografia */
chap('07','Iconografia',['Set Linha (animado)','Set Pixel (pack licenciado)','Especificação PIXEL','Regras dos dois sets']);
const IC=['seta-diagonal','buscar','download','configuracoes','play','globo','camera','link'];
const icg=(set)=>`<div class="end g" style="grid-template-columns:repeat(4,1fr);row-gap:36px">${IC.map(n=>`<div class="col" style="gap:14px;align-items:flex-start">${ic(n,set,set==='pixel'?56:64)}<span class="sm" style="font-size:15px;color:inherit;opacity:1">${n}</span></div>`).join('')}</div>`;
add('Iconografia','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr) auto">${hd('07 // Iconografia','Dois sets. Cada um com a sua regra.')}
<div class="g" style="grid-template-columns:1fr 1fr">
<div class="b"><div class="fx" style="justify-content:space-between"><p class="lbl">A // Linha · interface do site, animado</p><span class="sm dim">grade 24</span></div>${icg('contorno')}</div>
<div class="b k"><div class="fx" style="justify-content:space-between"><p class="lbl">B // Pixel · momentos de marca</p><span class="sm cg">pack licenciado · 1 u = 4 px</span></div>${icg('pixel')}</div>
</div>
<div class="b o" style="flex-direction:row;align-items:center;justify-content:space-between;padding:26px 36px">${['Linha: cantos vivos, pontas retas.','Pixel: segue o pack, só em 28, 42 e 56 px.','Nunca misture os sets no mesmo componente.'].map(t=>`<span class="sm">${t}</span>`).join('')}<a href="CHOSING Iconografia.html" class="sm" style="font-weight:500">O sistema completo está em CHOSING Iconografia ↗</a></div>
</div>`);
M.X.pxSpec();
/* cap 08 foto e vídeo */
chap('08','Fotografia e vídeo',['Fotografia: tratamento uniforme','Vídeo institucional','Foto desfocada + grão']);
add('Fotografia e vídeo','',`<div class="pd">${hd('08 // Fotografia e vídeo','Pessoas reais. Trabalho real.')}
<div class="g" style="grid-template-columns:460px 460px 1fr">
<div class="b np"><img data-ph="assets/about/dept.png" alt="Time CHOSING© DEPT." class="ph"></div>
<div class="g" style="grid-template-rows:1fr 1fr"><div class="b np"><img data-ph="assets/case-cta-team.png" alt="Time com camisetas CHOSING©" class="ph"></div><div class="b np"><img data-ph="assets/svc-team.jpg" alt="Time em ambiente de trabalho" class="ph"></div></div>
<div class="g" style="grid-template-rows:auto 1fr">
<div class="b"><p class="lbl">Fotografia</p><ul class="rows">${['P&B, contraste alto, granulação fina.','Pessoas reais do time com as camisetas CHOSING©, em ambientes de trabalho reais.','Nunca banco de imagem.','Tratamento: preto em 10/255, branco em 232/255, mesmo grão em todas.'].map(t=>`<li class="sm" style="padding:10px 0">${t}</li>`).join('')}</ul></div>
<div class="b k" style="gap:20px"><div style="position:relative;aspect-ratio:16/9;background:#111;border-radius:6px;overflow:hidden"><video src="assets/chosing-quem-somos.mp4" poster="assets/chosing-quem-somos-poster.jpg" muted playsinline controls preload="none" class="ph"></video><img class="vposter ph" src="assets/chosing-quem-somos-poster.jpg" alt="Vídeo institucional CHOSING©" style="position:absolute;inset:0"></div><p class="lbl">Vídeo de marca</p><p class="sm" style="color:#F5F5F3">P&B, cortes secos, transições em pixel, títulos em Helvetica Neue.</p></div>
</div></div></div>`);
})();
