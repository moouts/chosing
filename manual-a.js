/* CHOSING© — Manual de Marca: capa, sumário, cap. 01–03 */
(function(){
const {CH,cc,sep,V,L,LW,LK,lock,dz,pc,hd,add,chap}=M;
/* 00 capa */
add('Capa','dk',`<div class="pd" style="inset:64px;grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:1fr auto">
<div style="grid-column:1/-1;grid-row:1;padding-top:64px;display:flex;justify-content:center">${LW('v',1710)}</div>
<div style="grid-column:1/-1;grid-row:3;display:flex;justify-content:space-between;align-items:flex-end;gap:48px"><h1 class="t140" style="white-space:nowrap;width:100%;margin-bottom:12px;font-size:154.5px;border-top:1.5px solid rgba(245,245,243,.12);padding-top:96px;color:#F5F5F366">Manual de Identidade Visual</h1></div>
</div>`,{nofoot:true});
/* 01 sumário */
const caps=[['Essência',1,'sparkles'],['Arquitetura de marca',2,'integracao'],['Logo',3,'cq'],['Cor',4,'visualizar'],['Tipografia',5,'editar'],['Elementos',6,'grade'],['Iconografia',7,'dashboard'],['Fotografia e vídeo',8,'camera'],['Aplicações',9,'monitor']];
add('Sumário','',`<div class="pd" style="grid-template-rows:1fr;grid-template-columns:1fr 1fr;gap:96px">
<div class="col" style="justify-content:flex-start"><h1 class="t0" style="font-size:227px;position:relative;top:48px">Sumário</h1></div>
<ol class="col rows" style="display:grid;grid-template-columns:max-content 1fr auto;gap:0;align-content:center">${caps.map(([n,i,ico])=>`<li style="display:grid;grid-column:1/-1;grid-template-columns:subgrid;align-items:baseline;padding:22px 0;border-color:color-mix(in oklab,var(--cinza-claro),#000 14%);${i===1?'border-top:0':''}${i===caps.length?'border-bottom:0':''}"><span class="t5" style="grid-column:1;font-size:40px;display:flex;align-items:center;gap:20px">${ico==='cq'?`<img src="assets/brand/c-circular-preto.png" alt="©" width="36" height="36" style="display:block;flex:none;width:36px;height:36px;padding:2px;box-sizing:border-box;object-fit:contain">`:M.ic(ico,'contorno',36)}${n}</span><span class="t5" style="grid-column:3;font-size:40px;color:var(--cinza)">p. {{pg:${i}}}</span></li>`).join('')}</ol>
</div>`);
/* cap 01 */
add('Essência','dk',`<div class="pd" style="inset:64px;grid-template-rows:1fr;grid-template-columns:minmax(0,1fr) 640px;gap:96px">
<div class="col" style="justify-content:center;gap:48px"><h1 class="t1" style="color:#F5F5F3;text-wrap:balance;line-height:120px">Engenharia digital AI First, construída como setor interno.</h1><p class="t5 cg" style="max-width:none;line-height:44.95px">O que é a CHOSING©, o manifesto, o conceito do © e o tom de voz que sustentam todas as expressões da marca.</p></div>
<div style="min-height:0;height:100%"><image-slot id="manual-essencia-hero" shape="rect" style="display:block;width:100%;height:100%;background:#1A1A1A;color:rgba(245,245,243,.6)" placeholder="Foto do time CHOSING© (vertical, P&amp;B)"></image-slot></div>
</div>`,{ch:1});
add('O que é a CHOSING©','',`<div class="pd">${hd('01 // Essência','')}
<div class="g" style="grid-template-columns:1.25fr 1fr 1fr;grid-template-rows:1fr 1fr">
<div class="b k" style="grid-row:1/3;justify-content:space-between"><p class="lbl">O que fazemos</p><p class="t4" style="font-size:52px">Plataformas, sistemas, modelos proprietários e infraestrutura crítica para empresas e órgãos públicos.</p><p class="tx cg">Seu departamento interno de tecnologia.</p></div>
<div class="b np" style="position:relative;overflow:hidden;padding:0"><image-slot id="manual-oque-1" shape="rect" fit="cover" placeholder="Imagem 1" style="position:absolute;inset:0;display:block;background:#EBEBE9;color:#8C8C8C"></image-slot></div>
<div class="b"><p class="lbl">Sistemas em produção</p><ul class="end col rows" style="gap:0">${[['LiciNexus','GovTech'],['Infrajus','LegalTech'],['MSE Naval','Maritime Tech']].map(([a,b])=>`<li style="display:flex;justify-content:space-between;align-items:baseline;padding:14px 0"><span class="t5" style="font-size:36px">${a}</span><span class="lbl">${b}</span></li>`).join('')}</ul></div>
<div class="b o" style="grid-column:2/4"><p class="lbl">Ecossistema</p><div class="end eco-lg">${[['new-1',28],['new-2',16],['new-3',44],['new-4',29],['new-5',25],['msw-capital',16],['economia-sp',42],['nvidia-inception',37],['hugging-face',28],['sebrae',40]].map(([f,h])=>`<span><img src="assets/brands/${f}.webp" alt="" style="height:${h}px"></span>`).join('')}</div></div>
</div></div>`);
M.mine=function(cv){const C=40,W=1920,H=1080,cols=48,rows=27;cv.width=W*2;cv.height=H*2;cv.style.width=W+'px';cv.style.height=H+'px';const x=cv.getContext('2d');x.scale(2,2);
let s=11;const r=()=>{s=(s*16807)%2147483647;return s/2147483647};
const li=(cp,c)=>{for(let i=0;i<cp.length-1;i++){const[a,ya]=cp[i],[b,yb]=cp[i+1];if(c>=a&&c<=b)return ya+(yb-ya)*(c-a)/(b-a)}return cp[cp.length-1][1]};
const stepped=(cp,j)=>{const o=[];let c=0;while(c<cols){const run=1+Math.floor(r()*3),v=Math.round(li(cp,c)+(r()*2-1)*j);for(let k=0;k<run&&c<cols;k++,c++)o[c]=v}return o};
const top=stepped([[0,15],[8,14],[14,13],[20,12],[25,11],[29,8],[33,6],[38,4],[43,5],[47,4]],1.2);
const pk=stepped([[30,25],[32,22],[35,21],[39,20],[43,20],[47,19]],.8);
const g=[];for(let y=0;y<rows;y++){g[y]=[];for(let c=0;c<cols;c++){let d=y>=top[c]&&!(c>=31&&y>=pk[c]);const safe=c<=26&&y<=10;const dt=y-top[c];
if(!safe&&!d&&dt>=-4&&dt<0&&r()<.08)d=true;else if(d&&dt>=0&&dt<5&&r()<.07)d=false;if(c>=31&&Math.abs(y-pk[c])<=2&&r()<.08)d=!d;if(safe)d=false;g[y][c]=d}}
x.fillStyle='#F5F5F3';x.fillRect(0,0,W,H);x.fillStyle='#000';for(let y=0;y<rows;y++)for(let c=0;c<cols;c++)if(g[y][c])x.fillRect(c*C,y*C,C,C);
const hx=34,hy=12;x.fillStyle='#FFFFFF';for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if(g[hy+j][hx+i])x.fillRect((hx+i)*C,(hy+j)*C,C,C);
x.font='400 11px "Helvetica Neue",Helvetica,Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillStyle='#8C8C8C';
for(let y=0;y<rows;y++)for(let c=0;c<cols;c++){if(g[y][c])continue;let n=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++){const yy=y+j,cc=c+i;if((i||j)&&yy>=0&&yy<rows&&cc>=0&&cc<cols&&g[yy][cc])n++}if(n&&r()<.75&&false)x.fillText(n,c*C+C/2,y*C+C/2+.5)}
const ax=hx*C+12,ay=hy*C+8,k=1.25;x.beginPath();x.moveTo(ax,ay);x.lineTo(ax,ay+22*k);x.lineTo(ax+5.5*k,ay+17*k);x.lineTo(ax+9.5*k,ay+25.5*k);x.lineTo(ax+13*k,ay+24*k);x.lineTo(ax+9*k,ay+15.5*k);x.lineTo(ax+16*k,ay+15.5*k);x.closePath();x.lineJoin='round';x.save();x.shadowColor='rgba(0,0,0,.38)';x.shadowBlur=6;x.shadowOffsetY=2;x.lineWidth=3.6;x.strokeStyle='#FFFFFF';x.stroke();x.restore();x.lineWidth=3.6;x.strokeStyle='#FFFFFF';x.stroke();x.fillStyle='#000';x.fill()};
add('Manifesto','',`<canvas data-mine style="position:absolute;inset:0"></canvas><div class="pd" style="grid-template-rows:auto 1fr auto"><p class="lbl">01 // Manifesto</p>
<h2 class="t140" style="font-size:120px;align-self:start;margin-top:24px;color:#000">Não usamos IA.<br>Pensamos com IA.</h2>
<p class="mono" style="margin-left:1296px;color:#000">SEU_DEPARTAMENTO_DE_TECNOLOGIA</p></div>`);
add('O conceito do ©','',`<div class="pd" style="grid-template-rows:1fr;grid-template-columns:600px 1fr">
<div class="b k" style="justify-content:space-between"><p class="lbl">O símbolo</p><i class="lg lg-s" style="width:420px;height:420px;align-self:center"></i>${V('conceito proposto: validar')}</div>
<div class="g" style="grid-template-rows:auto 1fr">
<div class="b" style="gap:24px"><p class="lbl">01 // O conceito do ©</p><h2 class="t3">O © é autoria.</h2><p class="t5">Ele diz: <b style="font-weight:500">isto foi construído aqui, e é seu.</b></p>
<div class="g" style="grid-template-columns:repeat(3,1fr);margin-top:8px">${['Sistemas e modelos proprietários.','Código que pertence ao cliente.','Autonomia sempre do lado do cliente.'].map(t=>`<p class="tx" style="border-top:1px solid #000;padding-top:14px">${t}</p>`).join('')}</div></div>
<div class="g" style="grid-template-columns:repeat(4,1fr)">
<div class="b p" style="justify-content:space-between"><p class="lbl">No logo</p>${LW('v',200)}</div>
<div class="b p" style="justify-content:space-between"><p class="lbl">No lugar do ponto final</p><p class="t4" style="font-size:44px">Vamos construir juntos${cc}</p></div>
<div class="b p" style="justify-content:space-between"><p class="lbl">Como separador</p><p class="t5" style="font-size:28px">FinTech${sep}GovTech${sep}LegalTech</p></div>
<div class="b k" style="justify-content:space-between"><p class="lbl">No loader e nos ícones</p><div class="fx" style="align-items:flex-end;gap:20px">${pc(128,0)}${M.ic('copyright','pixel',56)}</div></div>
</div></div></div>`);
/* cap 02 */
chap('02','Arquitetura de marca',['Diagrama polar da marca','CHOSING© DEPT. · MINDS · ACADEMY','CHOSING© TECHNOLOGY SAVES LIVES','Construção dos lockups','Regras de nome e matriz de uso','TSL: texto, linguagem visual e mapa','Ilustração: uma linguagem, cinco assuntos','Selo CHOSING: anatomia, versões, regras, código, prompt e kit']);
const br=(k,role,txt,soon)=>`<div class="col" style="align-items:center;gap:0;${soon?'color:#8C8C8C':''}"><span style="width:1px;height:64px;${soon?'border-left:1px dashed #8C8C8C':'background:#000'}"></span><div style="height:40px;margin:28px 0 32px">${lock(k,40)}</div><p class="lbl ${soon?'':'on'}">${role}</p><p class="tx" style="text-align:center;max-width:420px;margin-top:10px">${txt}</p>${soon?`<span class="tag" style="margin-top:18px">Em breve</span>`:''}</div>`;
{const W=1288,H=772,cx=644,cy=386,R=[160,265,360],rad=a=>a*Math.PI/180;
const VT=[{lk:L('d',28),ray:'PESSOAS',st:'Hoje',r:0,a:-120},{lk:L('m',28),ray:'IA',st:'Hoje',r:0,a:-60},{lk:M.LK2(M.T,20),ray:'IMPACTO',st:'Em implantação',r:1,a:120,v:1},{lk:LK('ACADEMY',28),ray:'CONHECIMENTO',st:'Em breve',r:2,a:60}];
let ex='',lab='';VT.forEach(o=>{const x=cx+Math.cos(rad(o.a))*R[o.r],y=cy+Math.sin(rad(o.a))*R[o.r],fx=cx+Math.cos(rad(o.a))*375,fy=cy+Math.sin(rad(o.a))*375,left=x<cx;
ex+=`<line x1="${cx}" y1="${cy}" x2="${fx.toFixed(1)}" y2="${fy.toFixed(1)}" stroke="#8C8C8C"/><line x1="${cx}" y1="${cy}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#F5F5F3" ${o.r?'stroke-dasharray="6 6"':''}/><rect x="${x-7}" y="${y-7}" width="14" height="14" fill="${o.r?'#000':'#F5F5F3'}" stroke="#F5F5F3" stroke-width="2"/>`;
lab+=`<div class="col" style="position:absolute;${left?`right:${W-x+22}px;align-items:flex-end`:`left:${x+22}px`};top:${y-52}px;gap:10px;color:#F5F5F3"><span class="mt cg">[ ${o.ray} ]</span>${o.lk}<span class="mt">${o.st.toUpperCase()}${o.v?' · [A VALIDAR]':''}</span></div>`});
const rl=['HOJE','EM IMPLANTAÇÃO','EM BREVE'].map((t,i)=>`<span class="mt" style="position:absolute;left:${cx}px;top:${cy-R[i]-9}px;transform:translateX(-50%);background:#000;padding:2px 8px;color:#8C8C8C;font-size:12px">${t}</span>`).join('');
add('Arquitetura de marca','',`<div class="pd" style="grid-template-rows:minmax(0,1fr);bottom:64px"><p class="lbl">02 // Arquitetura de marca</p>
<div class="g" style="grid-template-columns:minmax(0,1fr) 480px">
<div class="b k np"><div style="position:absolute;left:0;top:50%;width:${W}px;height:${H}px;transform:translateY(-50%)">${M.polar(W,H,cx,cy,{step:15,len:375,rings:[375],extra:`<g fill="none" stroke="#8C8C8C"><circle cx="${cx}" cy="${cy}" r="${R[0]}"/><circle cx="${cx}" cy="${cy}" r="${R[1]}" stroke-dasharray="4 6"/><circle cx="${cx}" cy="${cy}" r="${R[2]}" stroke-dasharray="4 6"/></g>${ex}`})}${rl}${lab}<div style="position:absolute;left:${cx}px;top:${cy}px;transform:translate(-50%,-50%);color:#F5F5F3">${LW('v',220)}</div></div></div>
<div class="b" style="justify-content:space-between"><h2 class="t3">Uma marca. Quatro vertentes.</h2><ul class="rows">${[[L('d',22,'color:#000'),'Pessoas','Hoje'],[L('m',22,'color:#000'),'IA','Hoje'],[M.LK2(M.T,13,'color:#000'),'Impacto','Em implantação'],[LK('ACADEMY',22,'color:#000'),'Conhecimento','Em breve']].map(([a,b,c])=>`<li style="display:grid;gap:10px;padding:18px 0">${a}<span class="mt dim">${b} · ${c}</span></li>`).join('')}</ul><div class="col" style="gap:12px"><p class="sm dim">${CH} no centro. Cada vertente num raio; o anel diz quando ela entra.</p>${V('status da TSL: a validar')}</div></div>
</div></div>`)}
const vert=(o)=>add(o.t,'',`<div class="pd" style="grid-template-rows:auto 340px minmax(0,1fr)"><p class="lbl" style="grid-row:1;position:relative;z-index:1">02 // Arquitetura de marca — ${o.t}</p>
<div class="b k" style="grid-row:1/3;grid-column:1/-1;margin:-64px -64px 0;border-radius:0;padding:0 100px;justify-content:center"><div class="fx" style="justify-content:space-between;align-items:center"><div style="height:${o.lh||120}px;min-width:0">${lock(o.k,o.lh||120)}</div><div class="fx" style="gap:12px;align-items:center;flex:none">${o.pre||''}<span class="tag"${o.rs?` style="${o.rs}"`:''}>${o.role}</span>${o.tag||''}</div></div></div>
<div class="g" style="grid-template-columns:1.25fr 1fr 1fr 1fr 1.15fr">
<div class="b" style="justify-content:space-between"><p class="lbl">Frase da vertente</p><p class="t4">${o.phrase}</p></div>
<div class="b"><p class="lbl">O que é</p><p class="tx">${o.what}</p></div>
<div class="b"><p class="lbl">Para quem</p><p class="tx">${o.who}</p></div>
<div class="b"><p class="lbl">Onde aparece</p><p class="tx">${o.where}</p>${o.whereV||''}</div>
${o.ex}</div></div>`);
vert({t:'CHOSING© DEPT.',k:'d',role:'Pessoas',phrase:'Squads humanos de tecnologia dentro do seu projeto.',what:'A vertente com os squads humanos de tecnologia (engenharia, produto e dados) que trabalham dentro dos projetos dos clientes.',who:'Empresas e órgãos públicos que querem um departamento interno de tecnologia.',where:'Site, crachás, camisetas do time e propostas de alocação de squad.',
ex:`<div class="b k np" style="position:relative"><img src="assets/brand/chosing-perfil-fortis-fides.png" alt="Perfil AI_FIRST_TEAM_PROGRAM / FORTIS_FIDES / EXCLUSIVE SQUAD" class="ph"><div style="position:absolute;left:20px;right:20px;bottom:20px;display:flex;flex-direction:column;gap:10px"><p class="lbl">Referência de identidade dos squads</p>${V('FORTIS_FIDES: significado a validar')}</div></div>`});
vert({t:'CHOSING© MINDS',k:'m',role:'IA',tag:V('validar posicionamento'),phrase:'A IA que trabalha com os nossos times.',what:'A IA interna da CHOSING: agentes, modelos e automações que os times usam para trabalhar.',who:'Os times CHOSING© DEPT. Para fora, aparece como diferencial, nunca como produto à venda.',where:'Interfaces internas, demonstrações de IA e a assinatura “Operado com CHOSING© MINDS”.',
ex:`<div class="b gr" style="justify-content:space-between;font:500 16px/1.6 var(--f);letter-spacing:.04em"><p class="lbl">Exemplo</p><div class="col" style="gap:6px"><p class="cg">AGENTE_ATIVO</p><p>Revisor_de_contratos</p><p class="cg" style="margin-top:10px">CONTEXTO_RAG</p><p>4 documentos</p><p style="margin-top:10px">&gt; analisando_<span style="background:#F5F5F3;color:#111">&nbsp;</span></p></div><p class="sm cg" style="letter-spacing:0">Operado com ${CH} MINDS</p></div>`});
vert({t:'CHOSING© ACADEMY',k:'a',lh:84,role:'CONHECIMENTO',rs:'font-size:19px',pre:`<span class="tag" style="font-size:19px">INFOPRODUTO</span>`,tag:`<div class="fx" style="gap:12px"><span class="tag f"><span style="font-size:19px">Em breve</span></span></div>`,phrase:'Cursos de criação e escala de SaaS.',what:'Futura vertente de cursos de criação e escala de SaaS, com o conhecimento dos projetos da CHOSING.',who:V('público a validar'),where:'Cursos, certificados, thumbnails e capas de módulo.',
ex:`<div class="b k" style="justify-content:space-between;align-items:flex-start"><p class="lbl">Exemplo</p><div class="col" style="gap:18px"><span class="tag f"><span>Em breve</span></span><p class="t5">Criação e escala de SaaS.</p>${LK('ACADEMY',20)}</div></div>`});
M.X.tslVert();
/* construção dos lockups: medidas dos arquivos (altura do arquivo 149 = 100 px aqui) */
const H=88,k=H/149,xC=953*k,xT=978*k;
const row=(n,lab,el)=>`<div class="col" style="gap:14px"><p class="lbl">${n} · ${lab}</p><div style="position:relative;height:${H}px">${el}<span style="position:absolute;left:-40px;right:-40px;top:${(5*k).toFixed(1)}px;height:1px;background:#8C8C8C"></span><span style="position:absolute;left:-40px;right:-40px;top:${(143.5*k).toFixed(1)}px;height:1px;background:#8C8C8C"></span><span style="position:absolute;left:${xC.toFixed(1)}px;width:${(xT-xC).toFixed(1)}px;top:-10px;bottom:-10px;background:repeating-linear-gradient(135deg,#000 0 1px,transparent 1px 5px)"></span></div></div>`;
add('Construção dos lockups','',`<div class="pd">${hd('02 // Construção dos lockups','Mesma altura. Mesmo espaço. Itálico.')}
<div class="g" style="grid-template-columns:1fr 480px">
<div class="b dots" style="justify-content:center;padding:48px 64px"><div style="position:relative;display:flex;flex-direction:column;gap:56px">
<span style="position:absolute;left:0;top:-24px;bottom:-24px;width:1px;background:#000"></span>
<span style="position:absolute;left:${xC.toFixed(1)}px;top:-24px;bottom:-24px;border-left:1px dashed #000"></span><span style="position:absolute;left:${xT.toFixed(1)}px;top:-24px;bottom:-24px;border-left:1px dashed #000"></span>
${row('DEPT.','arquivo original',L('d',H,'color:#000'))}${row('MINDS','arquivo original',L('m',H,'color:#000'))}${row('ACADEMY','construído pela regra · proposta',LK('ACADEMY',H,'color:#000'))}
</div></div>
<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:20px">Cotas medidas nos arquivos · TSL segue a mesma regra</p><ul class="rows">${[['Altura das maiúsculas','Igual no CHOSING© e no complemento. Mesma linha de base.'],['©','55% da altura das maiúsculas, topo alinhado ao topo das letras.'],['Espaço depois do ©','18% da altura das maiúsculas (faixa hachurada).'],['Peso','CHOSING© Bold: haste com 21% da altura das maiúsculas. Complemento: 17%, ≈ Medium Italic.'],['Inclinação','Itálico a ≈ 12°.']].map(([a,b])=>`<li style="padding:16px 0;display:grid;gap:6px"><span class="lbl on" style="font-size:16px">${a}</span><span class="sm">${b}</span></li>`).join('')}</ul><div class="end">${V('peso exato: validar no arquivo-fonte')}</div></div>
</div></div>`);
M.X.tslLock();
const ok=(t)=>`<span class="t5" style="font-size:30px;font-weight:500">${t}</span>`,bad=(t)=>`<span class="t5 cg strike" style="font-size:30px;text-decoration-thickness:2px">${t}</span>`;
add('Regras de nome e matriz de uso','',`<div class="pd">${hd('02 // Regras de nome e matriz de uso','Um nome, sempre escrito igual.')}
<div class="g" style="grid-template-columns:1fr 1fr">
<div class="b"><p class="lbl">Regras de nome</p><ul class="rows end">${[['Sempre “CHOSING©”, com o © em sobrescrito.',ok(CH),bad('CHOSING (c)')+bad('Chosing©')],['“DEPT.” com ponto.',ok(CH+' DEPT.'),bad(CH+' DEPT')+bad(CH+' Dept.')],['“MINDS” e “ACADEMY” sem ponto.',ok(CH+' MINDS'),bad(CH+' MINDS.')],['“TECHNOLOGY SAVES LIVES” em caixa alta, sem ponto. “TSL” só depois da primeira menção.',`<span class="t5" style="font-size:22px;font-weight:500">${CH} TECHNOLOGY SAVES LIVES</span>`,bad('Technology Saves Lives.')],['Nunca “Chosing” em caixa baixa no logo. No texto corrido, “CHOSING©”.',ok('A '+CH+' constrói…'),bad('A Chosing constrói…')]].map(([r,a,b])=>`<li style="display:grid;grid-template-columns:1fr 1fr;gap:8px 24px;padding:18px 0"><p class="sm dim" style="grid-column:1/-1">${r}</p><div>${a}</div><div class="fx" style="gap:20px;flex-wrap:wrap">${b}</div></li>`).join('')}</ul></div>
<div class="b"><p class="lbl">Matriz de uso</p><ul class="rows end">${[['Site e institucional',LW('v',165,'color:#000')],['Squads, crachás e propostas de alocação',L('d',26,'color:#000')],['Interfaces internas e demonstrações de IA',L('m',26,'color:#000')],['Cursos e certificados <span class="cg">(proposta)</span>',LK('ACADEMY',26,'color:#000')],['Espaços físicos, materiais de aula, certificados e campanhas de doação',M.LK2(M.T,14,'color:#000')]].map(([a,b])=>`<li style="display:grid;grid-template-columns:1fr 360px;align-items:center;min-height:96px;gap:16px"><p class="tx">${a}</p><div>${b}</div></li>`).join('')}</ul><p class="sm dim">Na dúvida, a matriz ${CH} assina sozinha.</p></div>
</div></div>`);
['tslText','seloIntro','seloAnat','seloMSE','seloOnde','seloRegras','seloCode','seloPrompt','seloKit'].forEach(k=>M.X[k]());
/* cap 03 */
chap('03','Logo',['Logo principal','Construção','O símbolo ©','Versões, proteção e tamanhos mínimos','Testes','Usos incorretos']);
add('Logo principal','',`<div class="pd">${hd('03 // Logo','O logo principal.')}
<div class="g" style="grid-template-columns:1fr 1fr"><div class="b p" style="justify-content:space-between"><p class="lbl">Sobre papel #F5F5F3</p>${LW('v',720,'align-self:center')}<span></span></div><div class="b k" style="justify-content:space-between"><p class="lbl">Sobre preto #000000</p>${LW('v',720,'align-self:center')}<span></span></div></div></div>`);
/* construção: medidas do arquivo vetor 2353×372 */
const cw=1040,cs=cw/2353,Y=v=>(v*cs).toFixed(1),X=v=>(v*cs).toFixed(1);
const hl=(y,t)=>`<span style="position:absolute;left:-90px;right:-90px;top:${Y(y)}px;height:1px;background:#8C8C8C"></span><span class="sm cg" style="position:absolute;right:-90px;top:${Y(y)-24}px;font-size:14px">${t}</span>`;
const gap=(a,b,t,y)=>`<span style="position:absolute;left:${X(a)}px;width:${X(b-a)}px;top:${y}px;height:12px;border:1px solid #000;border-top:0"></span><span class="sm" style="position:absolute;left:${X(a)}px;top:${y+16}px;font-size:14px;white-space:nowrap">${t}</span>`;
add('Construção do logo','',`<div class="pd">${hd('03 // Construção','Bold, compacto, com o © no alto.')}
<div class="g" style="grid-template-columns:1fr 440px">
<div class="b dots" style="align-items:center;justify-content:center"><div style="position:relative;width:${cw}px;height:${Y(372)}px">${LW('v',cw,'color:#000')}
${hl(11,'topo das maiúsculas')}${hl(361,'linha de base')}${hl(26,'topo do ©')}${hl(227,'base do ©')}
<span style="position:absolute;left:-40px;top:${Y(11)}px;height:${Y(350)}px;width:1px;background:#000"></span><span class="lbl on" style="position:absolute;left:-74px;top:${(+Y(186))-11}px">A</span>
${gap(312,349,'10% de A',Y(372)*1+18)}${gap(2103,2151,'14% de A',Y(372)*1+18)}
</div></div>
<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:20px">Medidas do arquivo vetor</p><ul class="rows">${[['A = altura das maiúsculas','Base de todas as medidas do logo.'],['©','57% de A, sobrescrito. Topo alinhado ao topo do G, com ajuste óptico de até 4% de A.'],['Espaço G → ©','14% de A.'],['Espaço entre letras','≈ 10% de A (C–H, H–O). Pares redondos compensados (O–S ≈ 5%).'],['Desenho','Helvetica Neue Bold, caixa alta, sem tracking negativo.']].map(([a,b])=>`<li style="padding:16px 0;display:grid;gap:6px"><span class="lbl on" style="font-size:16px">${a}</span><span class="sm">${b}</span></li>`).join('')}</ul></div>
</div></div>`);
const tile=(l,body,cls='')=>`<div class="b ${cls}" style="justify-content:space-between;align-items:flex-start"><p class="lbl">${l}</p>${body}</div>`;
add('O símbolo ©','',`<div class="pd" style="grid-template-rows:1fr;grid-template-columns:560px 1fr">
<div class="b k" style="justify-content:space-between"><p class="lbl">03 // O símbolo ©</p><i class="lg lg-s" style="width:400px;height:400px;align-self:center"></i><p class="tx cg">Assina sozinho quando o nome já está por perto ou não cabe.</p></div>
<div class="g" style="grid-template-rows:auto 1fr 1fr;grid-template-columns:repeat(3,1fr)">
<div class="b" style="grid-column:1/-1;padding:32px 36px"><h2 class="t3">Quando o © assina sozinho.</h2></div>
${tile('Avatar',`<span style="width:168px;height:168px;border-radius:50%;background:#000;display:grid;place-items:center;align-self:center"><i class="lg lg-s" style="width:96px;height:96px;color:#F5F5F3"></i></span>`)}
${tile('Favicon',`<div class="col" style="gap:20px;width:100%"><div style="display:flex;align-items:center;gap:10px;height:44px;padding:0 14px;background:#F5F5F3;border:1px solid #D4D4D2;border-bottom:0;width:fit-content"><i class="lg lg-s" style="width:16px;height:16px"></i><span class="sm" style="font-size:15px">${CH} DEPT.</span></div><div class="fx" style="align-items:flex-end;gap:20px"><span style="width:32px;height:32px;background:#000;display:grid;place-items:center"><i class="lg lg-s" style="width:22px;height:22px;color:#F5F5F3"></i></span><span style="width:16px;height:16px;background:#000;display:grid;place-items:center"><i class="lg lg-s" style="width:11px;height:11px;color:#F5F5F3"></i></span><span class="sm cg">32 · 16 px</span></div></div>`)}
${tile('Ícone de app',`<span style="width:160px;height:160px;border-radius:36px;background:#000;display:grid;place-items:center;align-self:center"><i class="lg lg-s" style="width:92px;height:92px;color:#F5F5F3"></i></span>`)}
${tile('Carimbo',`<div style="align-self:center;width:180px;height:180px;border:2px solid #000;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:14px"><i class="lg lg-s" style="width:64px;height:64px"></i><span class="mono" style="font-size:13px;text-align:center">CONSTRUÍDO_AQUI<br>2026</span></div>`)}
${tile('Loader',pc(176,-1,'align-self:center'),'k')}
${tile('Versão pixelada',`<div class="fx" style="align-items:flex-end;gap:24px;align-self:center">${M.ic('copyright','pixel',56)}${M.ic('copyright','pixel',42)}${M.ic('copyright','pixel',28)}</div><p class="sm dim">Set PIXEL do pack · só em 28, 42 e 56 px.</p>`)}
</div></div>`);
add('Versões, proteção e tamanhos mínimos','',`<div class="pd" style="grid-template-rows:auto 1fr 1.15fr"><p class="lbl">03 // Versões, área de proteção e tamanhos mínimos</p>
<div class="g" style="grid-template-columns:repeat(4,1fr)">
<div class="b p" style="justify-content:space-between"><p class="lbl">Preto sobre papel</p>${LW('v',340,'align-self:center')}<span></span></div>
<div class="b k" style="justify-content:space-between"><p class="lbl">Branco sobre preto</p>${LW('v',340,'align-self:center')}<span></span></div>
<div class="b" style="justify-content:space-between"><p class="lbl">Preto sobre branco</p>${LW('v',340,'align-self:center')}<span></span></div>
<div class="b k np" style="color:#F5F5F3"><img data-ph="assets/case-cta-team.png" data-mode="dark" alt="" class="ph" style="position:absolute;inset:0"><p class="lbl" style="position:relative;margin:36px;color:#F5F5F3">Branco sobre foto escura</p>${LW('v',340,'position:relative;align-self:center;margin-top:34px')}</div>
</div>
<div class="g" style="grid-template-columns:1.35fr 1fr">
<div class="b dots" style="justify-content:space-between"><p class="lbl">Área de proteção = altura do ©</p><div style="align-self:center;position:relative;padding:48px;outline:1px dashed #000;outline-offset:-1px">${LW('v',560)}
${[['0','0'],['auto','0'],['0','auto'],['auto','auto']].map(([t,l])=>`<i class="lg lg-s" style="position:absolute;width:48px;height:48px;color:#D4D4D2;top:${t==='0'?0:'auto'};bottom:${t==='0'?'auto':0};left:${l==='0'?0:'auto'};right:${l==='0'?'auto':0}"></i>`).join('')}</div><span></span></div>
<div class="b" style="gap:0"><p class="lbl" style="margin-bottom:24px">Tamanhos mínimos</p><div class="g end" style="grid-template-columns:1fr 1fr;align-items:end">
<div class="col" style="gap:20px">${LW('v',96)}<p class="t5" style="font-size:28px">Logo<br><span class="cg">96 px · 25 mm</span></p></div>
<div class="col" style="gap:20px"><i class="lg lg-s" style="width:16px;height:16px"></i><p class="t5" style="font-size:28px">Símbolo<br><span class="cg">16 px · 5 mm</span></p></div></div><p class="sm dim" style="margin-top:28px">Abaixo do mínimo do logo, use o símbolo ©.</p></div>
</div></div>`);
const prodT=(l,st,lg)=>`<div class="col" style="gap:10px"><div style="height:110px;border-radius:8px;display:grid;place-items:center;${st}">${lg}</div><span class="sm" style="font-size:15px">${l}</span></div>`;
add('Testes do logo','',`<div class="pd">${hd('03 // Testes','O logo resiste.')}
<div class="g" style="grid-template-columns:repeat(4,1fr)">
<div class="b"><p class="lbl">Redução</p><ul class="col end" style="gap:26px">${[160,80,40,24].map(w=>`<li class="fx" style="align-items:center;justify-content:space-between;gap:16px"><span>${LW('v',w)}</span><span class="sm ${w<96?'cg':''}">${w} px${w<96?' · abaixo do mínimo':''}</span></li>`).join('')}<li class="fx" style="align-items:center;justify-content:space-between"><i class="lg lg-s" style="width:24px;height:24px"></i><span class="sm">24 px · use o ©</span></li></ul></div>
<div class="b k"><p class="lbl">Uma cor</p><div class="col end" style="gap:20px">${LW('v',300)}<div style="background:#F5F5F3;color:#000;padding:28px;border-radius:8px">${LW('v',244)}</div><p class="sm cg">Positivo ou negativo, sempre chapado. Sem meio-tom, sem retícula.</p></div></div>
<div class="b"><p class="lbl">Produção</p><div class="g end" style="grid-template-columns:1fr 1fr;gap:16px">
${prodT('Bordado · ≥ 60 mm','background:#111;color:#F5F5F3',`<i class="lg lg-v" style="width:150px;height:23.7px;background:repeating-linear-gradient(115deg,#F5F5F3 0 2px,#D4D4D2 2px 3px)"></i>`)}
${prodT('Serigrafia · 1 cor','background:#F5F5F3;color:#000',LW('v',150))}
${prodT('Laser · traço ≥ 0,3 mm','background:#262626;color:#8C8C8C',LW('v',150))}
${prodT('Vinil recortado','background:#D4D4D2;color:#000',LW('v',150))}
</div>${V('a validar com fornecedores')}</div>
<div class="b k"><p class="lbl">Tela e LED</p><div class="col end" style="gap:20px"><canvas data-led="360,96,6" aria-label="Logo em matriz de LED"></canvas><p class="sm cg">Em LED e telas de baixa resolução, o logo ocupa células inteiras, como o pixel da marca. Mínimo de 60 células de largura.</p></div></div>
</div></div>`);
const no=(n,t,v)=>`<div class="b no" style="justify-content:space-between"><div style="flex:1;display:grid;place-items:center">${v}</div><p class="sm"><span class="cg">${n}</span> ${t}</p></div>`;
add('Usos incorretos','',`<div class="pd">${hd('03 // Usos incorretos','Assim, não.')}
<div class="g" style="grid-template-columns:repeat(4,1fr);grid-template-rows:1fr 1fr">
${no('01','Esticar',LW('v',300,'transform:scale(1.35,.75)'))}
${no('02','Girar',LW('v',300,'transform:rotate(-14deg)'))}
${no('03','Contorno',`<span style="font:700 50px/1 var(--f);letter-spacing:-.01em;color:transparent;-webkit-text-stroke:1.5px #000">CHOSING<sup class="c">©</sup></span>`)}
${no('04','Sombra',`<div style="position:relative">${LW('v',300,'position:absolute;left:8px;top:8px;color:#8C8C8C')}${LW('v',300,'position:relative')}</div>`)}
${no('05','Degradê',`<i class="lg lg-v" style="width:300px;height:47.4px;background:linear-gradient(90deg,#000,#D4D4D2)"></i>`)}
${no('06','Cor ou cinza no logo',LW('v',300,'color:#8C8C8C'))}
${no('07','Separar o © do nome',`<div style="position:relative;width:300px;height:110px"><div style="position:absolute;left:0;top:0;width:${(300*2110/2353).toFixed(1)}px;height:47.4px;overflow:hidden">${LW('v',300)}</div><i class="lg lg-s" style="position:absolute;right:-30px;bottom:0;width:28px;height:28px"></i></div>`)}
${no('08','Trocar o itálico do complemento',LK('DEPT.',34,'color:#000','lk--x'))}
</div></div>`);
})();

/* títulos de capítulo (.t0-fit): uma linha só, ocupando a largura útil do slide até a margem direita */
(function(){const fit=root=>{root.querySelectorAll('.t0-fit').forEach(h=>{h.style.fontSize='';const pd=h.parentElement,W=pd.clientWidth,w=h.offsetWidth;if(!W||!w)return;const fs=parseFloat(getComputedStyle(h).fontSize),gap=parseFloat(getComputedStyle(pd).rowGap)||0,kids=[...pd.children],hd=kids.length>2?kids[0]:null,mid=kids[kids.length-2];
/* teto de altura: o título não invade o número do capítulo nem a lista (espaço livre acima dele) */
const midH=mid?Math.max(0,...[...mid.children].map(c=>c.offsetHeight)):0,free=pd.clientHeight-(hd?hd.offsetHeight:0)-midH-(kids.length-1)*gap-24,capF=free/(h.offsetHeight/fs);
/* o © tem tamanho fixo (não escala com o título): ajusta em poucas passadas até a borda direita do © encostar na margem */
let f=fs;for(let k=0;k<4;k++){f=Math.min(f*W/h.offsetWidth,capF);h.style.fontSize=f.toFixed(2)+'px'}})};
M.hooks.push(root=>{fit(root);if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>fit(root));return[]});})();
