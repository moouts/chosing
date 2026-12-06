/* CHOSING© — carregador do sprite de ícones. Injeta o sprite inline (http: via fetch do arquivo pré-carregado; file:// via chosing-icons.js) e reaponta os <use> para #id, garantindo render em qualquer contexto. */
(function(){
var SP='assets/icons/chosing-icons.svg',K='chosing-icons.svg#';
function fix(u){var h=u.getAttribute('href')||u.getAttribute('xlink:href')||'',i=h.indexOf(K);if(i>-1){u.setAttribute('href','#'+h.slice(i+K.length));u.removeAttribute('xlink:href')}}
function scan(n){if(n.tagName==='use')return fix(n);if(n.querySelectorAll)n.querySelectorAll('use').forEach(fix)}
function inject(m){if(!m||document.getElementById('ci-sprite'))return;var d=document.createElement('div');d.id='ci-sprite';d.setAttribute('aria-hidden','true');d.style.cssText='position:absolute;width:0;height:0;overflow:hidden';d.innerHTML=m;document.body.insertBefore(d,document.body.firstChild);scan(document);
 new MutationObserver(function(ms){ms.forEach(function(r){if(r.type==='attributes')return fix(r.target);r.addedNodes.forEach(function(n){if(n.nodeType===1)scan(n)})})}).observe(document.body,{childList:true,subtree:true,attributes:true,attributeFilter:['href']})}
function viaJS(){var s=document.createElement('script');s.src=SP.replace('.svg','.js');s.onload=function(){inject(window.CI_SPRITE)};document.head.appendChild(s)}
function go(){if(location.protocol==='file:'||!window.fetch)return viaJS();fetch(SP).then(function(r){if(!r.ok)throw 0;return r.text()}).then(inject).catch(viaJS)}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go();
})();
