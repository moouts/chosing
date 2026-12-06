/* CHOSING© — comportamento dos ícones do site: tipo de organização no modal, estado dos campos (alerta/confirmado), filtro ativo em careers. */
(function(){
var SP='assets/icons/chosing-icons.svg#';
function setUse(svg,id){var u=svg&&svg.querySelector('use');if(!u)return;var h=u.getAttribute('href')||'',i=h.indexOf('#');u.setAttribute('href',(i>0?h.slice(0,i+1):(h.charAt(0)==='#'?'#':SP))+id)}
function idOf(svg){var u=svg.querySelector('use'),h=u?u.getAttribute('href')||'':'';return h.slice(h.indexOf('#')+1)}
function init(){
 var form=document.querySelector('.lead-modal__form');
 if(form){
  var org=form.querySelector('[name="organizacao"]');
  var syncOrg=function(){var n=org&&org.value==='orgao-publico'?'governo':'banco';form.querySelectorAll('svg[data-ci-org]').forEach(function(s){var b='ci-'+n+'-solido';s.setAttribute('data-ci-base',b);if(!s.closest('.is-err'))setUse(s,s.getAttribute('data-ci-state')==='ok'?'ci-confirmado-solido':b)})};
  if(org){org.addEventListener('change',syncOrg);syncOrg()}
  var fields=[].slice.call(form.querySelectorAll('.lead-modal__field'));
  fields.forEach(function(f){var s=f.querySelector(':scope>svg.ci');if(s&&!s.getAttribute('data-ci-base'))s.setAttribute('data-ci-base',idOf(s))});
  var upd=function(f){var s=f.querySelector(':scope>svg.ci'),c=f.querySelector('input,select');if(!s||!c)return;
   var st=f.classList.contains('is-err')?'err':(f.hasAttribute('data-ci-chk')&&c.value?'ok':'');s.setAttribute('data-ci-state',st);
   setUse(s,st==='err'?'ci-alerta-solido':st==='ok'?'ci-confirmado-solido':s.getAttribute('data-ci-base'))};
  var mo=new MutationObserver(function(ms){ms.forEach(function(m){upd(m.target)})});
  fields.forEach(function(f){mo.observe(f,{attributes:true,attributeFilter:['class']})});
  form.addEventListener('focusout',function(e){var f=e.target.closest&&e.target.closest('.lead-modal__field');if(f&&e.target.value){f.setAttribute('data-ci-chk','');setTimeout(function(){upd(f)},0)}});
  form.addEventListener('input',function(e){var f=e.target.closest&&e.target.closest('.lead-modal__field');if(f)setTimeout(function(){upd(f)},0)});
  form.addEventListener('submit',function(){fields.forEach(function(f){f.setAttribute('data-ci-chk','')});setTimeout(function(){fields.forEach(upd)},0)},true);
  form.addEventListener('reset',function(){setTimeout(function(){fields.forEach(function(f){f.removeAttribute('data-ci-chk');upd(f)});syncOrg()},0)});
 }
 var ab=document.getElementById('careers-area-btn');
 if(ab)document.addEventListener('click',function(e){var o=e.target.closest&&e.target.closest('#careers-area-menu [data-area]');if(o)ab.classList.toggle('ci-on',!!o.getAttribute('data-area'))});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',init):init();
})();
