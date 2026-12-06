/* CHOSING© — Manual v1.1: grade aparente, texturas (célula, ponto, pontilhado), bordas dissolvendo, Helvetica em células, dados em células */
(function(){
const th=(x,y)=>(M.B[y&7][x&7]+.5)/64;
M.th=th;M.X={};M.hooks=[];M.T='TECHNOLOGY SAVES LIVES';
M.rng=s=>()=>(s=(s*16807)%2147483647)/2147483647;
M.lum=h=>{h=h.replace('#','');return (parseInt(h.substr(0,2),16)*.299+parseInt(h.substr(2,2),16)*.587+parseInt(h.substr(4,2),16)*.114)/255};
M.grid=(cols,rows,f)=>Array.from({length:rows},(_,y)=>Array.from({length:cols},(_,x)=>!!f(x,y)));
/* células → path SVG (corridas horizontais fundidas; com gap, uma célula por vez) */
M.cellPath=(g,cell,gap=0)=>{let d='';const c=cell-gap;g.forEach((row,j)=>{let i=0;const n=row.length;while(i<n){if(!row[i]){i++;continue}if(gap){d+=`M${i*cell} ${j*cell}h${c}v${c}h-${c}z`;i++;continue}let k=i;while(k<n&&row[k])k++;const w=(k-i)*cell;d+=`M${i*cell} ${j*cell}h${w}v${cell}h-${w}z`;i=k}});return d};
M.svgCells=(g,cell,ink,gap=0,st='')=>{const W=g[0].length*cell,H=g.length*cell;return `<svg class="cs" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" shape-rendering="crispEdges" style="${st}"><path fill="${ink}" d="${M.cellPath(g,cell,gap)}"/></svg>`};
/* lockup em 2 linhas */
M.LK2=(t,h,st='')=>`<span class="lk2" style="font-size:${h}px;${st}"><i class="lg lg-w"></i><span class="lk__t">${t}</span></span>`;
/* marcas de registro + */
M.rg=(o=32,top='',bot='')=>[['top','left',top],['top','right',top],['bottom','left',bot],['bottom','right',bot]].map(([a,b,s])=>`<i class="rgm" style="${a}:${o}px;${b}:${o}px;${s}"></i>`).join('');
/* colchetes de foco */
M.fb=(x,y,w,h,lab='',o={})=>`<div class="fbx" style="left:${x}px;top:${y}px;width:${w}px;height:${h}px;${o.st||''}"><i></i><i></i><i></i><i></i>${lab?`<span class="mt" style="${o.ls||''}">${lab}</span>`:''}</div>`;
/* barra em células */
M.bar=(n,tot,o={})=>`<span class="cbar" style="gap:${o.gap??4}px">${Array.from({length:tot},(_,i)=>`<i style="width:${o.w||12}px;height:${o.h||28}px;background:${i<n?(o.on||'#FFFFFF'):(o.off||'#262626')}"></i>`).join('')}</span>`;
/* BORDA DISSOLVENDO: faixa sólida + faixa de dissolução (degradê × Bayer 8×8, perfil irregular por coluna) */
M.dis=(w,h,cell,side='b',o={})=>M.svgCells(M.disG(Math.ceil(w/cell),Math.ceil(h/cell),side,o),cell,o.ink||'#F5F5F3',o.gap||0,o.st||'');
M.disG=(cols,rows,side='b',o={})=>{const solid=o.solid??.3,band=o.band??.45,r=M.rng(o.seed||5),stray=o.stray??.035;
const n=(cols+rows)*2,prof=[];for(let i=0;i<n;){const run=1+Math.floor(r()*3),v=(r()*2-1)*(o.jag??.07);for(let k=0;k<run&&i<n;k++,i++)prof[i]=v}
const P={b:(x,y)=>[(rows-y-.5)/rows,x],t:(x,y)=>[(y+.5)/rows,x],l:(x,y)=>[(x+.5)/cols,y],r:(x,y)=>[(cols-x-.5)/cols,y],br:(x,y)=>[Math.hypot((cols-x-.5)/cols,(rows-y-.5)/rows)/1.25,x+y],bl:(x,y)=>[Math.hypot((x+.5)/cols,(rows-y-.5)/rows)/1.25,cols-x+y],tr:(x,y)=>[Math.hypot((cols-x-.5)/cols,(y+.5)/rows)/1.25,x+rows-y]}[side];
const g=M.grid(cols,rows,(x,y)=>{const [p,a]=P(x,y);const t=(p-solid-prof[a%n])/band;if(t<=0)return 1;if(t>=1)return r()<stray*Math.max(0,1.6-t);return Math.pow(1-t,1.25)>th(x,y)*.78+r()*.22});
return g};
/* PONTO: meia-tinta, grade fixa, raio = √tom */
M.ht=(w,h,step,f,ink,o={})=>{const cols=Math.floor(w/step),rows=Math.floor(h/step),R=step*.5*(o.max||.9),mn=o.min??.75;let s='';
for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){let v=f((i+.5)/cols,(j+.5)/rows,i,j);if(!(v>=(o.cut??.05)))continue;v=Math.min(1,v);s+=`<circle cx="${(i+.5)*step}" cy="${(j+.5)*step}" r="${Math.max(mn,R*Math.sqrt(v)).toFixed(2)}"/>`}
return `<svg class="cs" width="${cols*step}" height="${rows*step}" viewBox="0 0 ${cols*step} ${rows*step}" style="${o.st||''}"><g fill="${ink}">${s}</g></svg>`};
M.fc=(cx,cy,rad)=>(u,v)=>1-Math.hypot(u-cx,v-cy)/rad;
/* grade polar */
M.polar=(w,h,cx,cy,o={})=>{const step=o.step??15,len=o.len??Math.hypot(w,h)*1.2;let s='';
if(step)for(let a=0;a<360;a+=step){const t=a*Math.PI/180;s+=`<line x1="${cx}" y1="${cy}" x2="${(cx+Math.cos(t)*len).toFixed(1)}" y2="${(cy+Math.sin(t)*len).toFixed(1)}"/>`}
(o.rings||[]).forEach(r=>{s+=`<circle cx="${cx}" cy="${cy}" r="${r}"/>`});
return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="position:absolute;left:0;top:0;${o.st||''}"><g fill="none" stroke="${o.stroke||'#262626'}" stroke-width="1">${s}</g>${o.extra||''}</svg>`};
/* Rio de Janeiro (município) em células · malha municipal IBGE, 72 × 36 */
M.RIO={bbox:[-43.796,-23.0752,-43.1502,-22.7772],g:['000000000000000000000000000000000000000000000000000000000000000000000010','000000000000000000000000000000000000000000000000000000000000000110001110','000000000000000000000000000000000000000000000000000000000000111111111100','000000000000000000000000000000000000000000000001111111110001111111111000','000000000000000000000000000000000000000000000111111111111111111111111000','000000000000000000000000000000111110000000011111111111111110111000011000','000000000000000000000000001111111110000000111111111111111111010000000000','000000000000000000000001111111111111000001111111111111111111101000000000','000000000000000000000001111111111111111111111111111111111111111000000000','000000000000000000000001111111111111111111111111111111111111111100000000','000000000001111111111111111111111111111111111111111111111111111110000000','000000001111111111111111111111111111111111111111111111111111111111000000','000001111111111111111111111111111111111111111111111111111111111110000000','000001111111111111111111111111111111111111111111111111111111111110000000','001111111111111111111111111111111111111111111111111111111111111111111000','111111111111111111111111111111111111111111111111111111111111111111111100','111111111111111111111111111111111111111111111111111111111111111111111110','111111111111111111111111111111111111111111111111111111111111111111111100','001111111111111111111111111111111111111111111111111111111111111111111100','000011111111111111111111111111111111111111111111111111111111111111111100','000000111111111111111111111111111111111111111111111111111111111111111011','000000011111111111111111111111111111111111111111111111111111111111111110','000000001111111111111111111111111111111111111111111111111111111111111100','000000000111111111111111111111111111111111111111111111111111111111111000','000000000011111111111111111111111111111111111111111111111111111111110000','000000000001000111111111111111111111111111111111111111111111111100000000','000000000000000011111111111111111111111111111111111111111111111000000000','000000000000000000111111111111111111111111111111111111111100000000000000','000000000000000000001111111111111111111111111100000011111000000000000000','000000000000000000000111111111111111111100000000000000000000000000000000','000000000000000000000011111111111111100000000000000000000000000000000000','000000000000000011111110111111111000000000000000000000000000000000000000','000000000000001111111111111111110000000000000000000000000000000000000000','000000000000000000000000101110000000000000000000000000000000000000000000','000000000000000000000000001100000000000000000000000000000000000000000000','000000000000000000000000011000000000000000000000000000000000000000000000']};
M.rio=()=>M.RIO.g.map(r=>[...r].map(c=>c==='1'));
/* HELVETICA EM CÉLULAS: Helvetica Neue Bold amostrada em canvas → SVG de retângulos */
M.ct=(t,cell,cap,ink='#000000',o={})=>`<span class="ct" data-ct="${encodeURIComponent(t)}|${cell}|${cap}|${ink}|${o.gap||0}" role="img" aria-label="${t}" style="${o.st||''}"></span>`;
function ctx(el){const [t,c,cap,ink,gap]=el.dataset.ct.split('|');const text=decodeURIComponent(t),cell=+c,H=+cap,S=8,fs=H/.717*S,top=Math.ceil(H*.3)+1,bot=Math.ceil(H*.25)+1;
const cv=document.createElement('canvas'),x=cv.getContext('2d');const font=`700 ${fs}px "Helvetica Neue","HelveticaNeue",Helvetica,Arial,sans-serif`;const ls=()=>{x.font=font;if('letterSpacing' in x)x.letterSpacing=(-.02*fs)+'px'};ls();
const cols=Math.ceil(x.measureText(text).width/S)+2,rows=top+H+bot;cv.width=cols*S;cv.height=rows*S;ls();x.fillText(text,S,(top+H)*S);const d=x.getImageData(0,0,cv.width,cv.height).data,W=cv.width;
let g=M.grid(cols,rows,(i,j)=>{let n=0;for(let b=1;b<S;b+=2)for(let a=1;a<S;a+=2)if(d[((j*S+b)*W+i*S+a)*4+3]>127)n++;return n>=8});
const used=r=>r.some(Boolean);while(g.length>1&&!used(g[0]))g.shift();while(g.length>1&&!used(g[g.length-1]))g.pop();
let l=0,rr=cols-1;while(l<rr&&!g.some(r=>r[l]))l++;while(rr>l&&!g.some(r=>r[rr]))rr--;g=g.map(r=>r.slice(l,rr+1));
el.innerHTML=M.svgCells(g,cell,ink,+gap)}
/* PONTILHADO: escala de cinza, contraste +20%, Floyd–Steinberg, ponto mínimo 2 px → PNG 3× (pronto para impressão) */
M.st=(src,w,h,o={})=>`<img class="stp" data-st="${w},${h},${o.bg||'#000000'},${o.ink||'#F5F5F3'},${o.sp||3},${o.c??1.2}" data-src="${src}" alt="${o.alt||''}" style="width:${w}px;height:${h}px;${o.st||''}">`;
async function stp(img){const [w,h,bg,ink,sp,con]=img.dataset.st.split(',');const W=+w,H=+h,s=+sp,Q=2;try{const im=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=img.dataset.src});
const cols=Math.round(W/s),rows=Math.round(H/s),c=document.createElement('canvas');c.width=cols;c.height=rows;const x=c.getContext('2d');const r=Math.max(cols/im.width,rows/im.height),sw=cols/r,sh=rows/r;x.drawImage(im,(im.width-sw)/2,(im.height-sh)/2,sw,sh,0,0,cols,rows);const d=x.getImageData(0,0,cols,rows).data;
const light=M.lum(ink)>M.lum(bg),v=new Float32Array(cols*rows);
for(let k=0;k<cols*rows;k++){const a=d[k*4+3]/255;let t=(.299*d[k*4]+.587*d[k*4+1]+.114*d[k*4+2])/255;t=t*a+(light?0:1)*(1-a);t=Math.min(1,Math.max(0,(t-.5)*(+con)+.5));v[k]=light?t:1-t}
for(let y=0;y<rows;y++)for(let i=0;i<cols;i++){const k=y*cols+i,o=v[k],n=o>.5?1:0,e=o-n;v[k]=n;if(i+1<cols)v[k+1]+=e*7/16;if(y+1<rows){if(i>0)v[k+cols-1]+=e*3/16;v[k+cols]+=e*5/16;if(i+1<cols)v[k+cols+1]+=e/16}}
const out=document.createElement('canvas');out.width=W*Q;out.height=H*Q;const ox=out.getContext('2d');ox.fillStyle=bg;ox.fillRect(0,0,out.width,out.height);ox.fillStyle=ink;const rad=Math.max(1,s*.4)*Q,rn=M.rng(3);
for(let y=0;y<rows;y++)for(let i=0;i<cols;i++)if(v[y*cols+i]===1){ox.beginPath();ox.arc((i+.5+(rn()-.5)*.5)*s*Q,(y+.5+(rn()-.5)*.5)*s*Q,rad,0,6.2832);ox.fill()}
img.src=out.toDataURL('image/png');out.width=out.height=c.width=c.height=0}catch(e){}}
M.hooks.push(root=>{root.querySelectorAll('[data-ct]').forEach(ctx);return [...root.querySelectorAll('img[data-st]')].map(i=>M.q(()=>stp(i),i))});
})();
