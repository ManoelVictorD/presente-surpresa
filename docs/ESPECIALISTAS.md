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
