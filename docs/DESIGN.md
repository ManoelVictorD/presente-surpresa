# Design: Presente Surpresa

Identidade: caixa de presente de papelaria. Papel rosa claro, fita amarela,
laço roxo, confete contido nos cantos. Nenhuma paleta de outro projeto.

## Tokens (src/index.css)

| Token | Valor | Uso |
| --- | --- | --- |
| --fundo | #fff4f6 | fundo da página |
| --rosa | #c2185b | ação principal, caixa do presente |
| --rosa-escuro | #8e0f42 | título e ênfase |
| --roxo | #5e2b97 | tampa, abas, aparelho |
| --roxo-escuro | #3f1c68 | texto de destaque |
| --fita | #f2b705 | fita, foco, detalhes |
| --tinta | #33182b | texto principal |

Tipografia auto-hospedada, só subconjunto latino: Caveat Variable nos
títulos manuscritos de cartão de presente e Archivo Variable no texto.
Contraste conferido no gate axe (zero critical/serious nos 3 viewports).
Estados completos: início, carregando (skeleton do aparelho, dos balões
e das 3 opções com alturas fixas e spinner, `aria-busy`, sem layout
shift; quem prefere movimento reduzido entra direto, sem espera nem
animação), jogando, retorno certo/errado, pausa, fim, vazio (recordes),
hover, focus visível e active. `prefers-reduced-motion` respeitado. Baselines versionadas em `tests/visual/baselines/` e olhadas
no nascimento: sem sobreposição, corte ou overflow nos 3 viewports.
