/* CHOSING© — iconografia. Fonte única: dados (DSL na grade 24) + renderizadores Contorno / Sólido / Pixel.
   DSL: "o | d | f" — o: formas principais (traço 2), d: detalhes em traço (vazados no Sólido), f: formas cheias (vazadas no Sólido).
   p x y… polilinha · g x y… polígono · r x y w h retângulo · k x y w h c chanfrado 45° · c cx cy r círculo · a cx cy r a0 a1 arco · t cx cy k gota (pin) · x cx cy s xis · + cx cy s mais */
(function(G){
const CATS=[['nav','Navegação'],['ui','Interface'],['est','Estados e ações'],['ia','Domínio · IA e dados'],['neg','Domínio · Negócio, governo e porto']];
const I=[
['seta-direita','Seta direita','nav','p 3 12 19 12;p 13 6 19 12 13 18',{s:'p 3 12 14 12;g 13 5 20 12 13 19'}],
['seta-esquerda','Seta esquerda','nav','p 21 12 5 12;p 11 6 5 12 11 18',{s:'p 21 12 10 12;g 11 5 4 12 11 19'}],
['seta-cima','Seta para cima','nav','p 12 21 12 5;p 6 11 12 5 18 11',{s:'p 12 21 12 10;g 5 11 12 4 19 11'}],
['seta-baixo','Seta para baixo','nav','p 12 3 12 19;p 6 13 12 19 18 13',{s:'p 12 3 12 14;g 5 13 12 20 19 13'}],
['seta-diagonal','Seta diagonal','nav','p 5 19 17 7;p 8 6 18 6 18 16',{s:'p 5 19 13 11;g 7 5 19 5 19 17'}],
['seta-retorno','Seta de retorno','nav','p 6 3 6 15 18 15;p 13 10 18 15 13 20',{s:'p 6 3 6 15 13 15;g 12 11 16 15 12 19'}],
['voltar','Voltar','nav','p 20 19 20 9 7 9;p 11 5 7 9 11 13',{s:'p 20 19 20 9 11 9;g 11 5 7 9 11 13'}],
['avancar','Avançar','nav','p 4 19 4 9 17 9;p 13 5 17 9 13 13',{s:'p 4 19 4 9 13 9;g 13 5 17 9 13 13'}],
['chevron-direita','Chevron direita','nav','p 9 5 16 12 9 19',{s:'g 8 5 15 12 8 19'}],
['chevron-esquerda','Chevron esquerda','nav','p 15 5 8 12 15 19',{s:'g 16 5 9 12 16 19'}],
['chevron-cima','Chevron para cima','nav','p 5 15 12 8 19 15',{s:'g 5 16 12 9 19 16'}],
['chevron-baixo','Chevron para baixo','nav','p 5 9 12 16 19 9',{s:'g 5 8 12 15 19 8'}],
['expandir','Expandir','nav','p 7 9 12 4 17 9;p 7 15 12 20 17 15',{s:'g 7 9 12 4 17 9;g 7 15 12 20 17 15'}],
['recolher','Recolher','nav','p 7 4 12 9 17 4;p 7 20 12 15 17 20',{s:'g 7 3 12 8 17 3;g 7 21 12 16 17 21'}],
['menu','Menu','nav','p 3 6 21 6;p 3 12 21 12;p 3 18 21 18'],
['fechar','Fechar','nav','x 12 12 7'],
['mais','Mais','nav','+ 12 12 8'],
['menos','Menos','nav','p 4 12 20 12'],
['buscar','Buscar','nav','k 3 3 12 12 4;p 13 13 20 20'],
['filtrar','Filtrar','nav','g 3 3 21 3 21 5 14 12 14 21 10 21 10 12 3 5'],
['grade','Grade','nav','r 4 4 6 6;r 14 4 6 6;r 4 14 6 6;r 14 14 6 6'],
['lista','Lista','nav','p 9 6 21 6;p 9 12 21 12;p 9 18 21 18||r 3 5 2 2;r 3 11 2 2;r 3 17 2 2'],
['download','Download','ui','p 12 3 12 15;p 7 10 12 15 17 10;p 3 15 3 20 21 20 21 15',{s:'p 12 3 12 10;g 6 10 12 16 18 10;p 3 15 3 20 21 20 21 15'}],
['upload','Upload','ui','p 12 16 12 4;p 7 9 12 4 17 9;p 3 15 3 20 21 20 21 15',{s:'p 12 16 12 10;g 6 10 12 4 18 10;p 3 15 3 20 21 20 21 15'}],
['link','Link','ui','p 9 7 3 7 3 17 9 17;p 15 7 21 7 21 17 15 17;p 8 12 16 12'],
['copiar','Copiar','ui','r 8 8 12 12;p 4 15 4 4 15 4'],
['configuracoes','Configurações','ui','k 6 6 12 12 3|r 10 10 4 4|r 10 2 4 4;r 10 18 4 4;r 2 10 4 4;r 18 10 4 4;g 16 6 18 4 21 7 19 9;g 8 6 6 4 3 7 5 9;g 16 18 18 20 21 17 19 15;g 8 18 6 20 3 17 5 15',{m:'k 6 6 12 12 3|r 10 10 4 4|r 10 2 4 4;r 10 18 4 4;r 2 10 4 4;r 18 10 4 4'}],
['informacao','Informação','ui','c 12 12 9||r 11 10 2 7;r 11 6 2 2'],
['alerta','Alerta','ui','g 12 4 20 12 12 20 4 12||r 11 8 2 4;r 11 14 2 2'],
['ajuda','Ajuda','ui','c 12 12 9|p 9 9 9 7 15 7 15 11 12 11 12 13|r 11 15 2 2'],
['play','Play','ui','g 9 5 16 12 9 19'],
['pausa','Pausa','ui','r 5 4 4 16;r 15 4 4 16'],
['som-ligado','Som ligado','ui','g 3 9 7 9 12 5 12 19 7 15 3 15;p 16 9 16 15;p 20 6 20 18'],
['som-desligado','Som desligado','ui','g 3 9 7 9 12 5 12 19 7 15 3 15;x 18 12 3'],
['tela-cheia','Tela cheia','ui','p 3 9 3 3 9 3;p 15 3 21 3 21 9;p 21 15 21 21 15 21;p 9 21 3 21 3 15'],
['monitor','Monitor','ui','r 3 4 18 12;p 12 16 12 20;p 7 20 17 20',{novo:1}],
['dispositivos','Dispositivos','ui','r 3 5 9 9;p 7 14 7 18;p 4 19 10 19;r 16 8 5 12',{novo:1}],
['globo','Globo / site','ui','c 12 12 9|p 4 12 7 12;p 9 12 15 12;p 17 12 20 12;k 8 4 8 16 3',{novo:1}],
['camera','Câmera','ui','g 3 7 7 7 9 5 15 5 17 7 21 7 21 21 3 21|k 9 11 6 6 2',{novo:1}],
['confirmado','Confirmado','est','c 12 12 9|p 7 12 10 15 16 9'],
['erro','Erro','est','c 12 12 9|x 12 12 4'],
['bloqueado','Bloqueado','est','c 12 12 9|p 6 18 18 6'],
['carregando','Carregando','est','a 12 12 9 -90 180',{px:['................','.......##.......','...##..##..##...','...##......##...','................','................','................','.##..........##.','.##..........##.','................','................','................','...##......##...','...##..##..##...','.......##.......','................']}],
['sucesso','Sucesso','est','k 3 3 18 18 4|p 7 12 10 15 16 9'],
['editar','Editar','est','g 4 20 4 16 15 5 19 9 8 20|p 12 8 16 12'],
['excluir','Excluir','est','g 5 6 5 21 19 21 19 6;p 3 6 21 6;p 9 6 9 3 15 3 15 6|p 10 10 10 17;p 14 10 14 17'],
['compartilhar','Compartilhar','est','p 8 11 5 11 5 21 19 21 19 11 16 11;p 12 4 12 15;p 9 7 12 4 15 7'],
['favoritar','Favoritar','est','g 6 3 18 3 18 19 12 13 6 19'],
['calendario','Calendário','est','r 3 5 18 16;p 8 2 8 7;p 16 2 16 7|p 4 10 20 10|r 7 14 2 2;r 11 14 2 2;r 15 14 2 2',{m:'r 3 5 18 16;p 8 2 8 7;p 16 2 16 7|p 4 10 20 10'}],
['relogio','Relógio','est','c 12 12 9|p 12 7 12 12 16 12'],
['email','E-mail','est','r 3 5 18 14|p 4 6 12 14 20 6'],
['telefone','Telefone','est','r 6 3 12 18|p 10 17 14 17'],
['conversa','Conversa','est','g 3 4 21 4 21 16 11 16 8 19 6 19 6 16 3 16|p 7 8 17 8;p 7 12 13 12'],
['localizacao','Localização','est','t 12 10 5|r 10 8 4 4'],
['usuario','Usuário','est','k 8 3 8 8 2;g 4 21 4 18 7 15 17 15 20 18 20 21'],
['time','Time','est','k 4 4 5 6 1;k 15 4 5 6 1;g 3 20 3 16 5 14 8 14 10 16 10 20;g 14 20 14 16 16 14 19 14 21 16 21 20'],
['cadeado','Cadeado','est','r 4 10 16 10;p 7 10 7 6 9 4 15 4 17 6 17 10|p 12 13 12 17'],
['escudo','Escudo','est','g 4 3 20 3 20 12 12 20 4 12'],
['visualizar','Visualizar','est','g 4 12 9 7 15 7 20 12 15 17 9 17||r 10 10 4 4'],
['ocultar','Ocultar','est','g 4 12 9 7 15 7 20 12 15 17 9 17|p 5 19 19 5',{novo:1}],
['rede-neural','Rede neural','ia','r 10 10 4 4;p 6 6 9 9;p 18 6 15 9;p 6 18 9 15;p 18 18 15 15;p 6 12 9 12;p 15 12 18 12||r 2 2 4 4;r 18 2 4 4;r 2 18 4 4;r 18 18 4 4;r 2 10 4 4;r 18 10 4 4',{m:'r 10 10 4 4;p 6 6 9 9;p 18 6 15 9;p 6 18 9 15;p 18 18 15 15||r 2 2 4 4;r 18 2 4 4;r 2 18 4 4;r 18 18 4 4'}],
['modelo-linguagem','Modelo de linguagem','ia','k 3 3 18 18 4|p 8 8 16 8;p 8 12 16 12;p 8 16 13 16'],
['agente','Agente','ia','r 4 7 16 13;p 12 3 12 7|p 9 16 15 16|r 8 10 2 3;r 14 10 2 3'],
['terminal','Terminal','ia','r 3 4 18 16|p 7 9 10 12 7 15;p 12 15 17 15'],
['codigo','Código','ia','p 8 7 4 11 4 13 8 17;p 16 7 20 11 20 13 16 17;p 14 10 10 14'],
['api','API','ia','r 7 9 10 8;p 9 3 9 9;p 15 3 15 9;p 12 17 12 21'],
['banco-dados','Banco de dados','ia','k 4 3 16 18 3|p 5 9 19 9;p 5 15 19 15'],
['pipeline','Pipeline de dados','ia','r 3 3 6 6;r 15 3 6 6;r 15 15 6 6;p 9 6 15 6;p 18 9 18 15'],
['nuvem','Nuvem','ia','g 3 20 3 14 6 11 9 11 9 8 12 5 15 5 18 8 18 11 21 14 21 20'],
['servidor','Servidor','ia','r 3 4 18 6;r 3 14 18 6|p 11 7 18 7;p 11 17 18 17|r 6 6 2 2;r 6 16 2 2'],
['chip','Chip','ia','r 6 6 12 12;p 9 3 9 6;p 15 3 15 6;p 9 18 9 21;p 15 18 15 21;p 3 9 6 9;p 3 15 6 15;p 18 9 21 9;p 18 15 21 15|r 10 10 4 4'],
['grafico-previsao','Gráfico de previsão','ia','p 3 3 3 21 21 21;p 7 16 11 12 14 15 19 10;p 15 10 19 10 19 14'],
['dashboard','Dashboard','ia','r 3 3 18 18|p 11 4 11 20;p 12 11 20 11'],
['automacao','Automação','ia','g 12 4 16 8 12 12 8 8;p 8 8 4 8 4 17;p 16 8 20 8 20 17||r 2 17 4 4;r 18 17 4 4'],
['integracao','Integração','ia','p 4 8 19 8;p 15 4 19 8 15 12;p 20 16 5 16;p 9 12 5 16 9 20'],
['fine-tuning','Fine-tuning','ia','p 3 5 21 5;p 3 12 21 12;p 3 19 21 19||r 6 3 4 4;r 14 10 4 4;r 9 17 4 4'],
['rag','RAG','ia','p 9 21 4 21 4 3 13 3 18 8 18 10;k 11 11 8 8 2;p 18 18 21 21|p 13 3 13 8 18 8'],
['avaliacao','Avaliação','ia','p 3 5 5 7 9 3;p 12 5 21 5;p 3 12 5 14 9 10;p 12 12 21 12;p 3 19 5 21 9 17;p 12 19 21 19',{m:'p 3 8 5 10 9 6;p 12 8 21 8;p 3 16 5 18 9 14;p 12 16 21 16'}],
['multi-tenant','Multi-tenant','neg','r 3 4 18 6;p 3 13 3 15 21 15 21 13;p 3 18 3 20 21 20 21 18'],
['saas','SaaS','neg','r 3 3 18 18|p 4 7 20 7;g 7 17 7 15 9 13 10 13 12 11 14 11 17 14 17 17'],
['erp','ERP','neg','g 3 3 21 3 21 9 9 9 9 21 3 21;r 13 13 8 8'],
['crm','CRM','neg','g 3 3 21 3 21 4 13 12 11 12 3 4|p 8 7 16 7|r 10 16 4 4'],
['startup','Startup','neg','g 12 4 16 8 16 16 8 16 8 8;p 8 12 5 15 5 19 8 16;p 16 12 19 15 19 19 16 16;p 12 19 12 21||r 11 9 2 2'],
['seguranca','Segurança','neg','g 4 3 20 3 20 12 12 20 4 12|p 8 10 11 13 16 8'],
['auditoria','Auditoria','neg','p 3 4 21 4;p 3 9 8 9;p 3 14 8 14;k 11 8 8 8 2;p 18 15 21 18'],
['antifraude','Antifraude','neg','g 4 3 20 3 20 12 12 20 4 12||r 11 6 2 6;r 11 14 2 2'],
['contrato','Contrato','neg','g 5 3 15 3 19 7 19 21 5 21|p 15 3 15 7 19 7;p 8 11 16 11;p 8 17 10 15 12 17 14 15 16 17'],
['balanca','Balança','neg','p 3 5 21 5;p 12 2 12 20;p 8 20 16 20;g 6 5 9 8 9 11 3 11 3 8;g 18 5 21 8 21 11 15 11 15 8'],
['governo','Prédio público','neg','g 3 9 3 7 7 3 17 3 21 7 21 9;p 6 12 6 18;p 10 12 10 18;p 14 12 14 18;p 18 12 18 18;p 3 21 21 21'],
['licitacao','Licitação','neg','p 10 21 4 21 4 3 15 3 19 7 19 10;k 13 13 8 8 2|p 15 3 15 7 19 7;p 8 10 13 10|r 16 16 2 2'],
['pagamento-instantaneo','Pagamento instantâneo','neg','c 12 12 9|p 15 7 10 12 14 12 9 17'],
['carrinho','Carrinho','neg','p 2 4 5 4 5 7;g 5 7 21 7 21 11 17 15 5 15||r 6 18 3 3;r 15 18 3 3',{novo:1}],
['dinheiro','Dinheiro','neg','r 3 6 18 12|r 10 10 4 4',{novo:1}],
['cartao','Cartão','neg','r 3 5 18 14|p 4 9 20 9|r 6 13 4 3'],
['banco','Banco','neg','g 6 10 12 4 18 10;p 8 13 8 18;p 12 13 12 18;p 16 13 16 18;p 4 21 20 21'],
['navio','Navio','neg','g 3 11 21 11 21 13 17 17 7 17 3 13;p 7 11 7 7 15 7 15 11;p 11 7 11 3;p 4 21 20 21',{m:'g 3 12 21 12 21 14 17 18 7 18 3 14;p 7 12 7 7 15 7 15 12'}],
['ancora','Âncora','neg','r 10 3 4 3;p 12 6 12 20;p 8 10 16 10;p 4 13 4 16 8 20 16 20 20 16 20 13'],
['conteiner','Contêiner','neg','r 3 5 18 14|p 8 6 8 18;p 12 6 12 18;p 16 6 16 18'],
['guindaste','Guindaste portuário','neg','p 7 21 7 5;p 3 5 21 5;p 7 9 11 5;p 17 5 17 13;r 14 14 6 4;p 4 21 10 21'],
['copyright','© CHOSING','neg','c 12 12 9|p 16 8 10 8 8 10 8 14 10 16 16 16'],
['c-pixelado','C pixelado','neg','',{only:'pixel',px:['................','................','....##########..','...###########..','..############..','..####..........','..###...........','..###...........','..###...........','..###...........','..####..........','..############..','...###########..','....##########..','................','................']}]
];
const ICONS=I.map(a=>Object.assign({n:a[0],l:a[1],c:a[2],d:a[3]},a[4]||{}));
const CLOSED={g:1,r:1,k:1,c:1,t:1},S2=Math.SQRT2;
const r3=n=>Math.round(n*1000)/1000,F=n=>String(r3(n)),P=p=>F(p[0])+' '+F(p[1]);
function parse(s){const L=(s||'').split('|');while(L.length<3)L.push('');return L.slice(0,3).map(x=>x.split(';').map(t=>t.trim()).filter(Boolean).map(t=>{const[k,...a]=t.split(/\s+/);return{t:k,a:a.map(Number)}}))}
function poly(p){const a=p.a;if(p.t==='r'){const[x,y,w,h]=a;return[[x,y],[x+w,y],[x+w,y+h],[x,y+h]]}
 if(p.t==='k'){const[x,y,w,h,c=2]=a;return[[x+c,y],[x+w-c,y],[x+w,y+c],[x+w,y+h-c],[x+w-c,y+h],[x+c,y+h],[x,y+h-c],[x,y+c]]}
 const o=[];for(let i=0;i<a.length;i+=2)o.push([a[i],a[i+1]]);return o}
function segs(p){const[cx,cy,s]=p.a;return p.t==='x'?[[[cx-s,cy-s],[cx+s,cy+s]],[[cx+s,cy-s],[cx-s,cy+s]]]:[[[cx-s,cy],[cx+s,cy]],[[cx,cy-s],[cx,cy+s]]]}
const at=(cx,cy,r,d)=>[cx+r*Math.cos(d*Math.PI/180),cy+r*Math.sin(d*Math.PI/180)];
const circD=(cx,cy,r)=>`M${F(cx-r)} ${F(cy)}A${F(r)} ${F(r)} 0 1 1 ${F(cx+r)} ${F(cy)}A${F(r)} ${F(r)} 0 1 1 ${F(cx-r)} ${F(cy)}Z`;
const polyD=(pts,z=1)=>'M'+pts.map(P).join('L')+(z?'Z':'');
function tearD(cx,cy,k,g=0){const R=k*S2+g;return`M${P(at(cx,cy,R,135))}A${F(R)} ${F(R)} 0 1 1 ${P(at(cx,cy,R,45))}L${F(cx)} ${F(cy+R*S2)}Z`}
function arcD(cx,cy,r,a0,a1){return`M${P(at(cx,cy,r,a0))}A${F(r)} ${F(r)} 0 ${a1-a0>180?1:0} 1 ${P(at(cx,cy,r,a1))}`}
function strokeD(p){const a=p.a;if(p.t==='c')return circD(a[0],a[1],a[2]);if(p.t==='a')return arcD(...a);if(p.t==='t')return tearD(a[0],a[1],a[2]);
 if(p.t==='x'||p.t==='+')return segs(p).map(l=>'M'+P(l[0])+'L'+P(l[1])).join('');return polyD(poly(p),CLOSED[p.t]?1:0)}
const nrm=(a,b)=>{const dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);return[-dy/l,dx/l]};
function mit(a,b,c,h){const n1=nrm(a,b),n2=nrm(b,c),k=h/Math.max(1+n1[0]*n2[0]+n1[1]*n2[1],1e-6);return[b[0]+(n1[0]+n2[0])*k,b[1]+(n1[1]+n2[1])*k]}
function area(p){let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return s}
const offC=(p,h)=>p.map((q,i)=>mit(p[(i-1+p.length)%p.length],q,p[(i+1)%p.length],h));
function offO(p,h){const n=p.length;return p.map((q,i)=>{if(i===0){const N=nrm(p[0],p[1]);return[q[0]+N[0]*h,q[1]+N[1]*h]}if(i===n-1){const N=nrm(p[n-2],p[n-1]);return[q[0]+N[0]*h,q[1]+N[1]*h]}return mit(p[i-1],q,p[i+1],h)})}
const grow=(p,h)=>offC(p,area(p)>0?-h:h);
function crossPoly(p){const[cx,cy,s0]=p.a,s=p.t==='x'?s0*S2:s0,b=[[-1,-s],[1,-s],[1,-1],[s,-1],[s,1],[1,1],[1,s],[-1,s],[-1,1],[-s,1],[-s,-1],[-1,-1]];
 const c=p.t==='x'?Math.SQRT1_2:1,sn=p.t==='x'?Math.SQRT1_2:0;return b.map(([x,y])=>[cx+x*c-y*sn,cy+x*sn+y*c])}
function ringD(p){const a=p.a;if(p.t==='c')return circD(a[0],a[1],a[2]+1)+circD(a[0],a[1],a[2]-1);if(p.t==='t')return tearD(a[0],a[1],a[2],1)+tearD(a[0],a[1],a[2],-1);
 if(p.t==='a'){const[cx,cy,r,a0,a1]=a,L=a1-a0>180?1:0;return`M${P(at(cx,cy,r+1,a0))}A${F(r+1)} ${F(r+1)} 0 ${L} 1 ${P(at(cx,cy,r+1,a1))}L${P(at(cx,cy,r-1,a1))}A${F(r-1)} ${F(r-1)} 0 ${L} 0 ${P(at(cx,cy,r-1,a0))}Z`}
 if(p.t==='x'||p.t==='+')return polyD(crossPoly(p));const q=poly(p);if(CLOSED[p.t])return polyD(grow(q,1))+polyD(grow(q,-1));return polyD(offO(q,1).concat(offO(q,-1).reverse()))}
function fillD(p,g=0){const a=p.a;if(p.t==='c')return circD(a[0],a[1],a[2]+g);if(p.t==='t')return tearD(a[0],a[1],a[2],g);return polyD(g?grow(poly(p),g):poly(p))}
function rep(p){const a=p.a;if(p.t==='c'||p.t==='t'||p.t==='x'||p.t==='+')return[a[0],a[1]];if(p.t==='a')return at(a[0],a[1],a[2],a[3]);const q=poly(p);
 if(p.t==='p')return[(q[0][0]+q[1][0])/2,(q[0][1]+q[1][1])/2];let x=0,y=0;q.forEach(v=>{x+=v[0];y+=v[1]});return[x/q.length,y/q.length]}
function pip(pt,q){let c=false;for(let i=0,j=q.length-1;i<q.length;j=i++){const a=q[i],b=q[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}
function inside(pt,p){const a=p.a;if(p.t==='c')return Math.hypot(pt[0]-a[0],pt[1]-a[1])<a[2]+1;if(p.t==='t')return Math.hypot(pt[0]-a[0],pt[1]-a[1])<a[2]*S2+1;return pip(pt,grow(poly(p),1))}
const SA='fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
function outline(def,o={}){const[O,D,Fl]=parse(def);let s='';const st=O.concat(D).map(strokeD).join('');
 if(st)s+=`<path ${SA}${o.draw?' pathLength="1" class="ci-draw"':''} d="${st}"/>`;if(Fl.length)s+=`<path fill="currentColor" d="${Fl.map(p=>fillD(p)).join('')}"/>`;return s}
function solid(def){const[O,D,Fl]=parse(def),gs=O.filter(p=>CLOSED[p.t]).map(p=>({p,d:fillD(p,1)})),op=O.filter(p=>!CLOSED[p.t]),ld=[],lf=[];
 const find=pt=>{for(let i=gs.length-1;i>=0;i--)if(inside(pt,gs[i].p))return gs[i]};
 D.forEach(q=>{const g=find(rep(q));g?g.d+=ringD(q):ld.push(q)});Fl.forEach(q=>{const g=find(rep(q));g?g.d+=fillD(q):lf.push(q)});
 let s=gs.map(g=>`<path fill="currentColor" fill-rule="evenodd" d="${g.d}"/>`).join('');const st=op.concat(ld).map(strokeD).join('');
 if(st)s+=`<path ${SA} d="${st}"/>`;if(lf.length)s+=`<path fill="currentColor" d="${lf.map(p=>fillD(p)).join('')}"/>`;return s}
/* Pixel: 16×16, 1 px, escada de pixels */
const cc=v=>(v-2)*.75,ix=v=>{const c=cc(v);return c<7.5?Math.floor(c+.5):c>7.5?Math.ceil(c-.5):8};
function bitmap(ic){const g=[...Array(16)].map(()=>Array(16).fill(0));if(ic.px){ic.px.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='#')g[y][x]=1}));return g}
 const set=(x,y)=>{if(x>=0&&x<16&&y>=0&&y<16)g[y][x]=1};
 const ln=(x0,y0,x1,y1)=>{let dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1,e=dx+dy;for(let n=0;n<64;n++){set(x0,y0);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx}if(e2<=dx){e+=dx;y0+=sy}}};
 const L=(a,b)=>ln(ix(a[0]),ix(a[1]),ix(b[0]),ix(b[1]));
 const ring=(cx,cy,r,a0,a1)=>{const C=cc(cx),Cy=cc(cy),R=r*.75;for(let y=0;y<16;y++)for(let x=0;x<16;x++){const d=Math.hypot(x-C,y-Cy);if(Math.abs(d-R)>=.5)continue;if(a0!=null){let an=Math.atan2(y-Cy,x-C)*180/Math.PI;while(an<a0)an+=360;if(an>a1)continue}set(x,y)}};
 const[O,D,Fl]=parse(ic.d);
 O.concat(D).forEach(p=>{const a=p.a;if(p.t==='c')return ring(a[0],a[1],a[2]);if(p.t==='a')return ring(...a);
  if(p.t==='t'){const R=a[2]*S2;ring(a[0],a[1],R,135,405);L([a[0]-a[2],a[1]+a[2]],[a[0],a[1]+2*a[2]]);L([a[0]+a[2],a[1]+a[2]],[a[0],a[1]+2*a[2]]);return}
  if(p.t==='x'||p.t==='+')return segs(p).forEach(s=>L(s[0],s[1]));const q=poly(p);for(let i=0;i<q.length-1;i++)L(q[i],q[i+1]);if(CLOSED[p.t])L(q[q.length-1],q[0])});
 Fl.forEach(p=>{const a=p.a;if(p.t==='r'){const x0=cc(a[0])+.25,x1=cc(a[0]+a[2])-.25,y0=cc(a[1])+.25,y1=cc(a[1]+a[3])-.25;let xs=[],ys=[];for(let i=0;i<16;i++){if(i>=x0&&i<=x1)xs.push(i);if(i>=y0&&i<=y1)ys.push(i)}
   if(!xs.length)xs=[ix(a[0]+a[2]/2)];if(!ys.length)ys=[ix(a[1]+a[3]/2)];ys.forEach(y=>xs.forEach(x=>set(x,y)));return}
  if(p.t==='c'){const C=cc(a[0]),Cy=cc(a[1]),R=a[2]*.75;for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(Math.hypot(x-C,y-Cy)<=R)set(x,y);return}
  const q=poly(p);for(let y=0;y<16;y++)for(let x=0;x<16;x++)if(pip([x/.75+2,y/.75+2],q))set(x,y);for(let i=0;i<q.length;i++)L(q[i],q[(i+1)%q.length])});return g}
const PXN=ic=>{const P=G.PX;return P&&ic.only!=='pixel'?P.forCI(ic.n):null};
function pixel(ic){const pn=PXN(ic);if(pn)return G.PX.inner(pn);const g=bitmap(ic);let d='';g.forEach((r,y)=>{let x=0;while(x<16){if(r[x]){let s=x;while(x<16&&r[x])x++;d+=`M${s} ${y}h${x-s}v1h-${x-s}z`}else x++}});return`<path fill="currentColor" shape-rendering="crispEdges" d="${d}"/>`}
const STY={contorno:'Contorno',solido:'Sólido',pixel:'Pixel'};
const byName=n=>ICONS.find(i=>i.n===n);
const LNN=ic=>{const L=G.LN;return L&&!ic.only?L.forCI(ic.n):null};
function inner(ic,st,o={}){if(typeof ic==='string')ic=byName(ic);if(st==='pixel'||ic.only==='pixel')return pixel(ic);if(st!=='solido'&&!o.draw){const ln=LNN(ic);if(ln)return G.LN.inner(ln)}const def=o.size16&&ic.m?ic.m:ic.d;
 return st==='solido'?solid(ic.s&&!(o.size16&&ic.m)?ic.s:def):outline(def,o)}
const vb=(ic,st)=>(st==='pixel'||ic.only==='pixel')?(PXN(ic)?'0 0 28 28':'0 0 16 16'):'0 0 24 24';
function svg(ic,st,o={}){if(typeof ic==='string')ic=byName(ic);return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb(ic,st)}"${o.size?` width="${o.size}" height="${o.size}"`:''}${o.cls?` class="${o.cls}"`:''} aria-hidden="true" focusable="false">${inner(ic,st,o)}</svg>`}
function sprite(){let s='<svg xmlns="http://www.w3.org/2000/svg" style="display:none">';ICONS.forEach(ic=>{['contorno','solido','pixel'].forEach(st=>{if(ic.only&&ic.only!==st)return;
 s+=`<symbol id="ci-${ic.n}-${st}" viewBox="${vb(ic,st)}"${st==='pixel'?' shape-rendering="crispEdges"':''}>${inner(ic,st)}</symbol>`;if(ic.m&&st!=='pixel')s+=`<symbol id="ci-${ic.n}-${st}-16" viewBox="0 0 24 24">${inner(ic,st,{size16:1})}</symbol>`})});return s+'</svg>'}
G.CI={ICONS,CATS,STY,byName,inner,svg,sprite,bitmap,parse,outline,solid,pixel,vb,PXN,LNN};
})(typeof window!=='undefined'?window:globalThis);
