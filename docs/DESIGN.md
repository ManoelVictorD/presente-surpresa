# Design: Presente Surpresa

Identidade: caixa de presente de papelaria. Papel rosa claro, fita amarela,
laço roxo, confete contido nos cantos. Nenhuma paleta de outro projeto.

## Composição: balcão de retirada (AUD-01, 20/12/2026)

A auditoria especializada de 20/12/2026 reprovou a composição anterior:
assinatura de layout com semelhança 1,000 com o comprovante-falso (card
hero central, pills de navegação, 2 cards de modo lado a lado e 3 cards
de nível em grade), diferença só de paleta, título e fonte. A composição
vigente nasce da metáfora do domínio, o balcão de retirada do presente:
trilho lateral esquerdo como fita da caixa, com a etiqueta pendurada
(título, aviso de simulação com furo de etiqueta e o roteiro retira,
confere, não passa código) e as seções como etiquetas de retirada
empilhadas na vertical; à direita, o balcão aberto sem card central,
modos como faixas empilhadas separadas por picote e níveis como
prateleira escalonada de linhas numeradas à mão, cada uma deslocada da
anterior. Aparelho de conversa e opções alinhados ao balcão, sem centro
simétrico. Em telas de até 900px o trilho vira faixa superior e as
etiquetas se alinham em linha, mantendo a prateleira escalonada.
Regressão executável em tests/composicao-aud01.test.tsx.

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
