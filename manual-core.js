/* CHOSING© — Manual de Marca: núcleo (helpers, montagem, texturas, foto, impressão) */
(function(){
const R={v:2353/372,w:954/149,d:1503/149,m:1590/149,s:1};
const M=window.M={slides:[],R};
M.CH='CHOSING<sup class="c">©</sup>';
M.cc='<i class="cc"></i>';
M.sep='<i class="sep"></i>';
M.V=(t='a validar com a CHOSING')=>`<span class="val">[${t}]</span>`;
M.L=(k,h,st='')=>`<i class="lg lg-${k}" style="width:${(h*R[k]).toFixed(1)}px;height:${h}px;${st}"></i>`;
M.LW=(k,w,st='')=>`<i class="lg lg-${k}" style="width:${w}px;height:${(w/R[k]).toFixed(1)}px;${st}"></i>`;
M.LK=(t,h,st='',x='')=>`<span class="lk ${x}" style="font-size:${h}px;${st}"><i class="lg lg-w"></i><span class="lk__t">${t}</span></span>`;
M.lock=(k,h,st='')=>k==='a'?M.LK('ACADEMY',h,st):M.L(k,h,st);
M.dz=(w,h,cell,mode,a,b,ink='#F5F5F3',st='')=>`<div class="dz" data-dz="${w},${h},${cell},${mode},${a},${b},${ink}" style="width:${w}px;height:${h}px;${st}"></div>`;
M.pc=(px,f=-1,st='')=>`<div class="pc${f<0?' spin':''}" data-f="${f<0?0:f}" style="width:${px}px;height:${px}px;${st}"></div>`;
M.ic=(n,set,px=64)=>`<svg class="ic" style="width:${px}px;height:${px}px" aria-hidden="true"><use href="assets/icons/chosing-icons.svg#ci-${n}-${set}"></use></svg>`;
M.hd=(l,t,cls='t3')=>`<div class="hd"><p class="lbl">${l}</p>${t?`<h2 class="${cls}">${t}</h2>`:''}</div>`;
M.add=(t,cls,h,o={})=>M.slides.push(Object.assign({t,cls,h},o));
M.VER='V1.2 / ©2026';
M.chap=(n,title,items)=>M.add(title,'dk dgk',`<div class="pd" style="grid-template-rows:minmax(0,1fr) auto"><div class="fx" style="justify-content:flex-end;align-items:flex-start"><ul class="col rows chl" style="width:520px;gap:0">${items.map(i=>`<li class="sm cg" style="padding:14px 0">${i}</li>`).join('')}</ul></div><h1 class="t0 t0-fit" style="color:#F5F5F3">${title}${M.cc}</h1></div>`,{ch:+n});
const pad=n=>String(n).padStart(2,'0');
/* Bayer 8×8 */
const B=[[0,32,8,40,2,34,10,42],[48,16,56,24,50,18,58,26],[12,44,4,36,14,46,6,38],[60,28,52,20,62,30,54,22],[3,35,11,43,1,33,9,41],[51,19,59,27,49,17,57,25],[15,47,7,39,13,45,5,37],[63,31,55,23,61,29,53,21]];
M.B=B;
const th=(x,y)=>(B[y&7][x&7]+.5)/64;
function hexRgb(h){h=h.replace('#','');if(h.length===3)h=h.split('').map(c=>c+c).join('');return [0,2,4].map(i=>parseInt(h.substr(i,2),16))}
function dither(el){const [w,h,cell,mode,a,b,ink]=el.dataset.dz.split(',');const W=+w,H=+h,C=+cell,A=+a,Bv=+b;const cols=Math.ceil(W/C),rows=Math.ceil(H/C);const c=document.createElement('canvas');c.width=cols;c.height=rows;const x=c.getContext('2d');const id=x.createImageData(cols,rows);const [r,g,bb]=hexRgb(ink);
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let t;const u=(i+.5)/cols,v=(j+.5)/rows;
if(mode==='x')t=u;else if(mode==='y')t=v;else if(mode==='d')t=(u+v)/2;else if(mode==='r'){t=Math.min(1,Math.hypot(u-.5,v-.5)/.7071)}else t=0;
const val=mode==='f'?A:A+(Bv-A)*t;if(val>th(i,j)){const k=(j*cols+i)*4;id.data[k]=r;id.data[k+1]=g;id.data[k+2]=bb;id.data[k+3]=255}}
const gg=[];for(let j=0;j<rows;j++){gg[j]=[];for(let i=0;i<cols;i++)gg[j][i]=id.data[(j*cols+i)*4+3]>0}
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${cols*C}" height="${rows*C}" shape-rendering="crispEdges"><path fill="${ink}" d="${M.cellPath(gg,C)}"/></svg>`;el.style.backgroundImage=`url("data:image/svg+xml,${encodeURIComponent(svg)}")`;el.style.backgroundSize=`${cols*C}px ${rows*C}px`}
/* foto: P&B, preto 10/255, branco 232/255, mesmo grão (processado em canvas, sem filtro CSS) */
function loadImg(src){return new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src})}
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
async function photo(img){const src=img.dataset.ph,mode=img.dataset.mode||'';try{const im=await loadImg(src);const s=Math.min(1,1500/Math.max(im.width,im.height));const w=Math.round(im.width*s),h=Math.round(im.height*s);const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(im,0,0,w,h);const id=x.getImageData(0,0,w,h),d=id.data;seed=11;
const gain=mode==='dark'?.62:1;
for(let k=0;k<d.length;k+=4){let t=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255;t=Math.min(1,Math.max(0,(t-.5)*1.28+.5))*gain;let o=10+t*222+(rnd()-.5)*24;o=Math.max(10,Math.min(232,o));d[k]=d[k+1]=d[k+2]=o}
x.putImageData(id,0,0);img.src=c.toDataURL('image/jpeg',.9);c.width=c.height=0}catch(e){img.src=src}}
/* imagem "entrando em resolução": 1 bit, Bayer, célula inteira */
async function pix(img){const [cell,w,h]=img.dataset.px.split(',').map(Number);try{const im=await loadImg(img.dataset.src);const cols=Math.ceil(w/cell),rows=Math.ceil(h/cell);const c=document.createElement('canvas');c.width=cols;c.height=rows;const x=c.getContext('2d');const r=Math.max(cols/im.width,rows/im.height),sw=cols/r,sh=rows/r;x.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,0,0,cols,rows);const id=x.getImageData(0,0,cols,rows),d=id.data;
const g=[];for(let j=0;j<rows;j++){g[j]=[];for(let i=0;i<cols;i++){const k=(j*cols+i)*4;let t=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255;t=Math.min(1,Math.max(0,(t-.5)*1.3+.5));g[j][i]=t>th(i,j)}}
img.src='data:image/svg+xml,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${cols*cell}" height="${rows*cell}" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#000"/><path fill="#F5F5F3" d="${M.cellPath(g,cell)}"/></svg>`);img.style.width=cols*cell+'px';img.style.height=rows*cell+'px';c.width=c.height=0}catch(e){img.src=img.dataset.src}}
/* logo em matriz de LED */
async function led(cv){const [w,h,cell]=cv.dataset.led.split(',').map(Number);cv.width=w*2;cv.height=h*2;cv.style.width=w+'px';cv.style.height=h+'px';const x=cv.getContext('2d');x.scale(2,2);try{const im=await loadImg('assets/brand/chosing-logo-vetor.png');const cols=Math.floor(w/cell),rows=Math.floor(h/cell);const o=document.createElement('canvas');o.width=cols;o.height=rows;const ox=o.getContext('2d');const lw=cols-2,lh=lw*372/2353;ox.drawImage(im,1,(rows-lh)/2,lw,lh);const d=ox.getImageData(0,0,cols,rows).data;
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){x.fillStyle=d[(j*cols+i)*4+3]>110?'#F5F5F3':'#262626';x.fillRect(i*cell,j*cell,cell-1,cell-1)}}catch(e){}}
/* contraste WCAG */
const lum=h=>{const c=hexRgb(h).map(v=>{v/=255;return v<=.03928?v/12.92:Math.pow((v+.055)/1.055,2.4)});return .2126*c[0]+.7152*c[1]+.0722*c[2]};
M.cr=(a,b)=>{const A=lum(a),Bl=lum(b);return (Math.max(A,Bl)+.05)/(Math.min(A,Bl)+.05)};
function contrast(el){const [f,b]=el.dataset.cr.split(',');const r=M.cr(f,b);const v=r>=7?'AAA':r>=4.5?'AA':r>=3?'AA · só texto grande':'Só fios e decoração';el.querySelector('.cr-r').textContent=r.toFixed(2).replace('.',',')+':1';el.querySelector('.cr-v').textContent=v}
/* C pixelado: quadro do sprite do loader → 1 bit Bayer 8×8, células quadradas (papel sobre preto), como em intro-c.js */
let sheet=null;const sheetP=loadImg('assets/c-anim-sheet.png').then(i=>{sheet=i}).catch(()=>{});
const sc=document.createElement('canvas'),sx=sc.getContext('2d',{willReadFrequently:true});
function setF(el,f){f=((f%149)+149)%149;if(!sheet||el._f===f)return;el._f=f;let cv=el._cv;const S=parseFloat(el.style.width)||200;
if(!cv){cv=el._cv=document.createElement('canvas');cv.width=cv.height=Math.round(S*2);cv.style.cssText='display:block;width:100%;height:100%';el.appendChild(cv)}
const n=Math.max(16,Math.min(32,Math.round(S/8)));sc.width=sc.height=n;sx.clearRect(0,0,n,n);sx.drawImage(sheet,(f%13)*200,Math.floor(f/13)*200,200,200,0,0,n,n);const d=sx.getImageData(0,0,n,n).data;
const x=cv.getContext('2d'),W=cv.width,cs=W/n,g=Math.max(1,Math.round(cs*.08));x.fillStyle='#000';x.fillRect(0,0,W,W);x.fillStyle='#F5F5F3';
for(let j=0;j<n;j++)for(let i=0;i<n;i++){const k=(j*n+i)*4;let t=(.299*d[k]+.587*d[k+1]+.114*d[k+2])/255;t=Math.max(0,(t-.1)/.9);if(t<.04)continue;t=Math.min(1,t*1.6);if(t>th(i,j))x.fillRect(Math.round(i*cs),Math.round(j*cs),Math.round(cs)-g,Math.round(cs)-g)}}
let spin=[],raf=0,printing=false;const RM=matchMedia('(prefers-reduced-motion: reduce)');
/* só gira o C que está na tela */
const sio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(en=>{en.target._vis=en.isIntersecting}),{rootMargin:'200px 0px'}):null;
function loop(t){if(!printing&&!RM.matches){const f=Math.floor(t/33.333);spin.forEach(e=>{if(!sio||e._vis)setF(e,f)})}raf=requestAnimationFrame(loop)}
function freeze(on){printing=on;if(on)spin.forEach(e=>{e._f=-1;setF(e,0)});document.querySelectorAll('video').forEach(v=>{if(on)v.pause()})}
addEventListener('beforeprint',()=>freeze(true));addEventListener('afterprint',()=>freeze(false));
function fit(){const w=document.documentElement.clientWidth||innerWidth;if(!w)return;document.documentElement.style.setProperty('--z',Math.max(.05,Math.min(1,(w-48)/1920)))}
M.build=function(root){const N=M.slides.length,pg={};M.slides.forEach((s,i)=>{if(s.ch)pg[s.ch]=i+1});
root.innerHTML=M.slides.map((s,i)=>{let h=s.h.replace(/\{\{pg:(\d+)\}\}/g,(_,n)=>pad(pg[n]||0));return `<section class="slide ${s.cls}" data-screen-label="${pad(i+1)} ${s.t.replace(/<[^>]+>/g,'')}">${h}${s.nofoot?'':`<div class="ft"><span>#chosingdept</span><span>CHOSING© // MANUAL DE MARCA · ${M.VER}</span><span>${pad(i+1)} / ${pad(N)}</span></div>`}</section>`}).join('');
root.querySelectorAll('[data-dz]').forEach(dither);
/* sem rótulo de seção ("01 // Essência") nos slides */
root.querySelectorAll('p.lbl').forEach(function(p){if(/^\s*\d{2}\s*\/\/\s/.test(p.textContent))p.remove()});
root.querySelectorAll('[data-cr]').forEach(contrast);
spin=[...root.querySelectorAll('.pc.spin')];sio&&spin.forEach(e=>sio.observe(e));const pcs=[...root.querySelectorAll('.pc')];const pcJob=sheetP.then(()=>pcs.forEach(e=>setF(e,+e.dataset.f||0)));
/* processamento pesado entra na fila preguiçosa (um por vez, só perto da tela; tudo ao exportar) */
const q=(fn,el)=>M.q?M.q(()=>fn(el),el):fn(el);
const jobs=[...root.querySelectorAll('img[data-ph]')].map(e=>q(photo,e)).concat([...root.querySelectorAll('img[data-px]')].map(e=>q(pix,e)),[...root.querySelectorAll('canvas[data-led]')].map(e=>q(led,e)));
const extra=(M.hooks||[]).flatMap(f=>[].concat(f(root)||[]));
M.ready=Promise.all(jobs.concat(pcJob,extra));
fit();addEventListener('resize',fit);addEventListener('load',fit);if(window.ResizeObserver)new ResizeObserver(fit).observe(document.documentElement);cancelAnimationFrame(raf);raf=requestAnimationFrame(loop)};
M.print=async function(btn){btn&&(btn.disabled=true);freeze(true);try{await document.fonts.ready;M.flush&&M.flush();await M.ready;await Promise.all([...document.images].map(i=>i.complete?0:i.decode().catch(()=>0)))}catch(e){}btn&&(btn.disabled=false);window.print()};
})();

