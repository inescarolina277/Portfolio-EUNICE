# Portfólio EUNICE

Portfólio de atividades EUNICE (2023-2027), feito em HTML, CSS e JavaScript simples.

## Estrutura

- `index.html` – página principal com pesquisa, filtros (categoria, subtheme, competências) e lista de atividades
- `atividade.html` – página de detalhe (EUNICE week)
- `style.css` – estilos de todo o site
- `script.js` – filtros e pesquisa da página principal
- `img/` – imagens, ícones (`img/icons/`) e selos (`img/stamps/`)

## Como adicionar uma atividade

Copiar um bloco `<article class="atividade">` em `index.html` e preencher:

- `data-categoria` (ex.: `sport`, `digital`, `celebrations`)
- `data-subtema` (ex.: `team-mind-sports`)
- `data-competencias` (chaves separadas por espaço, iguais às dos botões de competências)

## Em falta (a preencher)

- imagens das atividades, `img/co-funded-eu.png`, `img/icons/*.svg`, `img/stamps/*.svg`, `img/week-1..3.jpg`
- links reais das redes sociais e das páginas de detalhe das restantes atividades
