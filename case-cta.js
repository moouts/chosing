(function(){
var m=document.createElement('div');
m.className='cm-modal';m.id='cmModal';m.setAttribute('role','dialog');m.setAttribute('aria-modal','true');m.setAttribute('aria-labelledby','cmTitle');m.setAttribute('aria-hidden','true');
m.innerHTML='<div class="cm-card"><button class="cm-close" type="button" aria-label="Fechar" data-close><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="square"><path d="M6 6l12 12M18 6L6 18"/></svg></button>'+
'<form class="cm-form" novalidate><h2 class="cm-title" id="cmTitle">Agende sua demonstração.</h2><p class="cm-sub">Uma conversa de 30 minutos com quem vai construir o seu sistema.</p>'+
'<label>Nome<input name="nome" autocomplete="name" required placeholder="Seu nome"></label>'+
'<div class="cm-row"><label>WhatsApp<input name="whatsapp" type="tel" inputmode="tel" autocomplete="tel" required placeholder="(11) 90000-0000"></label><label>E-mail corporativo<input name="email" type="email" autocomplete="email" required placeholder="voce@empresa.com.br"></label></div>'+
'<div class="cm-row"><label>Empresa<input name="empresa" autocomplete="organization" required placeholder="Nome da empresa"></label><label>Cargo<input name="cargo" autocomplete="organization-title" required placeholder="Seu cargo"></label></div>'+
'<label>Qual sistema ou processo mais incomoda você hoje?<textarea name="dor" required placeholder="Conte em poucas palavras"></textarea></label>'+
'<input type="hidden" name="origem" value="case:'+location.pathname.split('/').pop().replace('.html','')+'">'+
'<button class="cm-submit" type="submit">Quero ver meu sistema funcionando</button><p class="cm-fine">Sem compromisso. Você recebe nosso contato pelo WhatsApp em poucos minutos.</p>'+
'<div class="cm-ok" role="status"><h3>Recebemos seu pedido.</h3><p>Em poucos minutos você recebe nosso contato pelo WhatsApp para marcar a demonstração.</p></div></form></div>';
document.body.appendChild(m);
var f=m.querySelector('form'),tel=f.querySelector('[name=whatsapp]'),last;
function open(e){if(e)e.preventDefault();last=document.activeElement;m.classList.add('open');m.setAttribute('aria-hidden','false');document.documentElement.classList.add('cm-open');setTimeout(function(){if(!f.classList.contains('sent'))f.querySelector('input').focus();},250);}
function close(){m.classList.remove('open');m.setAttribute('aria-hidden','true');document.documentElement.classList.remove('cm-open');if(last)last.focus();}
document.querySelectorAll('[data-open-form]').forEach(function(a){a.addEventListener('click',open);});
m.addEventListener('click',function(e){if(e.target===m||e.target.closest('[data-close]'))close();});
addEventListener('keydown',function(e){if(e.key==='Escape'&&m.classList.contains('open'))close();});
var L=window.ChosingLead;
tel.addEventListener('input',function(){tel.value=L?L.phoneMask(tel.value):tel.value;});
f.addEventListener('submit',function(e){e.preventDefault();var ok=true;
f.querySelectorAll('[required]').forEach(function(i){var bad=!i.value.trim()||(i.type==='email'&&!/^\S+@\S+\.\S+$/.test(i.value))||(i.name==='whatsapp'&&(L?L.phoneDigits(i.value):i.value.replace(/\D/g,'')).length<10);i.parentElement.classList.toggle('err',bad);if(bad)ok=false;});
if(!ok){var x=f.querySelector('.err input,.err textarea');if(x)x.focus();return;}
if(f.dataset.busy)return;
/* envio real via lead-config.js; a mensagem de sucesso só aparece depois de um 2xx */
var data=L?L.read(f):{},btn=f.querySelector('.cm-submit'),st=f.querySelector('.cm-status');
if(!st){st=document.createElement('p');st.className='cm-status';st.setAttribute('role','alert');st.hidden=true;f.insertBefore(st,f.querySelector('.cm-fine'));}
f.dataset.busy='1';btn.disabled=true;st.hidden=true;
(L?L.send(data):Promise.reject(new Error('lead-config.js ausente'))).then(function(){f.classList.add('sent');}).catch(function(){
delete f.dataset.busy;btn.disabled=false;st.innerHTML=L?L.errorHTML(data):'Não foi possível enviar agora. Tente novamente.';st.hidden=false;});
});
f.addEventListener('input',function(e){if(e.target.parentElement)e.target.parentElement.classList.remove('err');});
})();
