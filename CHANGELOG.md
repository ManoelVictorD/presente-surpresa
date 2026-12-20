# Changelog

## Não lançado

- Composição refeita como balcão de retirada (AUD-01, 20/12/2026):
  trilho lateral de fita com etiqueta pendurada e seções em etiquetas
  verticais, modos em faixas empilhadas e níveis em prateleira
  escalonada. Sai o esqueleto de card hero central com pills e grade
  de cartões, idêntico ao de outro projeto do programa.

- Estado carregando real ao abrir cada conversa: skeleton com a
  geometria do aparelho e das opções (sem layout shift), spinner,
  `aria-busy` e respeito a `prefers-reduced-motion` (entrada direta,
  sem espera). Coberto por testes e pelo gate visual nos 3 viewports.

## 1.0.0 (19/12/2026)

- Nascimento do Presente Surpresa: jogo de caixa de mensagens contra o
  golpe do presente surpresa que pede o código de 6 dígitos.
- 12 conversas simuladas, 7 sinais, 3 níveis, placar, revisão final,
  treino para a família e acesso por teclado.
- Piso completo de nascimento: testes, cobertura com threshold, mutação,
  axe, regressão visual em 3 viewports, console silencioso, performance
  com orçamento, frescor de fonte e workflows de segurança.
