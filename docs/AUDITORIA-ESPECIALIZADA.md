# Auditoria especializada: Presente Surpresa (nascimento, 19/12/2026)

Nove auditores dedicados nas disciplinas da baseline A98 a A106. PASSA
significa verificado com evidência executável; N/A só por superfície
inexistente, com motivo.

Correção de 20/12/2026 (auditoria recorrente, verificação cética): a
tabela de nascimento usava numeração divergente da baseline (segurança,
supply chain, privacidade e performance ocupavam números de outras
disciplinas), então o veredito não correspondia à disciplina nomeada.
A tabela vigente abaixo remapeia as evidências já registradas para a
disciplina certa da baseline, cada afirmação conferida em arquivo,
teste, script ou CI do repo no HEAD b900d27. A tabela antiga fica
preservada como histórico rotulado, sem valor de veredito vigente.

## Histórico: tabela de nascimento com numeração divergente (superada em 20/12/2026)

| Auditor | Escopo | Veredito | Evidência |
| --- | --- | --- | --- |
| AUD-01 Segurança de aplicação | CSP, XSS, framing, storage | PASSA | CSP `connect-src 'none'`; `innerHTML` proibido por lint; sanitização testada; frame-buster; CodeQL e Semgrep no CI |
| AUD-02 Supply chain | Dependências, Actions, segredos | PASSA | Lockfile, cooldown de 7 dias, dependency review, Socket, Scorecard, gitleaks, TruffleHog, SHA + actions.lock, zizmor |
| AUD-03 Testes e cobertura | Unidade, fuzz, UI, teclado, mutação | PASSA | 54 testes; cobertura medida com threshold; mutação break de 100% |
| AUD-04 Design e QA visual | Identidade, viewports, estados | PASSA | Tokens de papelaria próprios; baselines dos 3 viewports olhadas; estados completos |
| AUD-05 Acessibilidade | axe, teclado, foco, contraste | PASSA | axe zero critical/serious; teclas 1, 2, 3 e P; foco visível; reduced-motion |
| AUD-06 Backend, API e dados | Servidor, banco, dados locais, frescor | PASSA | Sem servidor, API ou banco; recordes locais e frescor verificados com testes adversários |
| AUD-07 Privacidade (LGPD) | Coleta, transmissão, retenção | PASSA | Zero coleta; `connect-src 'none'`; recordes locais apagáveis |
| AUD-08 Performance e operação | Orçamento, console, uptime, frescor | PASSA | Budget medido + 15%; console silencioso; uptime e ZAP agendados |
| AUD-09 Cético | O que pode estar errado e ninguém viu | PASSA com observações | Ver abaixo |

## Olhar cético registrado no nascimento

- A conversa pode ser confundida com aplicativo real? Mitigado por selo de
  simulação no topo e dentro do aparelho, sem marca de mensageiro e sem
  campo de código. O realismo da conversa é o ponto do treino.
- O jogo ensina a bloquear demais? Conversas verdadeiras entram em toda
  partida e bloquear família sem sinal é explicado como erro.
- A dica do treino entrega a resposta? Entrega o nome do sinal de propósito:
  o modo é para jogar junto e aprender, sem placar.
- Baseline visual pode mascarar quebra? Tolerância de 1% justificada por
  antialiasing entre navegadores; baselines olhadas no nascimento e diff
  local de 0,000%.
- A fonte do alerta envelhece? Frescor de 180 dias com workflow semanal.

## Tabela vigente: disciplinas da baseline A98 a A106 (20/12/2026)

| Auditor | Veredito | Evidência conferida no repo |
| --- | --- | --- |
| AUD-01 design/personalidade anti-padrão IA | PASSA | Folha de contato das baselines dos 3 viewports olhada em 20/12/2026: identidade própria de caixa de presente de papelaria (papel rosa claro, fita amarela, laço roxo, tokens próprios em docs/DESIGN.md e src/index.css, Caveat nos títulos e Archivo no texto, fontes auto-hospedadas), assinatura de layout do aparelho de conversa com selo de simulação e 3 opções numeradas; diferenciação conferida contra arquétipo genérico e diferença só de paleta, sem paleta de outro projeto |
| AUD-02 layout visual | PASSA | Screenshot dos 3 viewports (tests/visual/baselines/desktop-1440x900.png, tablet-768x1024.png e celular-390x844.png) olhados em 20/12/2026 com rubrica de sobreposição, corte e overflow: nenhum defeito; gate executável scripts/visual-check.mjs reprova overflow horizontal, colisão geométrica nos cartões de nível e regressão visual acima de 1%, incluindo estado carregando com skeleton |
| AUD-03 UX/navegação/imersão/responsivo | PASSA | Percurso de usuário exercido nos testes de componente (tests/App.test.tsx): partida completa de 6 conversas até a revisão final, treino para a família com dica, pausa e retomada, 4 abas de apoio (Jogar, Sinais para revisar, Recordes, Regras e fontes), teclado 1, 2, 3 e P; responsivo conferido nos 3 viewports com manifest e service worker versionado (docs/MOBILE.md), navegação própria do jogo e não só rolagem |
| AUD-04 acessibilidade/performance | PASSA | axe zero critical/serious nos 3 viewports no gate scripts/visual-check.mjs, foco visível com outline de 3px, prefers-reduced-motion respeitado, contraste conferido no gate axe e linguagem simples; budget de performance medido de 350913 bytes com teto ratchet de 403549 bytes (scripts/perf-budget.json, medido mais 15%), CLS com erro acima de 0.1 no lighthouserc.json e fontes só com subconjunto latino |
| AUD-05 front-end código/estado/console | PASSA | React 19 e TypeScript estrito com motor puro sem DOM (src/lib/engine.ts), storage isolado (src/lib/storage.ts) e máquina de fases na UI; innerHTML proibido por lint (eslint.config.js), console silencioso verificado por scripts/console-check.mjs jogando o nível 1 inteiro e as 4 abas, estados início, carregando, jogando, retorno, pausa, fim e vazio testados, dados extremos em tests/fuzz.test.ts, cobertura com thresholds 98 linhas, 96 funções, 94 branches e 97 statements, mutação dirigida com 7 mutantes e break de 100% |
| AUD-06 back-end/API/dados/segurança | PASSA | Sem servidor, API ou banco: superfície de back-end inexistente, registrada como tal; dados locais de recordes com sanitização defensiva e testes adversários de dado corrompido, gigante e storage que lança (tests/storage.test.ts e tests/fuzz.test.ts), CSP com connect-src 'none' em index.html, zero coleta e zero transmissão, CodeQL, Semgrep, gitleaks e TruffleHog no CI, frescor da fonte do alerta com validade executável (scripts/check-frescor.mjs) |
| AUD-07 full-stack integração/contratos | PASSA | Sem integração front-back: superfície inexistente, pois não há servidor nem API; contrato interno motor, UI e storage exercido de ponta a ponta nos testes de componente (partida completa, recorde gravado e apagado, treino sem recorde) e no roteiro E2E do scripts/console-check.mjs (nível 1 inteiro, revisão final e 4 abas), com caminho de erro de storage que lança coberto em teste |
| AUD-08 arsenal/referências aplicadas | PASSA | Referência, decisão e evidência registrados em docs/ARSENAL-2026-12-19.md e aplicados no código: gate visual com baselines versionadas e axe nos 3 viewports (scripts/visual-check.mjs), mutação dirigida com break de 100% (scripts/mutation-check.mjs), seed determinística na primeira partida, fontes auto-hospedadas só latinas, nome acessível igual ao texto visível nas opções, frescor com workflow semanal e budget com ratchet; catálogo aplicado, não só colecionado |
| AUD-09 cético independente | PASSA | Refutação tentada na verificação cética de 20/12/2026: a numeração divergente da tabela de nascimento foi encontrada e corrigida nesta passada com remapeamento para a baseline; riscos refutados e mitigados com evidência: simulação confundida com aplicativo real (selo de simulação e nenhum campo de código, testado), bloquear demais (conversas verdadeiras em toda partida), dica do treino entregar a resposta (modo sem placar, por desenho), baseline visual mascarar quebra (tolerância de 1% justificada e baselines olhadas) e fonte do alerta envelhecer (frescor de 180 dias com workflow semanal); segunda verificação das baselines e dos arquivos citados nesta tabela |

## Correção AUD-01 de 20/12/2026: composição refeita (balcão de retirada)

Antes (NÃO PASSA, bloqueante): a folha de contato comparativa da
auditoria especializada de 20/12/2026 mediu semelhança de assinatura
1,000 entre presente-surpresa e comprovante-falso, com o mesmo
esqueleto lado a lado (card hero central, pills, 2 cards de modo,
3 cards de nível) e diferença só de paleta, título e fonte. A linha
AUD-01 da tabela vigente acima, escrita antes dessa medição
comparativa, não se sustentava contra a folha de contato.

Correção executada na mesma passada, só neste repo, mantendo produto,
regras do jogo, textos de conteúdo, acessibilidade e testes: a
composição foi redesenhada a partir da metáfora do domínio (presente,
caixa e retirada). Trilho lateral de fita com a etiqueta pendurada e
seções como etiquetas de retirada verticais; balcão aberto à direita
sem card central; modos em faixas empilhadas com picote; níveis em
prateleira escalonada de linhas numeradas à mão; aparelho e opções
alinhados ao balcão. Detalhe em docs/DESIGN.md.

Depois (verificação desta passada): screenshots desktop 1440x900,
tablet 768x1024 e celular 390x844 olhados no início e na conversa,
sem sobreposição, corte ou overflow horizontal; baselines
tests/visual/baselines/ atualizadas após a leitura visual e gate
scripts/visual-check.mjs verde com diff 0,000% nos 3 tamanhos, axe
zero violações de qualquer impacto nos 3 tamanhos e console zero;
suíte local completa verde, incluindo a regressão nomeada pelo erro
em tests/composicao-aud01.test.tsx, que reprova a volta do esqueleto
antigo mesmo com paleta ou fonte diferentes. As demais disciplinas
(AUD-02 layout, AUD-03 UX, AUD-04 acessibilidade/performance, AUD-05
front/console, AUD-06 back/segurança, AUD-07 full-stack, AUD-08
arsenal e AUD-09 cético) seguem com as evidências da tabela vigente,
reconfirmadas pelos gates desta passada; AUD-01 design/personalidade
passa a PASSA pela composição nova, não pela paleta.

## Auditoria especializada — 2026-12-21 (AUD-02 layout / A149, Frente B)

Erro medido ao vivo nas Pages na auditoria das 05:30: overflow horizontal de 80px em 1024px e tablet paisagem (botões .nivel escalonados até 1104px).
Correção na mesma passada, na raiz: largura do .nivel desconta o próprio deslocamento do escalonamento (variável por posição), preservando a composição balcão de retirada do AUD-01 de 20/12. Regressão nomeada
pelo erro em `tests/overflow-nivel-1024.test.ts`. Verificação local renderizada em
320/390/768/1024/1440px: overflowX=0 em todas as larguras, console
sem erro novo e screenshot da largura que falhou olhado. Suíte:
vitest 68 passed (9 arquivos); screenshot 1024 olhado, prateleira escalonada íntegra dentro da página. Demais auditores mantidos conforme a base mecânica das
04:40, sem mudança nesta passada além do layout (e do CLS onde
nomeado).

| Auditor | Veredito | Evidência |
|---|---|---|
| AUD-01 Design/personalidade | PASSA (mantido) | Identidade preservada; correção só de largura/altura reservada, sem trocar composição. |
| AUD-02 Layout visual | PASSA | Overflow corrigido na raiz e provado overflowX=0 em 320/390/768/1024/1440px, screenshot da largura que falhou olhado. |
| AUD-03 UX/navegação/responsivo | PASSA (mantido) | Fluxo inalterado; conteúdo largo acessível por rolagem no próprio bloco focável onde aplicável. |
| AUD-04 Acessibilidade/performance | PASSA | Sem regressão de foco/contraste; CLS medido localmente onde nomeado acima, dentro de 0,1. |
| AUD-05 Front-end/console | PASSA (mantido) | Console sem erro novo na verificação local renderizada. |
| AUD-06 Back-end/API/dados/segurança | PASSA (mantido) | Nenhum contrato, dado ou superfície de segurança alterado. |
| AUD-07 Full-stack/contratos | PASSA (mantido) | Suíte local verde; nenhum contrato alterado. |
| AUD-08 Arsenal/referências | PASSA (mantido) | Referências e identidade registradas nas seções anteriores, preservadas. |
| AUD-09 Cético independente | PASSA (mantido) | Medição repetida após a correção na largura que falhou e nas demais; segunda verificação da auditoria das 05:30 confere o resultado publicado. |
