/* CHOSING© — Manual v1.1: cap. 08 foto → pontilhado · cap. 09 células e bordas · cap. 10 grade de posts, selos, patch/etiqueta/adesivo, card e pôster A2 */
(function(){
const {CH,V,L,LW,LK,dz,pc,hd,add,X}=M;const P='#F5F5F3',T=M.T,PH='assets/about/dept.png';
const tagL=(t,bg='#000',fg=P)=>`<p class="lbl" style="position:absolute;left:24px;bottom:24px;z-index:3;background:${bg};color:${fg};padding:6px 8px">${t}</p>`;
/* cap 08 */
X.foto=()=>add('Foto → pontilhado','',`<div class="pd">${hd('08 // Foto → pontilhado','A foto do time, em pontos.')}
<div class="g" style="grid-template-columns:repeat(3,minmax(0,1fr)) 420px">
<div class="b k np"><img data-ph="${PH}" alt="Time CHOSING© DEPT., foto tratada" class="ph">${tagL('Antes · foto tratada')}</div>
<div class="b k np">${M.st(PH,434,808,{alt:'Time em pontilhado sobre preto'})}${tagL('Depois · sobre #000')}</div>
<div class="b p np">${M.st(PH,434,808,{bg:P,ink:'#000',alt:'Time em pontilhado sobre papel'})}${tagL('Depois · sobre #F5F5F3',P,'#000')}</div>
<div class="b" style="justify-content:space-between"><p class="lbl">Receita</p><ol class="rows">${['Escala de cinza, contraste +20%.','Difusão de erro Floyd–Steinberg.','Ponto mínimo de 2 px.','Fundo #000 ou #F5F5F3.'].map((t,i)=>`<li style="display:grid;grid-template-columns:48px 1fr;padding:16px 0"><span class="t5 cg" style="font-size:28px">0${i+1}</span><span class="tx">${t}</span></li>`).join('')}</ol><p class="sm dim">Só fotos reais do time. Pontos sempre na cor oposta ao fundo; processe antes de imprimir.</p></div>
</div></div>`);
/* cap 09 */
X.mov=()=>{const FH=270;const fr=(inner,cap)=>`<div class="col" style="gap:10px;flex:1;min-width:0"><div style="position:relative;height:${FH}px;overflow:hidden;background:#000;box-shadow:inset 0 0 0 1px #262626;display:grid;place-items:center">${inner}</div><span class="sm cg" style="font-size:15px">${cap}</span></div>`;
const vals=[3,5,4,7,6,8,7,9,8,6],tot=vals.reduce((a,b)=>a+b,0);const bars=p=>{let s='',n=0;const lit=Math.round(p*tot);vals.forEach((v,i)=>{for(let k=0;k<9;k++){const on=k<v&&n<lit;if(k<v)n++;s+=`<rect x="${i*34}" y="${(8-k)*24}" width="28" height="20" fill="${on?'#FFFFFF':'#262626'}"/>`}});return M.svg(334,212,`<g shape-rendering="crispEdges">${s}</g>`)};
const blk=(t,meta,frames)=>`<div class="b gr" style="gap:16px"><p class="lbl on">${t}</p><div class="fx" style="gap:24px">${frames}</div><p class="sm cg end" style="font-size:16px">${meta}</p></div>`;
add('Células preenchendo e borda dissolvendo','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr) auto">${hd('09 // Células e bordas','Dados entrando. Massas chegando.')}
<div class="g" style="grid-template-rows:1fr 1fr">
${blk('05 · Células preenchendo · dados entrando','0,6 s · coluna a coluna, da base para o topo · 12 ms por célula, corte seco (steps), sem easing · dado ilustrativo',fr(bars(0),'0 s · grade vazia')+fr(bars(.5),'0,3 s · metade')+fr(bars(1),'0,6 s · dado completo'))}
${blk('06 · Borda dissolvendo · entrada e saída','Entrada 0,6 s: a massa chega em resolução, de baixo para cima, na ordem Bayer · saída: a mesma sequência ao contrário',[[-.42,'0 s · poucas células'],[.02,'0,3 s · borda formando'],[1.2,'0,6 s · massa sólida']].map(([s,c])=>fr(M.dis(560,FH,18,'b',{solid:s,band:.55,seed:9,st:'position:absolute;left:0;bottom:0'}),c)).join(''))}
</div>
<div class="b k" style="flex-direction:row;align-items:center;gap:32px;padding:26px 36px"><p class="lbl on" style="flex:none">Reduzir movimento</p><p class="sm" style="color:${P}">Com prefers-reduced-motion, as células já aparecem preenchidas e a massa entra sólida, sem dissolução.</p></div>
</div>`)};
/* cap 10 — grade de 6 posts */
const post=(bg,title,tex)=>{const fg=bg==='#000'?P:'#000';return `<div class="shadow" style="zoom:.29;width:1080px;height:1350px;background:${bg};color:${fg};position:relative;overflow:hidden;flex:none"><div class="${bg==='#000'?'dgk':'dgp'}" style="position:absolute;inset:0"></div>${tex}<p style="position:absolute;left:80px;top:80px;width:900px;font:400 112px/.98 var(--f);letter-spacing:-.045em;text-wrap:balance">${title}</p><span style="position:absolute;left:68px;bottom:52px;font:500 30px/1 var(--f);letter-spacing:.06em;background:${bg};padding:10px 12px">#chosingdept</span><span style="position:absolute;right:68px;bottom:52px;font:500 30px/1 var(--f);letter-spacing:.06em;background:${bg};padding:10px 12px">©2026</span></div>`};
const ab=(st,h)=>`<div style="position:absolute;${st}">${h}</div>`;
X.posts6=()=>add('Aplicações — Grade de posts','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr)"><p class="lbl">09 // Aplicações — Grade de posts · 1080 × 1350</p>
<div class="g" style="grid-template-columns:480px 1fr">
<div class="b" style="justify-content:space-between"><h2 class="t3" style="font-size:64px">Um post, sempre a mesma estrutura.</h2><ol class="rows">${['Título grande no alto à esquerda, até 3 linhas.','Células ou um volume em pixel emergindo de um canto. Uma ilustração por post.','Rodapé: #chosingdept à esquerda, ©2026 à direita.','Grade de pontos ao fundo.','Alterne posts pretos e papel na grade do perfil.'].map((t,i)=>`<li class="sm" style="display:grid;grid-template-columns:40px 1fr;padding:12px 0"><span class="cg">0${i+1}</span>${t}</li>`).join('')}</ol></div>
<div class="b gr" style="display:grid;grid-template-columns:repeat(3,auto);gap:20px;justify-content:center;align-content:center">
${post('#000','Não usamos IA. Pensamos com IA.',ab('right:0;bottom:0',M.dis(1080,760,48,'br',{solid:.02,band:.8,seed:3})))}
${post(P,'Seu departamento interno de tecnologia.',ab('left:0;bottom:0',M.ht(1080,800,48,M.fc(0,1,1.05),'#000000')))}
${post('#000','IA é decisão de arquitetura.',ab('left:0;bottom:0',M.ht(1080,720,40,(u,v)=>v*v*1.1-.1,P)))}
${post(P,'Setores regulados. Sistemas em produção.',ab('left:0;bottom:0',M.dis(1080,620,48,'b',{solid:.05,band:.75,seed:11,ink:'#000000'})))}
${post('#000','Squads humanos dentro do seu projeto.',ab('right:0;bottom:0',M.ht(1080,820,48,M.fc(1,1,1.1),P)))}
${post(P,'Vamos construir juntos.',ab('left:0;bottom:0',M.dis(1080,700,48,'bl',{solid:.02,band:.8,seed:21,ink:'#000000'})))}
</div></div></div>`);
/* cap 10 — selos */
const S=(inner,cap)=>`<div class="col" style="align-items:center;justify-content:center;gap:22px">${inner}<span class="sm cg">${cap}</span></div>`,bd=`border:2px solid ${P}`;
X.seals=()=>add('Aplicações — Selos e badges','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr) auto"><p class="lbl">09 // Aplicações — Selos e badges das vertentes</p>
<div class="b k dgk" style="display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:1fr 1fr;gap:24px;padding:48px">
${S(`<div style="${bd};display:flex;align-items:stretch"><div style="padding:26px 28px;display:grid;place-items:center">${L('d',30)}</div><div style="border-left:2px solid ${P};padding:20px 24px;display:flex;flex-direction:column;justify-content:space-between;gap:10px"><span class="mt">EXCLUSIVE SQUAD</span><span class="mt">ESTD 2023</span></div></div>${V('ESTD 2023: a validar')}`,'DEPT. · squad')}
${S(`<div style="${bd};width:400px"><div class="mt" style="background:${P};color:#000;padding:8px 16px">OPERADO COM</div><div style="padding:26px 22px">${L('m',30)}</div><div class="fx mt" style="justify-content:space-between;border-top:2px solid ${P};padding:10px 16px"><span>/IA</span><span>${M.VER}</span></div></div>`,'MINDS · assinatura de IA')}
${S(`<div style="${bd};width:280px;height:280px;display:flex;flex-direction:column;justify-content:space-between;padding:18px"><div class="fx mt" style="justify-content:space-between"><span>[ CONHECIMENTO ]</span></div><i class="lg lg-s" style="width:84px;height:84px;align-self:center"></i><div class="col" style="gap:10px">${LK('ACADEMY',16)}<span class="mt cg">EM BREVE</span></div></div>`,'ACADEMY · proposta')}
${S(`<div style="${bd};width:420px"><div style="border-bottom:2px solid ${P};height:96px;overflow:hidden">${M.ht(416,96,12,(u,v)=>u*u*1.1,P)}</div><div style="padding:18px 20px;display:flex;flex-direction:column;gap:14px">${M.LK2(T,15)}<span class="mt cg">DA COMUNIDADE PARA O MERCADO</span></div></div>`,'TECHNOLOGY SAVES LIVES · impacto')}
${S(`<div style="${bd};width:260px;height:260px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:20px"><span class="mt">CONSTRUÍDO_AQUI</span><i class="lg lg-s" style="width:92px;height:92px"></i><span class="mt" style="font-size:11px">22.9068° S, 43.1729° W</span></div>`,'© · carimbo de autoria')}
${S(`<div style="background:${P};color:#000;display:flex;align-items:center;gap:20px;padding:16px 22px">${L('d',20,'color:#000')}<span style="width:2px;height:28px;background:#000"></span><span class="mt">EXCLUSIVE SQUAD</span><span class="mt">©2026</span></div>`,'Faixa · etiqueta e embalagem')}
</div>
<div class="b o" style="flex-direction:row;justify-content:space-between;padding:24px 36px">${['Cantos retos, fio de 2 px.','Lockup + microtexto em caixa alta.','Nunca círculos, pills ou cantos arredondados.'].map(t=>`<span class="sm">${t}</span>`).join('')}</div>
</div>`);
/* cap 10 — patch, etiqueta, adesivo */
const tee=(inner)=>`<div style="position:relative;width:420px;height:520px;align-self:center"><div style="position:absolute;inset:0;background:#111;clip-path:polygon(32% 0,68% 0,100% 12%,93% 36%,80% 32%,80% 100%,20% 100%,20% 32%,7% 36%,0 12%)"></div><div style="position:absolute;left:50%;top:13%;width:128px;height:34px;transform:translateX(-50%);border-bottom:2px solid #262626;border-radius:0 0 64px 64px"></div>${inner}</div>`;
X.wear=()=>add('Aplicações — Patch, etiqueta e adesivo','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr)"><p class="lbl">09 // Aplicações — Patch bordado, etiqueta de camiseta e adesivo</p>
<div class="g" style="grid-template-columns:repeat(3,1fr)">
<div class="b k" style="justify-content:space-between;background:#111"><p class="lbl">Patch bordado · duas partes</p><div class="col" style="align-self:center;gap:14px">
<div style="width:400px;height:150px;background:#D4D4D2;box-shadow:inset 0 0 0 4px ${P},inset 0 0 0 6px #8C8C8C;padding:14px;overflow:hidden">${M.ht(372,122,12,(u,v)=>((Math.floor(u*31)%5)<2?.85:.18)*(1-v*.4),'#000000')}</div>
<div style="position:relative;width:400px;height:200px;background:#D4D4D2;box-shadow:inset 0 0 0 4px ${P},inset 0 0 0 6px #8C8C8C;padding:14px;overflow:hidden">${M.ht(372,172,12,M.fc(.2,.3,.7),'#000000')}<div style="position:absolute;left:22px;bottom:22px">${L('d',26,'color:#000')}</div></div></div><p class="sm cg">Em cima, textura de pontos; embaixo, o nome. Bordado em #000 e #F5F5F3 sobre base #D4D4D2.</p></div>
<div class="b p" style="justify-content:space-between"><p class="lbl">Etiqueta de camiseta · cargo + frase</p>${tee(`<div style="position:absolute;left:52%;top:30%;width:170px;height:220px;background:#000;box-shadow:inset 0 0 0 1px #262626;color:${P};padding:14px;display:flex;flex-direction:column;justify-content:space-between">${LW('v',90)}<div class="col" style="gap:6px"><span style="font:500 11px/1.2 var(--f);letter-spacing:.04em">HEAD OF ENGINEERING</span><span style="font:400 10px/1.3 var(--f)">NÃO USAMOS IA.<br>PENSAMOS COM IA.</span></div><i class="lg lg-s" style="width:34px;height:34px;align-self:flex-end"></i></div>`)}<p class="sm dim">Etiqueta preta no peito, cargo em Medium, frase em Roman, © no canto.</p></div>
<div class="b p" style="justify-content:space-between"><p class="lbl">Adesivo de notebook</p><div style="align-self:center;position:relative;width:440px;height:300px;border-radius:18px;background:#D4D4D2;box-shadow:inset 0 0 0 1px #8C8C8C">
<div style="position:absolute;left:44px;top:40px;width:190px;height:190px;background:#000;color:${P};overflow:hidden"><i class="lg lg-s" style="position:absolute;left:18px;top:18px;width:40px;height:40px"></i><span class="mt" style="position:absolute;right:16px;top:20px;font-size:11px">[ /IA ]</span>${M.dis(190,190,10,'b',{solid:.1,band:.45,seed:5,st:'position:absolute;left:0;bottom:0'})}</div>
<div style="position:absolute;right:36px;bottom:44px;background:${P};padding:12px 14px;display:flex;flex-direction:column;gap:8px;transform:rotate(-4deg)">${LW('v',130,'color:#000')}<span class="mt" style="font-size:11px">${M.VER}</span></div></div><p class="sm dim">Quadrado com borda dissolvendo e faixa com o logo. Vinil recortado, cantos retos.</p></div>
</div></div>`);
/* cap 10 — card de interface + pôster A2 */
X.cardPoster=()=>{const PW=495,PHh=700;add('Aplicações — Card de interface e pôster A2','',`<div class="pd" style="grid-template-rows:auto minmax(0,1fr)"><p class="lbl">09 // Aplicações — Card de interface e pôster A2</p>
<div class="g" style="grid-template-columns:1fr 1fr">
<div class="b k dgk" style="justify-content:space-between"><p class="lbl">Card · status de squad</p><div style="align-self:center;width:680px;background:#000;box-shadow:inset 0 0 0 1px #262626;padding:36px;display:flex;flex-direction:column;gap:26px">
<div class="fx" style="justify-content:space-between"><span class="mt cg">STATUS DE SQUAD</span><span class="mt">[ SQUAD_01 ]</span></div>
<div class="fx" style="justify-content:space-between;align-items:flex-end"><p class="t4" style="font-size:56px">Sprint 07/10</p><span class="mt cg">/ENGENHARIA</span></div>
${M.bar(7,10,{w:54,h:36,gap:6})}
<div class="col" style="gap:10px"><div class="fx" style="justify-content:space-between"><span class="mt">ENTREGAS</span><span class="mt">28/40</span></div>${M.bar(28,40,{w:11,h:16,gap:4})}</div>
<div class="fx" style="justify-content:space-between;align-items:center">${V('dado ilustrativo')}<span class="mt" style="border:1px solid ${P};padding:12px 18px">DETALHES ↗</span></div></div><p class="sm cg">Cheias em #FFFFFF, vazias em #262626. Cantos retos, fio de 1 px.</p></div>
<div class="b" style="background:#D4D4D2;justify-content:space-between"><p class="lbl" style="color:#000">Pôster A2 · 420 × 594 mm · manifesto</p>
<div class="shadow" style="align-self:center;position:relative;width:${PW}px;height:${PHh}px;background:#000;color:${P};overflow:hidden">${M.polar(PW,PHh,70,560,{step:12,rings:[110,180,250,320,400,480,560]})}
<p style="position:absolute;left:32px;top:34px;width:420px;font:400 54px/.96 var(--f);letter-spacing:-.04em">Não usamos IA. Pensamos com IA.</p>
<p class="sm" style="position:absolute;right:32px;top:212px;width:200px;font-size:13px">IA é decisão de arquitetura, tomada antes da primeira linha de código.</p>
${[['ENGENHARIA',250,520],['PRODUTO',330,440],['DADOS',380,340],['IA',290,250]].map(([t,x,y])=>`<span class="mt" style="position:absolute;left:${x}px;top:${y}px;font-size:11px;background:#000;padding:2px 4px">${t}</span>`).join('')}
<div style="position:absolute;left:32px;right:32px;bottom:28px;display:flex;justify-content:space-between;align-items:flex-end"><div class="col" style="gap:10px">${LW('v',120)}<span class="mt" style="font-size:11px;text-transform:none">#chosingdept</span></div><span class="mt" style="font-size:11px">©2026</span></div>${M.rg(14,'width:16px;height:16px','width:16px;height:16px')}</div><span></span></div>
</div></div>`)};
})();
