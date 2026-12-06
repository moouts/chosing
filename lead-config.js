/* CHOSING© — envio de leads. ÚNICO lugar para configurar o destino dos formulários.
   Todos os formulários do site (modal "Agendar reunião", "Agendar demonstração" dos cases
   e a landing page de tráfego) chamam window.ChosingLead.send().

   >>> Antes de publicar, preencha CHOSING_LEAD_ENDPOINT com a URL do webhook/CRM. <<<
   Enquanto estiver vazio, nenhum formulário finge sucesso: o visitante vê uma mensagem
   de erro com um link de e-mail já preenchido com os dados que digitou. */
(function () {
  'use strict';
  window.CHOSING_LEAD_ENDPOINT = window.CHOSING_LEAD_ENDPOINT || '';
  var CONTACT = window.CHOSING_CONTACT_EMAIL = window.CHOSING_CONTACT_EMAIL || 'hello@chosingdept.com';

  var LABELS = { nome: 'Nome', telefone: 'Telefone', whatsapp: 'WhatsApp', email: 'E-mail', empresa: 'Empresa',
    organizacao: 'Organização', cargo: 'Cargo', time: 'Tamanho do time', necessidade: 'Necessidade', dor: 'Desafio' };

  function mailto(data) {
    var lines = Object.keys(LABELS).filter(function (k) { return data[k]; })
      .map(function (k) { return LABELS[k] + ': ' + data[k]; });
    return 'mailto:' + CONTACT + '?subject=' + encodeURIComponent('Quero agendar uma reunião') +
      '&body=' + encodeURIComponent(lines.join('\n'));
  }

  function send(data) {
    var payload = {};
    Object.keys(data || {}).forEach(function (k) { payload[k] = data[k]; });
    payload.pagina_origem = location.href;
    payload.data_hora = new Date().toISOString();
    if (!window.CHOSING_LEAD_ENDPOINT) return Promise.reject(new Error('lead endpoint not configured'));
    return fetch(window.CHOSING_LEAD_ENDPOINT, {
      method: 'POST', mode: 'cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      try { (window.dataLayer = window.dataLayer || []).push({ event: 'lead_submitted', origem: payload.origem || '' }); } catch (e) {}
      return r;
    });
  }

  /* Mensagem de erro padrão (texto + link de e-mail com os dados do lead). */
  function errorHTML(data) {
    return 'Não foi possível enviar agora. Tente de novo ou <a href="' + mailto(data) + '">envie por e-mail para ' + CONTACT + '</a>.';
  }

  /* Lê os campos nomeados de um <form> como objeto simples. */
  function read(form) {
    var out = {};
    Array.prototype.forEach.call(form.elements, function (el) {
      if (!el.name || el.type === 'submit') return;
      out[el.name] = el.type === 'checkbox' ? el.checked : String(el.value || '').trim();
    });
    return out;
  }

  /* Normaliza telefone BR: remove +55 / 0 de tronco antes de limitar a 11 dígitos. */
  function phoneDigits(v) {
    var d = String(v || '').replace(/\D/g, '');
    if (d.length > 11 && d.slice(0, 2) === '55') d = d.slice(2);
    if (d.length > 10 && d.charAt(0) === '0') d = d.slice(1);
    return d.slice(0, 11);
  }
  function phoneMask(v) {
    var d = phoneDigits(v), o = d;
    if (d.length > 2) o = '(' + d.slice(0, 2) + ') ' + d.slice(2);
    if (d.length > 7) o = '(' + d.slice(0, 2) + ') ' + d.slice(2, d.length - 4) + '-' + d.slice(-4);
    return o;
  }

  window.ChosingLead = { send: send, read: read, errorHTML: errorHTML, mailto: mailto,
    phoneDigits: phoneDigits, phoneMask: phoneMask, contact: CONTACT };
})();
