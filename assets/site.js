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

/*
 * Entrada suave ao rolar a página.
 * - Só roda com JavaScript e quando o sistema NÃO pede menos movimento
 *   (prefers-reduced-motion) e a opção "Pausar animações" do painel de
 *   preferências está desligada.
 * - O conteúdo é visível por padrão: só o que está abaixo da primeira tela é
 *   escondido, e aparece uma única vez quando entra na área visível.
 * - Movimento curto (16px, 0,5s), sem piscar e sem paralaxe (SC 2.3.3).
 */
(function () {
  'use strict';
  if (!('IntersectionObserver' in window) || !window.matchMedia) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  if (document.documentElement.hasAttribute('data-fm-motion')) return;

  var selector = [
    'main > section', 'main > .page-head', 'main > .prose > p',
    '.article > *', '.talks > li', '.sheet > div', '.project-list > li', '.foot'
  ].join(',');
  var fold = window.innerHeight;
  var items = [];

  Array.prototype.forEach.call(document.querySelectorAll(selector), function (el) {
    // Não anima um bloco que contém outros blocos animados, para não somar efeitos
    if (el.querySelector('.talks > li, .sheet > div')) {
      el = el.querySelector('.section-head, h2') || el;
    }
    if (el.getBoundingClientRect().top < fold || items.indexOf(el) !== -1) return;
    items.push(el);
  });
  if (!items.length) return;

  function show(el) {
    el.classList.add('is-visible');
    observer.unobserve(el);
  }

  var observer = new IntersectionObserver(function (entries) {
    var order = 0;
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      // itens que entram juntos aparecem em sequência curta
      entry.target.style.transitionDelay = Math.min(order++, 4) * 70 + 'ms';
      show(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });

  items.forEach(function (el) {
    el.classList.add('reveal');
    observer.observe(el);
  });

  // Foco pelo teclado ou link interno nunca cai em conteúdo escondido
  document.addEventListener('focusin', function (event) {
    var hidden = event.target.closest && event.target.closest('.reveal:not(.is-visible)');
    if (hidden) show(hidden);
  });

  // Se a pessoa pedir menos movimento com a página aberta, mostra tudo na hora
  function showAll() { items.forEach(show); }
  var query = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (query.addEventListener) query.addEventListener('change', function (e) { if (e.matches) showAll(); });
  window.addEventListener('beforeprint', showAll);
})();
