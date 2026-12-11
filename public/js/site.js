// NivelTI — comportamento do site (arquivo externo por causa da CSP script-src 'self').
(function () {
  // Menu mobile
  var botao = document.getElementById('menuBotao');
  var menu = document.getElementById('menuPrincipal');
  if (botao && menu) {
    var alternar = function (abrir) {
      botao.setAttribute('aria-expanded', String(abrir));
      botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
      menu.classList.toggle('aberto', abrir);
      document.body.classList.toggle('menu-aberto', abrir);
    };
    botao.addEventListener('click', function () {
      alternar(botao.getAttribute('aria-expanded') !== 'true');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('aberto')) { alternar(false); botao.focus(); }
    });
    window.matchMedia('(min-width: 901px)').addEventListener('change', function (m) {
      if (m.matches) alternar(false);
    });
  }

  // Borda no topo ao rolar
  var topo = document.getElementById('topo');
  if (topo) {
    var atualizar = function () { topo.classList.toggle('rolado', window.scrollY > 8); };
    atualizar();
    window.addEventListener('scroll', atualizar, { passive: true });
  }

  // Formulário de contato → WhatsApp
  var form = document.getElementById('formContato');
  if (form) {
    var erro = document.getElementById('formErro');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var valor = function (id) { return (form.elements[id].value || '').trim(); };
      var obrigatorios = ['nome', 'telefone', 'mensagem'];
      var faltando = obrigatorios.filter(function (id) { return !valor(id); });

      obrigatorios.forEach(function (id) {
        form.elements[id].setAttribute('aria-invalid', faltando.indexOf(id) >= 0 ? 'true' : 'false');
      });
      if (faltando.length) {
        erro.hidden = false;
        form.elements[faltando[0]].focus();
        return;
      }
      erro.hidden = true;

      var linhas = [
        'Olá, NivelTI! Vim pelo site.',
        '',
        '*Nome:* ' + valor('nome'),
        valor('empresa') ? '*Empresa:* ' + valor('empresa') : null,
        '*WhatsApp:* ' + valor('telefone'),
        valor('email') ? '*E-mail:* ' + valor('email') : null,
        valor('servico') ? '*Assunto:* ' + valor('servico') : null,
        '',
        valor('mensagem'),
      ].filter(function (l) { return l !== null; });

      var url = 'https://wa.me/' + form.dataset.whatsapp + '?text=' + encodeURIComponent(linhas.join('\n'));
      window.open(url, '_blank', 'noopener,noreferrer');
    });
  }
})();
