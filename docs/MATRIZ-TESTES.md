# Matriz de testes: Presente Surpresa

Cada camada aplicável tem teste executável ou N/A por superfície
inexistente, com motivo escrito. Menção em documento não conta.

| Camada | Como é testada | Comando/gate |
| --- | --- | --- |
| Unidade (motor) | Sinais, conversas, ação segura única, níveis, seed determinística, pontuação, resumo e notas | `npm test` (`tests/engine.test.ts`) |
| Unidade (storage) | Sanitização, limite de 5, dado corrompido e gigante, storage que lança | `npm test` (`tests/storage.test.ts`) |
| Fuzz | Seeds extremas, listas vazias, sequências absurdas, lixo no storage | `npm test` (`tests/fuzz.test.ts`) |
| Componente/UI | Partida completa, treino para a família com dica, recorde gravado e apagado, abas, pausa, revisão final | `npm test` (`tests/App.test.tsx`) |
| Teclado | 1, 2 e 3 respondem; P pausa e continua | `tests/App.test.tsx` + `npm run teclado-check` |
| Bootstrap | `main.tsx` monta no `#root` e falha claro sem ele | `tests/main.test.tsx` |
| Cobertura | v8 sobre `src/lib`, `App.tsx` e `main.tsx`, threshold medido | `npm run test:coverage` |
| Mutação | 7 mutantes dirigidos, break de 100% | `npm run mutation` + workflow semanal |
| Tipos e lint | TypeScript estrito; ESLint com proibição de `innerHTML` | `npm run typecheck`, `npm run lint` |
| Build e performance | Vite produção; orçamento de bytes medido + 15% | `npm run build`, `npm run perf-budget` |
| Console silencioso | Chromium jogando o nível 1 inteiro e as 4 abas, zero mensagens | `npm run console-check` |
| Regressão visual e axe | Baselines 1440x900, 768x1024 e 390x844 olhadas; axe zero critical/serious; overflow zero | `npm run visual-check` |
| Frescor de dados | Fonte, data e validade do alerta conferidos no código | `npm run check:frescor` + workflow semanal |
| Segurança estática | CodeQL, Semgrep, gitleaks, TruffleHog, Trivy, zizmor, SBOM | CI |
| Supply chain | Dependency review, Socket, Scorecard, Dependabot com cooldown, ações por SHA + actions.lock | CI e agendados |
| DAST e uptime | ZAP baseline e monitoramento do Pages | workflows agendados |
| Canário A49 | URL https no README e no THREAT-MODEL, nunca acessada | workflow `canary-trava` |

## N/A por superfície inexistente

- Integração com API e banco, contrato, carga e migração: não há servidor,
  API nem banco.
- Firmware, HIL, embarcados e mobile nativo: superfície inexistente.
- Testes de ataque a IA (injeção de prompt, exfiltração, abuso de
  ferramenta): sem superfície de IA, sem entrada de texto livre.
- Pagamento: proibido por desenho; não há campo de código nem de pagamento.
