/*
 * Camada de especificação de acessibilidade.
 * O botão do cabeçalho liga e desliga etiquetas decorativas (aria-hidden)
 * que mostram como cada elemento foi especificado. Sem JavaScript, o botão
 * continua escondido e o site funciona normalmente.
 */
(function () {
  'use strict';
  var KEY = 'ana-specs-on';
  var button = document.getElementById('spec-toggle');
  if (!button) return;

  function read() {
    try { return localStorage.getItem(KEY) === 'true'; } catch (_) { return false; }
  }

  function apply(on) {
    button.setAttribute('aria-pressed', String(on));
    document.documentElement.classList.toggle('specs-on', on);
  }

  button.hidden = false;
  apply(read());

  button.addEventListener('click', function () {
    var on = button.getAttribute('aria-pressed') !== 'true';
    apply(on);
    try { localStorage.setItem(KEY, String(on)); } catch (_) { /* armazenamento opcional */ }
  });
})();
