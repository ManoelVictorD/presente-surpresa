# Especialistas por disciplina: Presente Surpresa (ESP-01 a ESP-21)

Camada adicional aos auditores AUD-01 a AUD-09 e à auditoria mecânica.
Departamento sem superfície é N/A justificado, nunca pulado.

| ID | Departamento | Veredito | Referência, decisão e evidência |
| --- | --- | --- | --- |
| ESP-01 | Produto e requisitos | PASSA | Dor datada de dezembro de 2026; jogo que treina a decisão dentro da conversa, com treino para a família |
| ESP-02 | Arquitetura de software | PASSA | Motor puro sem DOM, storage isolado, UI com máquina de fases; decisões em docs/architecture.md |
| ESP-03 | UX, UI e design system | PASSA | Identidade de papelaria com tokens próprios; retorno explica o sinal onde o olho bate; baselines olhadas |
| ESP-04 | Front-end | PASSA | React 19 e TypeScript estrito; CSP sem rede; console zero; bundle com orçamento |
| ESP-05 | Back-end e API | N/A | Front estático local, sem servidor: superfície inexistente |
| ESP-06 | Dados e BI | N/A | Sem dataset nem dashboard; fonte do alerta com frescor executável |
| ESP-07 | Mobile | PASSA | Responsivo nos 3 viewports, manifest e service worker versionado |
| ESP-08 | Desktop | N/A | Sem app desktop empacotado: superfície inexistente |
| ESP-09 | IoT e embarcados | N/A | Sem firmware ou hardware: superfície inexistente |
| ESP-10 | Cloud, DevOps e SRE | PASSA | Workflows com permissões mínimas, timeout e custo zero; Pages por workflow |
| ESP-11 | Segurança ofensiva | PASSA | Abuse cases do domínio: simulação rotulada, sem campo de código, storage hostil sanitizado |
| ESP-12 | Segurança defensiva e AppSec | PASSA | CSP restritiva, canário A49, secret scanning, push protection, gitleaks e TruffleHog |
| ESP-13 | Privacidade, LGPD e governança de IA | PASSA | Zero coleta e zero transmissão; recordes locais apagáveis; sem IA própria |
| ESP-14 | QA e testes em todas as camadas | PASSA | Unidade, fuzz, UI, teclado, cobertura, mutação, visual, axe, overflow e console zero |
| ESP-15 | Performance | PASSA | Orçamento de bytes medido + 15%; fontes só latinas; sem data URI |
| ESP-16 | Acessibilidade | PASSA | axe zero, teclado completo, foco visível, reduced-motion, linguagem simples |
| ESP-17 | Código limpo e higiene | PASSA | Lint e typecheck reais; grep de resíduo do modelo limpo no nascimento |
| ESP-18 | Documentação e DX | PASSA | README, design, matriz, threat model, incidente, adversário e changelog em pt-BR |
| ESP-19 | Release e supply chain | PASSA | Lockfile, cooldown, dependency review, Socket, Scorecard, SHA + actions.lock |
| ESP-20 | Observabilidade e incidente | PASSA | Uptime, ZAP, frescor e mutação agendados; plano de incidente em docs |
| ESP-21 | Dados, ML e IA | N/A | Sem modelo, ML ou IA própria: superfície inexistente |

## ESP-01 Produto: passada de 27/12/2026

Veredito ESP-01: PASSA nesta passada, amarrado ao HEAD base `ae250eef4a24` relido no remoto antes da edição e ao commit filho direto desta passada, que contém este registro; o HEAD final publicado e o CI são conferidos no relatório do grupo H da passada de 27/12/2026 às 06:15. Aplicado em `docs/PRODUTO.md`, preservando tudo o que existia, as oito práticas: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star sem telemetria afirmada, Kano com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, CD3 com 5 candidatos ordenados pela razão com valores estimados próprios do repo, pré-mortem com 5 causas com mitigação e dono, mapeamento de suposições em desejabilidade, viabilidade e factibilidade com teste mais barato, mapa de impacto de Gojko Adzic com ator, impacto, entregável e suposição, e teste de porta falsa com hipótese, limiar prévio, registro do resultado e retirada do artefato. Nenhum número, usuário, métrica ou amostra inventado; hipótese registrada como hipótese. Vereditos existentes das demais disciplinas preservados sem alteração.

## Passada de 2026-12-30, práticas novas ESP-08 a ESP-14 (A196)

Base relida no remoto antes da edição: `8d9fd19fd5de11ea6136888ab7dec6c9dedbd671`. Produto em questão:
jogo de caixa de mensagens contra o golpe do presente surpresa e do código de 6 dígitos. Vereditos desta passada, só destas sete práticas:

| Prática | Veredito |
| --- | --- |
| ESP-08 | N/A |
| ESP-09 | N/A |
| ESP-10 | N/A |
| ESP-11 | N/A |
| ESP-12 | PASSA |
| ESP-13 | PASSA |
| ESP-14 | PASSA |

O treino contra o golpe do código de 6 dígitos tem nível, semente e sequência de acertos interagindo na pontuação, e o modelo de pares cruza os três níveis, sementes distintas e padrão de acerto: o oráculo exige partida com o tamanho do nível, conversa sem repetição dentro da partida, pontos só para acerto com bônus de sequência limitado e resumo coerente com as respostas. Par inviável declarado: nível fora dos três existentes não entra, porque o jogo não oferece esse estado para quem joga. Não há aplicativo desktop para macOS, dispositivo associado, rota web servida ou processo residente: é página estática jogada no navegador, então hardened runtime, suporte de dispositivo, adulteração de método e alerta de queima são N/A nomeados, com a decisão de queima registrada no SLO ao lado do orçamento de performance que já existia. O dado pessoal é pequeno e local, progresso e recorde no navegador, e mesmo assim o sigilo após apagar ou trocar de aparelho ficou operacional no PRIVACY.md, porque recorde de treino também conta história de quem jogou.

A análise de causa raiz ficou operacional no SECURITY.md, com registro
semeado pela correção confirmada de 2026-12-25 e processo de padrão,
busca de semelhante da mesma classe e atualização do processo. O teste
novo desta passada roda na suíte do repositório e mede a cobertura de
pares em vez de apenas afirmar que ela existe. Fonte das práticas:
baseline A196, com Apple Developer Documentation, NCSC, Google SRE
Workbook capítulo 5, OWASP WSTG-CONF-06, NIST SP 800-218 prática RV.3,
LGPD artigo 47 e NIST SP 800-142.

## ESP-15 a ESP-21 (2026-12-31)

Este jogo treina a pessoa a não passar o código de seis dígitos. Se a
aba do navegador misturar jogar com recordes, ou uma falha sumir sem
explicação, o treino perde a clareza justamente para quem mais precisa
dela. As sete práticas foram relidas hoje com esse público em vista.

| Prática | Veredito | Evidência ou superfície buscada |
|---|---|---|
| ESP-15 | N/A | A caixa de presente é SVG desenhado na página; raster só em ícone, captura de vitrine e baseline visual, em `index.html`, `src/` e `public/` |
| ESP-16 | PASSA | Jogar, sinais para revisar, recordes e regras e fontes põem título próprio por aba em `src/App.tsx`, sem placar de ninguém |
| ESP-17 | PASSA | O registro do service worker em `src/main.tsx` ganhou a justificativa no lugar e o conferidor de links explica o arquivo ilegível |
| ESP-18 | PASSA | `.env.example` novo com as variáveis de QA e carga, registrando que `BASE_URL` e `PROD` são do Vite; `.gitignore` já fechava `.env` e variantes |
| ESP-19 | PASSA | Dependency review restrito a pull request, action por SHA e severidade alta reprovando no `ci.yml` |
| ESP-20 | PASSA | `docs/SLO.md` chama pessoa só se a página ensinar o contrário do treino, com retirada ao alcance |
| ESP-21 | N/A | Não há modelo: as rodadas seguem regras fixas de sinais do golpe em `src/lib/`, treino aqui é da pessoa, não de máquina |

Nenhum título novo expõe recorde, e nenhum exemplo de ambiente traz
valor que possa ser confundido com código de verdade.
