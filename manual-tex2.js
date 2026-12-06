/* CHOSING© — Manual v1.2: CRUZ, LINHA, loops em pontos, grão, foto desfocada, meia-tinta de foto, células numeradas, palavras caindo, lista em foco */
(function(){
const th=M.th,F=`font-family:'Helvetica Neue',Helvetica,Arial,sans-serif`;
const RM=matchMedia('(prefers-reduced-motion: reduce)');let printing=false;
addEventListener('beforeprint',()=>{printing=true;loops.forEach(l=>show(l,0))});addEventListener('afterprint',()=>{printing=false});
const svg=(w,h,body,st='')=>`<svg class="cs" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="${st}">${body}</svg>`;
/* fila de processamento pesado: só roda quando a peça chega perto da tela (ou ao exportar), um trabalho por vez */
const JQ=[],LZ=new Set();let jr=false;
const jio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting&&en.target.__run){jio.unobserve(en.target);en.target.__run()}}),{rootMargin:'1200px 0px'}):null;
M.q=(fn,el)=>new Promise(res=>{let st=0;const run=()=>{if(st)return;st=1;LZ.delete(run);JQ.push(async()=>{try{await fn()}catch(e){}res()});if(!jr)jrun()};if(el&&jio){el.__run=run;LZ.add(run);jio.observe(el)}else run()});
M.flush=()=>[...LZ].forEach(r=>r());
async function jrun(){jr=true;while(JQ.length){await new Promise(r=>setTimeout(r,40));await JQ.shift()()}jr=false}
M.svg=svg;
/* CRUZ: × em ponto-cruz, pontas retas */
M.xp=(g,cell,ink,o={})=>{const s=cell*(o.k??.7),m=(cell-s)/2,sw=o.sw??Math.max(1.4,cell*.15);let d='';g.forEach((r,j)=>r.forEach((on,i)=>{if(!on)return;const x=(i*cell+m).toFixed(1),y=(j*cell+m).toFixed(1);d+=`M${x} ${y}l${s} ${s}m0 -${s}l-${s} ${s}`}));return svg(g[0].length*cell,g.length*cell,`<path d="${d}" stroke="${ink}" stroke-width="${sw}" stroke-linecap="butt" fill="none"/>`,o.st||'')};
/* constelação: nós densos ligados por trilhas de × */
M.constel=(cols,rows,o={})=>{const r=M.rng(o.seed||17),N=o.nodes||14,g=M.grid(cols,rows,()=>0),set=(x,y)=>{x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<cols&&y<rows)g[y][x]=true};
const nodes=[];for(let k=0;k<N;k++){const a=r()*6.283,d=Math.sqrt(r())*.46;nodes.push([cols/2+Math.cos(a)*d*cols,rows/2+Math.sin(a)*d*rows*.92,1+Math.floor(r()*2.2)])}
nodes.forEach(([x,y,rad])=>{for(let j=-rad;j<=rad;j++)for(let i=-rad;i<=rad;i++)if(i*i+j*j<=rad*rad+.5)set(x+i,y+j)});
nodes.forEach((a,ia)=>{const near=nodes.map((b,ib)=>[Math.hypot(a[0]-b[0],a[1]-b[1]),ib]).sort((p,q)=>p[0]-q[0]).slice(1,1+(o.links||3));near.forEach(([d,ib])=>{const b=nodes[ib],n=Math.ceil(d);for(let t=0;t<=n;t++){if(r()<(o.drop??.3))continue;set(a[0]+(b[0]-a[0])*t/n,a[1]+(b[1]-a[1])*t/n)}})});
for(let k=0;k<(o.dust??cols*rows*.012);k++){const a=r()*6.283,d=Math.sqrt(r())*.4;set(cols/2+Math.cos(a)*d*cols,rows/2+Math.sin(a)*d*rows)}
return g};
/* figuras próprias em grade (ponto-cruz / célula) */
M.fig=(k,n=24)=>{const g=M.grid(n,n,()=>0),R=(x0,y0,x1,y1,f)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(!f||f(x,y))g[y]&&(g[y][x]=true)},B=(x0,y0,x1,y1)=>R(x0,y0,x1,y1,(x,y)=>x===x0||x===x1||y===y0||y===y1);
if(k==='chip'){B(6,6,17,17);B(9,9,14,14);for(let i=7;i<=16;i+=3){R(i,2,i,5);R(i,18,i,21);R(2,i,5,i);R(18,i,21,i)}}
else if(k==='server'){for(let s=0;s<3;s++){B(4,3+s*6,19,7+s*6);R(6,5+s*6,7,5+s*6);R(16,5+s*6,17,5+s*6)}R(11,21,12,22);R(6,22,17,22)}
else if(k==='term'){B(2,4,21,19);R(2,4,21,6);R(5,9,6,10);R(7,11,8,12);R(5,13,6,14);R(10,14,15,14)}
else if(k==='net'){[[4,4],[19,5],[12,11],[5,18],[18,19]].forEach(([x,y])=>R(x-1,y-1,x+1,y+1));[[4,4,12,11],[19,5,12,11],[5,18,12,11],[18,19,12,11],[4,4,19,5]].forEach(([a,b,c,d])=>{const m=Math.max(Math.abs(c-a),Math.abs(d-b));for(let t=0;t<=m;t+=1)R(Math.round(a+(c-a)*t/m),Math.round(b+(d-b)*t/m),Math.round(a+(c-a)*t/m),Math.round(b+(d-b)*t/m))})}
return g};
/* LINHA: isometria */
const C30=Math.cos(Math.PI/6),iso=(cx,cy,k)=>(x,y,z)=>[(cx+(x-y)*C30*k).toFixed(1),(cy+((x+y)*.5-z)*k).toFixed(1)];
M.wire=(w,h,o={})=>{const k=o.k||w*.62,cx=w/2,cy=o.cy||h*.36,p=iso(cx,cy,k),n=o.n||18,f=o.f||((x,y)=>.32*Math.exp(-((x+.22)**2+(y+.18)**2)/.018)+.2*Math.exp(-((x-.12)**2+(y-.05)**2)/.03)-.12*Math.exp(-((x+.02)**2+(y+.08)**2)/.012));let s='';
const L=o.layers??5,gap=o.gap||.09,m=o.m||26;for(let l=L;l>=1;l--){const z=-.06-l*gap;for(let j=0;j<m;j++)for(let i=0;i<m;i++){const x=-.5+(i+.5)/m,y=-.5+(j+.5)/m;if(l>1&&th(i,j)>.35+l*.08)continue;const [a,b]=p(x,y,z);s+=`<rect x="${a-1}" y="${b-1}" width="2" height="2"/>`}}
let ln='';for(let j=0;j<=n;j++){let d1='',d2='';for(let i=0;i<=n;i++){const u=-.5+i/n,v=-.5+j/n;const [a,b]=p(u,v,f(u,v)),[c,d]=p(v,u,f(v,u));d1+=(i?'L':'M')+a+' '+b;d2+=(i?'L':'M')+c+' '+d}ln+=`<path d="${d1}"/><path d="${d2}"/>`}
return svg(w,h,`<g fill="${o.dot||'#8C8C8C'}">${s}</g><g fill="none" stroke="${o.ink||'#FFFFFF'}" stroke-width="1">${ln}</g>`,o.st||'')};
/* globo em malha (ou em pontos) */
M.globe=(w,h,o={})=>{const R=o.R||Math.min(w,h)*.44,cx=o.cx||w/2,cy=o.cy||h/2,l0=(o.lon0??-43.17)*Math.PI/180,t=(o.tilt??-.38),ct=Math.cos(t),st=Math.sin(t);
const P=(la,lo)=>{la*=Math.PI/180;lo=lo*Math.PI/180-l0;const x=Math.cos(la)*Math.sin(lo),y=Math.sin(la),z=Math.cos(la)*Math.cos(lo);const y2=y*ct-z*st,z2=y*st+z*ct;return [cx+R*x,cy-R*y2,z2]};let s='',d='';
if(o.dots){for(let la=-80;la<=80;la+=o.step||10){const n=Math.max(6,Math.round(36*Math.cos(la*Math.PI/180)));for(let i=0;i<n;i++){const [x,y,z]=P(la,i*360/n);if(z<=0)continue;const r=(.6+z*1.1)*(o.ds||1);s+=`<rect x="${(x-r).toFixed(1)}" y="${(y-r).toFixed(1)}" width="${(2*r).toFixed(1)}" height="${(2*r).toFixed(1)}"/>`}}
d=`<g fill="${o.ink||'#F5F5F3'}">${s}</g>`}else{let ln='';const curve=(pts)=>{let seg='';pts.forEach(([x,y,z],i)=>{seg+=(z>0?(seg&&pts[i-1]&&pts[i-1][2]>0?'L':'M'):'')+(z>0?x.toFixed(1)+' '+y.toFixed(1):'')});ln+=`<path d="${seg}"/>`};
for(let la=-60;la<=60;la+=20)curve(Array.from({length:121},(_,i)=>P(la,i*3)));for(let lo=0;lo<360;lo+=20)curve(Array.from({length:61},(_,i)=>P(-90+i*3,lo)));
d=`<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${o.ink||'#8C8C8C'}"/><g fill="none" stroke="${o.ink||'#8C8C8C'}" stroke-width="1">${ln}</g>`}
const rn=M.rng(o.seed||4);for(let k=0;k<(o.nodes??0);k++){const [x,y,z]=P(rn()*120-60,rn()*360);if(z<.15)continue;d+=`<rect x="${x-3}" y="${y-3}" width="6" height="6" fill="#F5F5F3"/>`;if(k%2===0)d+=`<text x="${x+9}" y="${y+4}" fill="#F5F5F3" style="${F};font-weight:500;font-size:11px;letter-spacing:.06em">{0,1}</text>`}
if(o.rio!==false){const [x,y,z]=P(-22.9068,-43.1729);if(z>0){d+=`<rect x="${x-5}" y="${y-5}" width="10" height="10" fill="#FFFFFF"/>`;if(o.rioLab!==false)d+=`<text x="${x+14}" y="${y+4}" fill="#FFFFFF" style="${F};font-weight:500;font-size:11px;letter-spacing:.06em">RIO DE JANEIRO · 22.9068° S, 43.1729° W</text>`}}
return svg(w,h,d,o.st||'')};
/* axonometria explodida */
M.axo=(w,h,layers,o={})=>{const k=o.k||w*.34,cx=o.cx||w*.36,top=o.top||h*.16,gap=o.gap||.62,p=iso(cx,top,k),lx=o.lx||w*.66,F2=`${F};font-weight:500;font-size:11px;letter-spacing:.06em`;let s='';
const poly=(pts,fill='#000')=>`<path d="M${pts.map(q=>q.join(' ')).join('L')}Z" fill="${fill}"/>`;
const box=(x0,y0,x1,y1,z0,z1)=>{const A=p(x0,y0,z1),Bp=p(x1,y0,z1),Cp=p(x1,y1,z1),D=p(x0,y1,z1),B0=p(x1,y0,z0),C0=p(x1,y1,z0),D0=p(x0,y1,z0);return poly([Bp,B0,C0,Cp])+poly([D,Cp,C0,D0])+poly([A,Bp,Cp,D])};
const n=layers.length;for(let i=n-1;i>=0;i--){const z=-i*gap,L=layers[i];s+=box(-.5,-.5,.5,.5,z-.04,z);
if(L.k==='grid'){for(let q=1;q<6;q++){const a=-.5+q/6;s+=`<path d="M${p(a,-.5,z).join(' ')}L${p(a,.5,z).join(' ')}M${p(-.5,a,z).join(' ')}L${p(.5,a,z).join(' ')}" fill="none"/>`}}
if(L.k==='people')[[-.3,-.3],[-.3,.05],[.05,-.3],[.05,.05],[.3,-.12]].forEach(([x,y])=>{s+=box(x-.06,y-.06,x+.06,y+.06,z,z+.16)});
if(L.k==='boxes')[[-.35,-.35,-.05,.1],[.0,-.35,.35,-.12],[.0,-.04,.35,.35],[-.35,.18,-.08,.35]].forEach(([a,b,c,d])=>{s+=box(a,b,c,d,z,z+.05)});
if(L.k==='rows')[-.3,-.05,.2].forEach(y=>{s+=box(-.38,y,.38,y+.14,z,z+.1)});
if(L.k==='nodes'){const N=[[-.32,-.3],[.28,-.34],[0,0],[-.3,.3],[.32,.26],[.05,-.38]];[[0,2],[1,2],[3,2],[4,2],[0,5],[5,1],[3,4]].forEach(([a,b])=>{s+=`<path d="M${p(N[a][0],N[a][1],z).join(' ')}L${p(N[b][0],N[b][1],z).join(' ')}" fill="none"/>`});N.forEach(([x,y])=>{const [a,b]=p(x,y,z);s+=`<rect x="${a-3}" y="${b-3}" width="6" height="6" fill="#FFFFFF" stroke="none"/>`})}
const [ax,ay]=p(.5,0,z).map(Number),[ex,ey]=[ax-k*.18,ay-k*.06];s+=`<path d="M${ex} ${ey}H${lx}" fill="none" stroke="#8C8C8C"/><rect x="${ex-3}" y="${ey-3}" width="6" height="6" fill="#FFFFFF" stroke="none"/><text x="${lx+10}" y="${ey+4}" fill="#FFFFFF" stroke="none" style="${F2}">${L.t}</text>`;if(L.s)s+=`<text x="${lx+10}" y="${ey+20}" fill="#8C8C8C" stroke="none" style="${F2}">${L.s}</text>`}
let dash='';[[-.5,.5],[.5,-.5],[.5,.5]].forEach(([x,y])=>{dash+=`M${p(x,y,0).join(' ')}L${p(x,y,-(n-1)*gap-.04).join(' ')}`});
return svg(w,h,`<path d="${dash}" stroke="#8C8C8C" stroke-dasharray="3 5" fill="none"/><g stroke="${o.ink||'#FFFFFF'}" stroke-width="1" stroke-linejoin="miter">${s}</g>`,o.st||'')};
/* loops em pontos: 12 quadros a 12 fps (steps) — na tela roda; no PDF e com reduzir movimento, quadro parado */
const ICS=['globo','buscar','configuracoes','play','download','link'];
const GEN={
globe:(i,N,S)=>M.globe(S,S,{R:S*.42,dots:true,lon0:-43.17-60+i*360/N,tilt:-.35,rioLab:false,step:9,ds:S/420}),
orbit:(i,N,S)=>{const c=S/2,R=S*.36,u=Math.max(2,Math.round(S/80));let h=`<div style="position:relative;width:${S}px;height:${S}px">${M.ht(S,S,u*4,(a,b)=>Math.abs(Math.hypot(a-.5,b-.5)-.36)<.006?1:0,'#262626',{st:'position:absolute;inset:0',cut:.5})}<i class="lg lg-s" style="position:absolute;left:${c-S*.11}px;top:${c-S*.11}px;width:${S*.22}px;height:${S*.22}px;color:#F5F5F3"></i>`;
ICS.forEach((n,k)=>{const a=(k/ICS.length+i/N/ICS.length)*6.2832-1.5708,px=28*Math.max(1,Math.round(S*.12/28)),x=Math.round((c+Math.cos(a)*R-px/2)/u)*u,y=Math.round((c+Math.sin(a)*R-px/2)/u)*u;h+=`<span style="position:absolute;left:${x}px;top:${y}px;color:#F5F5F3">${M.ic(n,'pixel',px)}</span>`});return h+'</div>'},
kb:(i,N,S)=>{const rows=[10,9,7],u=S/12,k=u*.78;let s='';const seq=[[0,2],[1,5],[0,8],[1,1],[0,7],[2,5],[1,4],[2,2],[0,3],[1,7],[2,0],[0,5]];const [pr,pc]=seq[i%seq.length];
rows.forEach((n,r)=>{const off=(12-n)*u/2;for(let c=0;c<n;c++){const x=off+c*u,y=S*.32+r*u*1.1,on=r===pr&&c===pc;for(let b=0;b<3;b++)for(let a=0;a<3;a++){const rr=on?k/6.4:k/14;s+=`<rect x="${(x+k/6+a*k/3-rr).toFixed(1)}" y="${(y+k/6+b*k/3-rr).toFixed(1)}" width="${(2*rr).toFixed(1)}" height="${(2*rr).toFixed(1)}"/>`}}});
const bw=S*.62,bx=(S-bw)/2;s+=`<rect x="${bx}" y="${S*.32+3.3*u*1.1}" width="${bw*(((i%seq.length)+1)/seq.length)}" height="${u*.32}"/>`;return svg(S,S,`<g fill="#F5F5F3">${s}</g>`)},
c:(i,N,S,sheet)=>{if(!sheet)return '';const f=Math.round(i*149/N)%149,n=30,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d');x.drawImage(sheet,(f%13)*200,Math.floor(f/13)*200,200,200,0,0,n,n);const d=x.getImageData(0,0,n,n).data,st=S/n;let s='';
const g=[];for(let j=0;j<n;j++){g[j]=[];for(let q=0;q<n;q++){const k=(j*n+q)*4;let t=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255;t=Math.max(0,(t-.08)/.92);g[j][q]=t>=.12&&Math.min(1,t*1.5)>th(q,j)}}const cs=Math.max(1,Math.floor(S/n));return svg(cs*n,cs*n,`<path fill="#F5F5F3" shape-rendering="crispEdges" d="${M.cellPath(g,cs)}"/>`)}};
M.lp=(kind,S,o={})=>`<div class="lp" data-lp="${kind},${S},${o.n||12}" style="width:${S}px;height:${S}px;${o.st||''}"></div>`;
M.lpk=(kind,S,i,o={})=>`<div class="lpk" data-lpk="${kind},${S},${i},${o.n||12}" style="width:${S}px;height:${S}px;${o.st||''}"></div>`;
/* quadros SVG puros viram <img> (mesmo vetor, bem menos nós no DOM) */
const asImg=h=>{if(typeof h!=='string'||h.slice(0,4)!=='<svg')return h;const m=h.match(/^<svg class="cs" width="([\d.]+)" height="([\d.]+)"/);if(!m)return h;return `<img class="cs" alt="" decoding="async" width="${m[1]}" height="${m[2]}" src="data:image/svg+xml,${encodeURIComponent(h.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '))}">`};
const loops=[];const show=(l,f)=>{if(l.cur===f&&l.init)return;l.init=1;l.cur=f;l.fr.forEach((e,k)=>e.style.visibility=k===f?'visible':'hidden')};
let sheet=null;const sheetP=new Promise(res=>{const i=new Image();i.onload=()=>{sheet=i;res()};i.onerror=res;i.src='assets/c-anim-sheet.png'});
setInterval(()=>{if(printing||RM.matches){loops.forEach(l=>show(l,0));return}loops.forEach(l=>{if(l.vis)show(l,(l.cur+1)%l.fr.length)})},1000/12);
const vio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{const l=loops.find(q=>q.el===en.target);if(l)l.vis=en.isIntersecting})):null;
/* grão (mesma granulação da fotografia: ±12/255) */
const grain=(()=>{const c=document.createElement('canvas');c.width=c.height=160;const x=c.getContext('2d'),d=x.createImageData(160,160),r=M.rng(21);for(let k=0;k<d.data.length;k+=4){const v=r(),g=v<.09?212:v>.93?255:245;d.data[k]=d.data[k+1]=g;d.data[k+2]=g===245?243:g===212?210:255;d.data[k+3]=255}x.putImageData(d,0,0);return c.toDataURL()})();
document.documentElement.style.setProperty('--grain',`url(${grain})`);
const load=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
const cover=(x,im,W,H)=>{const r=Math.max(W/im.width,H/im.height),sw=W/r,sh=H/r;x.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,0,0,W,H)};
/* foto desfocada (blur 40 px) + grão, em P&B */
M.bl=(src,w,h,o={})=>`<img class="ph" data-bl="${w},${h},${o.b||40}" data-src="${src}" alt="${o.alt||''}" style="${o.st||''}">`;
async function blur(img){const [w,h,b]=img.dataset.bl.split(',').map(Number),Q=1.5;try{const im=await load(img.dataset.src);const c=document.createElement('canvas');c.width=w*Q;c.height=h*Q;const x=c.getContext('2d');const sm=document.createElement('canvas');sm.width=Math.max(4,Math.round(w/b*2.2));sm.height=Math.max(4,Math.round(h/b*2.2));const sx=sm.getContext('2d');sx.imageSmoothingQuality='high';cover(sx,im,sm.width,sm.height);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(sm,0,0,c.width,c.height);const id=x.getImageData(0,0,c.width,c.height),d=id.data,r=M.rng(9);
for(let k=0;k<d.length;k+=4){let t=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255;t=Math.min(1,Math.max(0,(t-.5)*1.15+.5))*.75;let v=10+t*222+(r()-.5)*24;v=Math.max(10,Math.min(232,v));d[k]=d[k+1]=d[k+2]=v}x.putImageData(id,0,0);img.src=c.toDataURL('image/jpeg',.86);c.width=c.height=sm.width=sm.height=0}catch(e){img.src=img.dataset.src}}
/* meia-tinta de foto, com bordas dissolvendo (Bayer) */
M.hti=(src,w,h,step,o={})=>`<span class="hti" data-hti="${src}|${w}|${h}|${step}|${o.ink||'#000000'}|${o.edge??.16}|${o.c??1.35}" style="display:block;width:${w}px;height:${h}px;${o.st||''}"></span>`;
async function hti(el){const [src,w,h,step,ink,edge,con]=el.dataset.hti.split('|');const W=+w,H=+h,s=+step,cols=Math.floor(W/s),rows=Math.floor(H/s);try{const im=await load(src);const c=document.createElement('canvas');c.width=cols;c.height=rows;const x=c.getContext('2d');cover(x,im,cols,rows);const d=x.getImageData(0,0,cols,rows).data,dark=M.lum(ink)<.5,E=+edge;
el.innerHTML=M.ht(cols*s,rows*s,s,(u,v,i,j)=>{const k=(j*cols+i)*4;let t=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255;t=Math.min(1,Math.max(0,(t-.5)*(+con)+.5));t=dark?1-t:t;if(E>0){const e=Math.min(u,v,1-u,1-v)/E;if(e<1&&e<th(i,j))return 0}return t},ink,{max:.96,min:.6,cut:.08})}catch(e){}}
/* células numeradas (campo minado) — a célula sob o cursor acende em #262626 */
M.nc=(w,h,cell,o={})=>{const cols=Math.floor(w/cell),rows=Math.floor(h/cell),g=M.disG(cols,rows,o.side||'br',{solid:o.solid??.35,band:o.band??.5,seed:o.seed||23,jag:.1,stray:.05});let num='';
for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){if(g[y][x])continue;let n=0;for(let j=-1;j<=1;j++)for(let i=-1;i<=1;i++)if((i||j)&&g[y+j]&&g[y+j][x+i])n++;if(n>=1&&n<=3&&(x+y*3)%4)num+=`<text x="${x*cell+cell/2}" y="${y*cell+cell/2+3.5}">${n}</text>`}
return `<svg class="cs nc" data-nc="${cell}" width="${cols*cell}" height="${rows*cell}" viewBox="0 0 ${cols*cell} ${rows*cell}" style="${o.st||''}"><rect width="100%" height="100%" fill="${o.bg||'#F5F5F3'}"/><path fill="${o.ink||'#000000'}" shape-rendering="crispEdges" d="${M.cellPath(g,cell)}"/><rect class="nc-h" width="${cell}" height="${cell}" fill="#262626" x="${o.hx??-99}" y="${o.hy??-99}"/><g fill="#262626" text-anchor="middle" style="${F};font-size:10px">${num}</g></svg>`};
/* palavras em blocos: posição final fixa; na tela, caem ao entrar */
M.words=(items,o={})=>`<div class="wds" data-fall style="position:relative;width:${o.w}px;height:${o.h}px;${o.st||''}">${items.map(([t,x,y,r,fs])=>`<span class="wd" style="left:${x}px;top:${y}px;transform:rotate(${r}deg);font-size:${fs||o.fs||64}px;${o.ws||''}">${t}</span>`).join('')}</div>`;
/* lista em foco */
M.fl=(items,on,o={})=>{const dk=o.dark!==false,P=dk?['#F5F5F3','#8C8C8C','#262626','#111111']:['#000000','#8C8C8C','#D4D4D2','#F5F5F3'];return `<ul class="fl" data-fl="${dk?1:0}" data-on="${on}" style="font:400 ${o.fs||56}px/1.08 var(--f);letter-spacing:-.03em;${o.st||''}">${items.map((t,i)=>`<li style="color:${P[Math.min(3,Math.abs(i-on))]};padding-left:${Math.round(Math.abs(i-on)*(o.ind??0))}px">${t}</li>`).join('')}</ul>`};
M.hooks.unshift(root=>{
root.querySelectorAll('.lp').forEach(el=>{const [k,S,N]=el.dataset.lp.split(',');const l={el,cur:0,fr:[]};const fill=()=>{el.innerHTML=Array.from({length:+N},(_,i)=>`<div class="lpf">${asImg(GEN[k](i,+N,+S,sheet))}</div>`).join('');l.fr=[...el.children];show(l,0)};if(k==='c')sheetP.then(fill);else fill();loops.push(l);vio&&vio.observe(el)});
root.querySelectorAll('.lpk').forEach(el=>{const [k,S,i,N]=el.dataset.lpk.split(',');const f=()=>el.innerHTML=asImg(GEN[k](+i,+N,+S,sheet));if(k==='c')sheetP.then(f);else f()});
root.querySelectorAll('svg.nc').forEach(s=>{const c=+s.dataset.nc,h=s.querySelector('.nc-h');s.addEventListener('mousemove',e=>{const b=s.getBoundingClientRect(),z=b.width/s.width.baseVal.value;h.setAttribute('x',Math.floor((e.clientX-b.left)/z/c)*c);h.setAttribute('y',Math.floor((e.clientY-b.top)/z/c)*c)});s.addEventListener('mouseleave',()=>h.setAttribute('x',-99))});
if(!RM.matches&&'IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting||printing)return;io.unobserve(en.target);[...en.target.children].forEach((w,i)=>w.animate([{transform:`translateY(-${en.target.offsetHeight+200}px) rotate(0deg)`},{transform:w.style.transform}],{duration:900,delay:i*110,easing:'cubic-bezier(.3,1.35,.5,1)',fill:'backwards'}))}),{threshold:.4});root.querySelectorAll('[data-fall]').forEach(e=>io.observe(e))}
const fls=[...root.querySelectorAll('ul[data-fl]')];if(fls.length)setInterval(()=>{if(printing||RM.matches)return;fls.forEach(u=>{const li=[...u.children],dk=u.dataset.fl==='1',P=dk?['#F5F5F3','#8C8C8C','#262626','#111111']:['#000000','#8C8C8C','#D4D4D2','#F5F5F3'];u._o=((u._o??+u.dataset.on)+1)%li.length;li.forEach((e,i)=>e.style.color=P[Math.min(3,Math.abs(i-u._o))])})},1400);
/* SVGs estáticos muito pesados (meia-tinta, pontos) viram <img> com o mesmo vetor */
root.querySelectorAll('svg.cs:not(.nc)').forEach(s=>{if(s.closest('.lpf,.lpk'))return;if(s.getElementsByTagName('*').length<400)return;const h=s.outerHTML;if(/currentColor|<use|<text|<foreignObject|<image/i.test(h))return;const i=document.createElement('img');i.alt='';i.decoding='async';i.className=s.getAttribute('class')||'';const st=s.getAttribute('style');if(st)i.setAttribute('style',st);['width','height'].forEach(k=>{const v=s.getAttribute(k);if(v)i.setAttribute(k,v)});i.src='data:image/svg+xml,'+encodeURIComponent(h.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" '));s.replaceWith(i)});
const jobs=[...root.querySelectorAll('img[data-bl]')].map(i=>M.q(()=>blur(i),i)).concat([...root.querySelectorAll('[data-hti]')].map(e=>M.q(()=>hti(e),e)),sheetP);return jobs});
})();
