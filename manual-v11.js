/* CHOSING© — Manual v1.1/1.2: cap. 05 microtipografia técnica · cap. 06 grade aparente, módulos, ponto, pontilhado, bordas, dados, Helvetica em células, colchetes, combinações */
(function(){
const {CH,V,L,LW,LK,dz,pc,hd,add,X}=M;const P='#F5F5F3';
const ul=(a,st='')=>`<ul class="rows" style="${st}">${a.map(t=>`<li class="sm" style="padding:12px 0">${t}</li>`).join('')}</ul>`;
const tagL=(t,bg='#000',fg=P)=>`<p class="lbl" style="position:absolute;left:24px;top:24px;z-index:3;background:${bg};color:${fg};padding:6px 8px">${t}</p>`;
const capB=(t,bg='#000',fg=P)=>`<p class="sm" style="position:absolute;left:24px;right:24px;bottom:24px;z-index:3;color:${fg}"><span style="background:${bg};box-decoration-break:clone;-webkit-box-decoration-break:clone;padding:2px 6px">${t}</span></p>`;
/* cap 05 — microtipografia técnica */
const sp=(l,big,real,note)=>`<div class="b" style="justify-content:space-between"><p class="lbl">${l}</p><div class="col" style="gap:10px"><p class="mt" style="font-size:30px;line-height:1.15">${big}</p><p class="mt">${real}</p></div><p class="sm dim">${note}</p></div>`;
X.micro=()=>add('Microtipografia técnica','',`<div class="pd"><div class="hdr">${hd('05 // Microtipografia técnica','Rótulos de sistema: pequenos e exatos.')}<p class="mt" style="font-size:18px;text-align:right;color:#6E6E6E">Helvetica Neue Medium · 11–14 px<br>caixa alta · tracking .06em</p></div>
<div class="g" style="grid-template-columns:1fr 1fr 1.15fr;grid-template-rows:repeat(3,minmax(0,1fr))">
${sp('Rótulos entre colchetes','[ ENGENHARIA ]&nbsp;&nbsp;[ 03 ]','[ ENGENHARIA ] [ 03 ] [ SQUAD_01 ]','Um espaço dentro dos colchetes. Seções, índices e estados.')}
${sp('Coordenadas','22.9068° S, 43.1729° W','RIO DE JANEIRO · 22.9068° S, 43.1729° W','Quatro casas decimais, hemisfério depois do número.')}
${sp('Versão, ano e caminhos',M.VER,'/SISTEMAS · /IA · /ENGENHARIA','Barra antes do caminho, nunca no fim.')}
${sp('Assinatura','AI_FIRST_TEAM_PROGRAM','EXCLUSIVE_SQUAD · FORTIS_FIDES','CAIXA_ALTA_COM_UNDERLINE só em assinaturas.')}
<div class="b k" style="justify-content:space-between"><p class="lbl">Rodapé</p><div class="dgk" style="position:relative;height:84px;background:#000;box-shadow:inset 0 0 0 1px #262626"><span class="mt" style="position:absolute;left:18px;bottom:14px;text-transform:none;color:${P}">#chosingdept</span><span class="mt" style="position:absolute;right:18px;bottom:14px;color:${P}">©2026</span></div><p class="sm cg">#chosingdept à esquerda, ©2026 à direita. Em toda peça social.</p></div>
<div class="b k" style="justify-content:space-between"><p class="lbl">Colchetes de foco</p><div style="position:relative;height:96px">${M.dis(220,96,8,'b',{solid:.1,band:.8,seed:3})}${M.fb(30,10,110,70,'[ SQUAD_01 ]<br>EM PRODUÇÃO',{st:`color:${P}`})}</div><p class="sm cg">Rótulo de 11 px, caixa alta, fora da área.</p></div>
<div class="b k" style="grid-column:3;grid-row:1/4;justify-content:space-between"><p class="lbl">Exemplo composto</p>
<div class="col" style="gap:28px"><div class="fx" style="justify-content:space-between;align-items:flex-start">${L('d',22)}<span class="mt">${M.VER}</span></div>
<div class="fx" style="justify-content:space-between"><span class="mt">[ ENGENHARIA ]</span><span class="mt cg">/SISTEMAS /IA</span></div>
<div style="position:relative;height:300px">${M.dis(556,300,12,'b',{solid:.12,band:.7,seed:8})}${M.fb(250,120,150,110,'[ SQUAD_01 ]<br>EM PRODUÇÃO',{st:`color:${P}`,ls:'left:auto;right:calc(100% + 10px);text-align:right;background:#000;padding:2px 4px'})}</div>
<div class="fx" style="justify-content:space-between"><span class="mt cg">22.9068° S, 43.1729° W</span><span class="mt">AI_FIRST_TEAM_PROGRAM</span></div></div>
<div class="fx" style="justify-content:space-between;border-top:1px solid #262626;padding-top:14px"><span class="mt" style="text-transform:none">#chosingdept</span><span class="mt">©2026</span></div></div>
</div></div>`);
/* cap 06 — grade aparente */
const lon=[-43.7,-43.6,-43.5,-43.4,-43.3,-43.2],lat=[-22.8,-22.9,-23.0],[x0,y0,x1,y1]=M.RIO.bbox;
X.grade=()=>{const W=884,H=392,gx=v=>(v-x0)/(x1-x0)*W,gy=v=>(y1-v)/(y1-y0)*H;
add('Grade aparente','',`<div class="pd">${hd('06 // Grade aparente','A estrutura fica à vista.')}
<div class="g" style="grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr">
<div class="b np" style="flex-direction:row;gap:0"><div class="dgk col" style="flex:1;background:#000;color:${P};padding:36px;justify-content:space-between"><p class="lbl">Grade de pontos · preto</p><p class="sm cg">Círculo de 2 px a cada 24 px, em #262626.</p></div><div class="dgp col" style="flex:1;background:${P};padding:36px;justify-content:space-between"><p class="lbl">Papel</p><p class="sm dim">Os mesmos 2 px a cada 24 px, em #D4D4D2.</p></div></div>
<div class="b" style="justify-content:space-between;padding:64px">${M.rg(20)}<p class="lbl">Marcas de registro</p><div class="fx" style="align-items:center;gap:48px"><i class="rgm" style="position:relative;width:96px;height:96px"></i><p class="tx">“+” de 24 px, fio de 2 px, a 32 px dos cantos. Em capas, pôsteres e posts.</p></div></div>
<div class="b k np">${M.polar(W,H,150,330,{step:10,rings:[90,180,270,360,450,540,630,720]})}${tagL('Grade polar')}${capB('Raios a cada 10–15°, círculos concêntricos, fio de 1 px. Para diagramas.')}</div>
<div class="b k np"><svg width="${W}" height="${H}" style="position:absolute;inset:0"><g stroke="#262626">${lon.map(v=>`<line x1="${gx(v)}" y1="0" x2="${gx(v)}" y2="${H}"/>`).join('')}${lat.map(v=>`<line x1="0" y1="${gy(v)}" x2="${W}" y2="${gy(v)}"/>`).join('')}</g></svg>
${lon.map(v=>`<span class="mt cg" style="position:absolute;top:8px;left:${gx(v)+6}px;font-size:11px">${(-v).toFixed(1)}° W</span>`).join('')}${lat.map(v=>`<span class="mt cg" style="position:absolute;right:10px;top:${gy(v)-18}px;font-size:11px">${(-v).toFixed(1)}° S</span>`).join('')}
<i class="rgm" style="left:${gx(-43.1729)-12}px;top:${gy(-22.9068)-12}px;color:${P}"></i><span class="mt" style="position:absolute;right:${W-gx(-43.1729)+20}px;top:${gy(-22.9068)-8}px;font-size:11px;color:${P}">RIO DE JANEIRO</span>
<div style="position:absolute;right:24px;bottom:24px;display:flex;flex-direction:column;align-items:flex-end;gap:6px"><span style="display:block;width:${(10/(102.5*(x1-x0))*W).toFixed(1)}px;height:6px;border:1px solid ${P};border-top:0"></span><span class="mt" style="font-size:11px;color:${P}">0 — 10 KM</span></div>
${tagL('Grade cartográfica')}</div>
</div></div>`)};
/* cap 06 — cinco módulos */
const md=(n,t,d,vis,cls='k')=>`<div class="b ${cls} np" style="justify-content:flex-end"><div style="position:absolute;inset:0;overflow:hidden">${vis}</div><div class="col" style="position:relative;gap:8px;padding:28px;background:linear-gradient(transparent,${cls==='k'?'#000':P} 30%)"><p class="lbl">${n}</p><p class="t5" style="font-size:36px">${t}</p><p class="sm ${cls==='k'?'cg':'dim'}">${d}</p></div></div>`;
X.tex=()=>add('Cinco módulos','',`<div class="pd"><div class="hdr">${hd('06 // Módulos de textura','Do mais construído ao mais orgânico.')}<p class="mt" style="font-size:18px;color:#6E6E6E">CONSTRUÍDO → ORGÂNICO</p></div>
<div class="g" style="grid-template-columns:repeat(5,minmax(0,1fr)) 400px">
${md('01','Célula','Pixel quadrado, Bayer 8×8.',dz(300,600,16,'d',.95,0,P))}
${md('02','Linha','Fio de 1 px: malha, globo, axonometria.',M.wire(300,600,{k:250,cy:180,layers:3,m:18,n:12}))}
${md('03','Cruz','× em ponto-cruz e constelações.',M.xp(M.constel(25,40,{seed:5,nodes:9}),12,P,{st:'margin-top:20px'}))}
${md('04','Ponto','Meia-tinta: o tamanho é o tom.',M.ht(300,600,16,M.fc(.1,.05,1.05),P))}
${md('05','Pontilhado','Fotos e objetos em pontos.',M.st('assets/chosing-c.png',300,600))}
<div class="b" style="justify-content:space-between"><p class="lbl">Regras</p>${ul(['Um módulo dominante por peça.','No máximo dois módulos juntos; o segundo sempre menor.','Nunca atrás de texto corrido.','Só preto, papel e cinzas.'])}
<div class="col" style="gap:14px"><p class="lbl">Escalas · célula, cruz e ponto</p><div class="fx" style="align-items:flex-end;gap:14px">${[4,8,16,24,48].map(s=>`<div class="col" style="gap:8px;align-items:flex-start"><span style="display:block;width:${s}px;height:${s}px;background:#000"></span><span class="mt" style="font-size:11px">${s}</span></div>`).join('')}</div></div></div>
</div></div>`);
/* cap 06 — ponto */
const tone=[.1,.3,.5,.7,.9];
X.ponto=()=>add('Ponto','',`<div class="pd">${hd('06 // Ponto','Meia-tinta: o tamanho do ponto é o tom.')}
<div class="g" style="grid-template-columns:440px repeat(3,minmax(0,1fr));grid-template-rows:minmax(0,1fr) 220px">
<div class="b" style="grid-row:1/3;justify-content:space-between"><p class="lbl">Receita</p><div class="fx" style="gap:18px;align-items:flex-end">${tone.map(v=>`<div class="col" style="gap:8px;align-items:center">${M.svg(48,48,`<circle cx="24" cy="24" r="${(21.6*Math.sqrt(v)).toFixed(1)}"/>`)}<span class="mt" style="font-size:11px">${v*100}%</span></div>`).join('')}</div>
${ul(['Grade fixa: 4 / 8 / 16 / 24 / 48 px.','Raio = √tom × 45% do passo: a área do ponto acompanha o tom.','Mínimo de 1,5 px; máximo de 90% do passo. Os pontos nunca se tocam.','Sempre círculos alinhados à grade, nunca deslocados.','Exportar em SVG de círculos.'])}</div>
<div class="b k np">${M.ht(426,564,16,M.fc(1,1,1.15),P)}${tagL('Emergindo do canto')}</div>
<div class="b p np">${M.ht(426,564,12,(u,v)=>v*v,'#000000')}${tagL('Degradê · papel',P,'#000')}</div>
<div class="b k np">${M.ht(426,564,12,(u,v)=>1.2*Math.exp(-((u-.45)**2+(v-.4)**2)/.05)+.8*Math.exp(-((u-.7)**2+(v-.75)**2)/.02),P)}${tagL('Forma orgânica')}</div>
<div class="b k" style="grid-column:2/5;flex-direction:row;gap:20px;align-items:stretch;padding:28px">${[4,8,16,24,48].map(s=>`<div class="col" style="flex:1;gap:10px;min-width:0"><div style="flex:1;overflow:hidden">${M.ht(240,120,s,u=>u,P)}</div><span class="mt cg" style="font-size:11px">${s} px</span></div>`).join('')}</div>
</div></div>`);
/* cap 06 — pontilhado */
X.pont=()=>add('Pontilhado','',`<div class="pd">${hd('06 // Pontilhado','Fotos e objetos em pontos, como gravura.')}
<div class="g" style="grid-template-columns:1.2fr 1fr 420px">
<div class="b k np">${M.st('assets/chosing-c.png',710,808)}${tagL('Objeto · sobre #000')}</div>
<div class="b p np">${M.st('assets/svc-team.jpg',590,808,{bg:P,ink:'#000'})}${tagL('Foto · sobre #F5F5F3',P,'#000')}</div>
<div class="b" style="justify-content:space-between"><p class="lbl">Receita</p><ol class="rows">${['Escala de cinza, contraste +20%.','Difusão de erro Floyd–Steinberg.','Ponto mínimo de 2 px, numa malha de 3 px.','Fundo #000 ou #F5F5F3, pontos na cor oposta.','Processado antes de imprimir: imagem pronta, nunca efeito ao vivo no PDF.'].map((t,i)=>`<li class="sm" style="display:grid;grid-template-columns:40px 1fr;padding:12px 0"><span class="cg">0${i+1}</span>${t}</li>`).join('')}</ol><p class="sm dim">Receita completa e antes/depois: cap. 08.</p></div>
</div></div>`);
/* cap 06 — bordas dissolvendo */
X.bordas=()=>add('Bordas dissolvendo','',`<div class="pd">${hd('06 // Bordas dissolvendo','A massa chega em resolução.')}
<div class="g" style="grid-template-columns:1fr 1fr 440px;grid-template-rows:1fr 1fr">
<div class="b k np" style="grid-column:1/3">${M.dis(1328,392,24,'b',{solid:.16,band:.62,seed:13,st:'position:absolute;left:0;bottom:0'})}${tagL('Capa · borda inferior')}</div>
<div class="b k np">${M.dis(652,392,16,'l',{solid:.12,band:.5,seed:4,st:'position:absolute;left:0;top:0'})}${tagL('Abertura · borda lateral','#000',P)}<p class="lbl" style="position:absolute;right:24px;top:24px;color:${P}">[ 06 ]</p></div>
<div class="b p np">${M.dis(652,392,16,'tr',{solid:.08,band:.55,seed:7,ink:'#000000',st:'position:absolute;left:0;top:0'})}${tagL('Transição · canto',P,'#000')}</div>
<div class="b" style="grid-column:3;grid-row:1/3;justify-content:space-between"><p class="lbl">Construção</p>${ul(['Faixa sólida + faixa de dissolução de 1/4 a 1/2 da peça.','O limite é um degradê lido pela matriz Bayer 8×8.','Perfil irregular por coluna, em degraus de 1 a 3 células.','Células soltas além da faixa: no máximo 4%.','Células de 16 a 48 px. Exportar em SVG de retângulos.','Use em capas, aberturas de capítulo e transições.'])}<div class="fx" style="align-items:center;gap:20px">${pc(96,0)}<p class="sm dim">A mesma ideia do loader: o C chega em resolução.</p></div></div>
</div></div>`);
/* cap 06 — dados como imagem */
const rio=M.rio(),val=(x,y)=>Math.min(1,.15+.9*Math.exp(-((x-52)**2/300+(y-14)**2/90))+.55*Math.exp(-((x-28)**2/220+(y-18)**2/60))+.25*Math.sin(x*.7+y*.4)**2);
const sizes=[4,7,10,13];
X.dados=()=>{const c=13;let r='';rio.forEach((row,y)=>row.forEach((on,x)=>{if(!on)return;const s=sizes[Math.min(3,Math.floor(val(x,y)*4))];r+=`<rect x="${x*c+(c-s)/2}" y="${y*c+(c-s)/2}" width="${s}" height="${s}"/>`}));
const bars=[4,6,5,8,7,9,8,11,10,12,11,13];let b='';bars.forEach((v,i)=>{for(let k=0;k<13;k++)b+=`<rect x="${i*44}" y="${(12-k)*17}" width="14" height="14" fill="${k<v?'#000':'#D4D4D2'}"/>`});
add('Dados como imagem','',`<div class="pd"><div class="hdr">${hd('06 // Dados como imagem','O dado vira desenho, célula por célula.')}${V('todos os dados deste slide: dado ilustrativo')}</div>
<div class="g" style="grid-template-columns:1.55fr 1fr;grid-template-rows:1fr 1fr">
<div class="b k" style="grid-row:1/3;justify-content:space-between"><div class="fx" style="justify-content:space-between"><p class="lbl">Mapa em células · Rio de Janeiro</p><span class="mt cg">[ DADO ILUSTRATIVO ]</span></div>${M.svg(936,468,`<g fill="#F5F5F3" shape-rendering="crispEdges">${r}</g>`)}
<div class="fx" style="justify-content:space-between;align-items:flex-end"><div class="fx" style="gap:28px;align-items:flex-end">${sizes.map((s,i)=>`<div class="col" style="gap:8px;align-items:flex-start"><span style="display:block;width:${s*2}px;height:${s*2}px;background:${P}"></span><span class="mt cg" style="font-size:11px">${i*25}–${i*25+25}</span></div>`).join('')}</div><p class="sm cg" style="max-width:420px;text-align:right">Legenda com células de tamanhos diferentes. Contorno: malha municipal IBGE.</p></div></div>
<div class="b" style="justify-content:space-between"><div class="fx" style="justify-content:space-between"><p class="lbl">Gráfico em células</p><span class="mt dim">[ DADO ILUSTRATIVO ]</span></div>${M.svg(498,218,`<g shape-rendering="crispEdges">${b}</g>`)}<div class="fx" style="justify-content:space-between">${['S01','S04','S08','S12'].map(t=>`<span class="mt dim" style="font-size:11px">${t}</span>`).join('')}</div></div>
<div class="b k" style="justify-content:space-between"><div class="fx" style="justify-content:space-between"><p class="lbl">Barra de progresso em células</p><span class="mt cg">[ DADO ILUSTRATIVO ]</span></div>
${[['SPRINT','07/10',7,10,44],['COBERTURA DE TESTES','82%',41,50,8],['DEPLOYS NO MÊS','18/24',18,24,19]].map(([a,b2,n,t,w])=>`<div class="col" style="gap:10px"><div class="fx" style="justify-content:space-between"><span class="mt">${a}</span><span class="mt">${b2}</span></div>${M.bar(n,t,{w,h:22,gap:w>20?6:4})}</div>`).join('')}<p class="sm cg">Cheias em #FFFFFF, vazias em #262626.</p></div>
</div></div>`)};
/* cap 06 — Helvetica em células */
X.hcel=()=>add('Helvetica em células','',`<div class="pd">${hd('06 // Helvetica em células','A própria Helvetica, em células.')}
<div class="g" style="grid-template-columns:1fr 1fr 1fr;grid-template-rows:1.15fr 1fr">
<div class="b k" style="grid-column:1/-1;justify-content:space-between"><p class="lbl">Helvetica Neue Bold · célula de 12 px · maiúscula de 20 células</p>${M.ct('CÓDIGO',12,20,P,{st:'align-self:flex-start'})}</div>
<div class="b" style="justify-content:space-between"><p class="lbl">Resolução · mesma altura</p><div class="fx" style="align-items:flex-end;gap:36px">${[[30,4],[15,8],[6,20]].map(([c,h])=>`<div class="col" style="gap:12px">${M.ct('IA',c,h,'#000000')}<span class="mt dim" style="font-size:11px">${c} PX · ${h} CÉL.</span></div>`).join('')}</div><span></span></div>
<div class="b" style="justify-content:space-between"><p class="lbl">Receita</p><ol class="rows">${['Escreva em Helvetica Neue Bold, caixa alta.','Amostre num canvas: uma célula por quadrado da grade; acende com 50% ou mais de cobertura.','Exporte em SVG de retângulos, nítido no PDF.'].map((t,i)=>`<li class="sm" style="display:grid;grid-template-columns:40px 1fr;padding:12px 0"><span class="cg">0${i+1}</span>${t}</li>`).join('')}</ol></div>
<div class="b k" style="justify-content:space-between"><p class="lbl">Regras</p>${ul(['Uma a três palavras por peça.','Sempre grande: maiúscula com 12 células ou mais.','Nunca em texto corrido.','Substitui qualquer fonte pixel. Nunca use outra fonte.'])}</div>
</div></div>`);
/* cap 06 — colchetes de foco */
X.focus=()=>add('Colchetes de foco','',`<div class="pd">${hd('06 // Colchetes de foco','Apontar sem cobrir.')}
<div class="g" style="grid-template-columns:1.5fr 1fr">
<div class="b k np" style="color:${P}"><div style="position:absolute;inset:0">${dz(1060,808,16,'r',.92,.02,P)}</div>${M.fb(330,250,220,170,'[ SQUAD_01 ]<br>ENGENHARIA',{ls:'background:#000;padding:3px 5px'})}${M.fb(640,470,170,130,'[ /IA ]<br>OPERADO COM CHOSING© MINDS',{ls:'background:#000;padding:3px 5px'})}${tagL('Exemplo · célula + colchetes')}</div>
<div class="b" style="justify-content:space-between"><p class="lbl">Anatomia</p><div style="position:relative;height:280px;margin:0 40px">${M.fb(0,40,300,180,'[ RÓTULO ]<br>11 PX · CAIXA ALTA',{st:'color:#000'})}
<span class="mt dim" style="position:absolute;left:0;top:10px;font-size:11px">BRAÇO 20 PX</span><span style="position:absolute;left:0;top:30px;width:20px;border-top:1px solid #8C8C8C"></span><span class="mt dim" style="position:absolute;left:0;top:236px;font-size:11px">FIO 2 PX · CANTOS RETOS</span></div>
${ul(['Marcam uma área; nunca preenchem nem escurecem o que está dentro.','Rótulo sempre fora da área, a 10 px do canto.','No máximo três colchetes por peça.'])}</div>
</div></div>`);
/* cap 06 — combinações */
const th4=(ok,cap,vis,cls='k')=>`<div class="b ${cls} np ${ok?'':'no'}" style="color:${cls==='k'?P:'#000'}"><div style="position:absolute;inset:0 0 72px 0;overflow:hidden;background:${cls==='k'?'#000':P}">${vis}</div><div style="position:absolute;left:0;right:0;bottom:0;height:72px;background:#fff;color:#000;padding:0 22px;display:flex;align-items:center;gap:12px"><span class="mt" style="${ok?'':'color:#6E6E6E'}">${ok?'Certo':'Errado'}</span><span class="sm">${cap}</span></div></div>`;
const tw=430,thh=320;
X.combo=()=>add('Combinações certas e erradas','',`<div class="pd">${hd('06 // Combinações','Quatro certas. Quatro erradas.')}
<div class="g" style="grid-template-columns:repeat(4,minmax(0,1fr));grid-template-rows:1fr 1fr">
${th4(1,'Célula dominante + grade aparente.',`<div class="dgk" style="position:absolute;inset:0"></div>${M.dis(tw,thh,16,'b',{solid:.08,band:.5,seed:2,st:'position:absolute;left:0;bottom:0'})}<p class="t5" style="position:absolute;left:24px;top:22px;color:${P};font-size:36px">Pensamos com IA.</p>`)}
${th4(1,'Ponto dominante + colchetes de foco.',`${M.ht(tw,thh,12,M.fc(1,0,1.1),'#000000')}${M.fb(60,170,120,90,'[ 03 ]',{st:'color:#000',ls:'background:#F5F5F3;padding:2px 4px'})}`,'p')}
${th4(1,'Pontilhado + microtipografia.',`${M.st('assets/chosing-c.png',tw,thh)}<span class="mt" style="position:absolute;left:22px;top:20px;color:${P}">[ 03 ] /IA</span><span class="mt" style="position:absolute;left:22px;bottom:18px;color:${P}">22.9068° S, 43.1729° W</span>`)}
${th4(1,'Helvetica em células + borda dissolvendo.',`<div style="position:absolute;left:24px;top:26px">${M.ct('IA',10,12,P)}</div>${M.dis(tw,thh,10,'b',{solid:.04,band:.35,seed:6,st:'position:absolute;left:0;bottom:0'})}`)}
${th4(0,'Três módulos na mesma peça.',`<div style="position:absolute;left:0;top:0">${dz(144,thh,12,'y',.9,0,P)}</div><div style="position:absolute;left:144px;top:0">${M.ht(144,thh,12,(u,v)=>v,P)}</div><div style="position:absolute;left:288px;top:0">${M.st('assets/chosing-c.png',142,thh)}</div>`)}
${th4(0,'Textura atrás de texto corrido.',`${M.ht(tw,thh,10,(u,v)=>.5+.4*Math.sin(u*9),'#000000')}<p class="sm" style="position:absolute;inset:28px;color:#000">A CHOSING© constrói plataformas, sistemas, modelos proprietários e infraestrutura crítica para empresas e órgãos públicos em setores regulados.</p>`,'p')}
${th4(0,'Células arredondadas ou fora da grade.',M.svg(tw,thh,Array.from({length:60},(_,i)=>{const r=M.rng(i+3);return `<rect x="${(r()*400).toFixed(0)}" y="${(r()*300).toFixed(0)}" width="22" height="22" rx="7" fill="#F5F5F3"/>`}).join('')))}
${th4(0,'Helvetica em células em frase longa.',`<div style="position:absolute;left:24px;top:40px;right:24px">${M.ct('SEU DEPARTAMENTO',2,6,'#000000')}<div style="height:8px"></div>${M.ct('INTERNO DE TECNOLOGIA',2,6,'#000000')}</div>`,'p')}
</div></div>`);
})();
