// Filtros e pesquisa da página de atividades.
// Cada .atividade tem data-categoria, data-subtema e data-competencias.

(function () {
  var atividades = Array.prototype.slice.call(document.querySelectorAll('.atividade'));
  if (!atividades.length) return; // não é a página index

  var pesquisa = document.querySelector('.pesquisa');
  var botoesCategoria = Array.prototype.slice.call(document.querySelectorAll('[data-categoria].botao'));
  var botoesCompetencia = Array.prototype.slice.call(document.querySelectorAll('.competencia'));
  var dropdown = document.querySelector('.dropdown');
  var dropdownBotao = document.querySelector('.dropdown-botao');
  var dropdownRotulo = document.querySelector('.dropdown-rotulo');
  var opcoesSubtema = Array.prototype.slice.call(document.querySelectorAll('.dropdown-menu a[data-subtema]'));
  var semResultados = document.querySelector('.sem-resultados');

  var estado = {
    texto: '',
    categoria: 'all',
    subtema: 'all',
    competencias: []
  };

  function aplicarFiltros() {
    var visiveis = 0;

    atividades.forEach(function (card) {
      var titulo = card.querySelector('h3').textContent.toLowerCase();
      var etiquetas = card.querySelector('.etiquetas').textContent.toLowerCase();
      var competenciasCard = (card.dataset.competencias || '').split(' ').filter(Boolean);

      var okTexto = !estado.texto || (titulo + ' ' + etiquetas).indexOf(estado.texto) !== -1;
      var okCategoria = estado.categoria === 'all' || card.dataset.categoria === estado.categoria;
      var okSubtema = estado.subtema === 'all' || card.dataset.subtema === estado.subtema;
      // dentro das competências basta ter uma das selecionadas
      var okCompetencia = !estado.competencias.length || estado.competencias.some(function (c) {
        return competenciasCard.indexOf(c) !== -1;
      });

      var mostrar = okTexto && okCategoria && okSubtema && okCompetencia;
      card.hidden = !mostrar;
      if (mostrar) visiveis++;
    });

    if (semResultados) semResultados.hidden = visiveis > 0;
  }

  // Pesquisa
  if (pesquisa) {
    pesquisa.addEventListener('input', function () {
      estado.texto = pesquisa.value.trim().toLowerCase();
      aplicarFiltros();
    });
  }

  // Categorias (seleção única)
  botoesCategoria.forEach(function (botao) {
    botao.addEventListener('click', function () {
      estado.categoria = botao.dataset.categoria;
      botoesCategoria.forEach(function (b) {
        var ativo = b === botao;
        b.classList.toggle('ativo', ativo);
        b.setAttribute('aria-pressed', ativo);
      });
      aplicarFiltros();
    });
  });

  // Competências (seleção múltipla)
  botoesCompetencia.forEach(function (botao) {
    botao.addEventListener('click', function () {
      var chave = botao.dataset.competencia;
      var indice = estado.competencias.indexOf(chave);
      if (indice === -1) {
        estado.competencias.push(chave);
      } else {
        estado.competencias.splice(indice, 1);
      }
      var ativo = indice === -1;
      botao.classList.toggle('ativo', ativo);
      botao.setAttribute('aria-pressed', ativo);
      aplicarFiltros();
    });
  });

  // Dropdown de subthemes
  function fecharDropdown() {
    dropdown.classList.remove('aberto');
    dropdownBotao.setAttribute('aria-expanded', 'false');
  }

  if (dropdown && dropdownBotao) {
    dropdownBotao.addEventListener('click', function () {
      var aberto = dropdown.classList.toggle('aberto');
      dropdownBotao.setAttribute('aria-expanded', aberto);
    });

    opcoesSubtema.forEach(function (opcao) {
      opcao.addEventListener('click', function (e) {
        e.preventDefault();
        estado.subtema = opcao.dataset.subtema;
        dropdownRotulo.textContent = estado.subtema === 'all' ? 'Subthemes' : opcao.textContent;
        dropdownBotao.classList.toggle('ativo', estado.subtema !== 'all');
        fecharDropdown();
        aplicarFiltros();
      });
    });

    document.addEventListener('click', function (e) {
      if (!dropdown.contains(e.target)) fecharDropdown();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') fecharDropdown();
    });
  }
})();
