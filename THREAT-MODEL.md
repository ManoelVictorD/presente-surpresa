# Modelo de ameaças: Presente Surpresa

Superfície: site estático local (React + Vite) no GitHub Pages. Sem
servidor, sem API, sem banco, sem conta, sem coleta. O dado local é só o
recorde no `localStorage`. Ameaças tratadas por item da baseline, com
prevenção, detecção, teste e evidência; N/A só por superfície inexistente.

| Ameaça | Prevenção | Detecção/teste |
| --- | --- | --- |
| XSS por texto de conversa ou recorde adulterado | JSX escapa por padrão; `innerHTML` proibido por lint (A88); sanitização do storage | ESLint, `tests/storage.test.ts`, fuzz |
| Framing/clickjacking | Frame-buster clássico no head; CSP sem diretiva de framing via meta (console silencioso) | Gate visual e console-check |
| Vazamento de dado | `connect-src 'none'`, sem telemetria, sem campo de código real | CSP no `index.html`, teste de ausência de input |
| Supply chain | Lockfile, cooldown de 7 dias, ações por SHA + actions.lock, dependency review | CI, Socket, Scorecard, zizmor |
| Segredo no repositório | Gitleaks estendendo a config padrão, TruffleHog, push protection | CI e settings do repo |
| Confusão com aplicativo real | Simulação declarada no topo, na conversa e no README; sem marca de mensageiro | Revisão visual das baselines |
| Ensinar conduta errada | Ação segura única por conversa, retorno explicativo, conversas verdadeiras no mix | `tests/engine.test.ts` |
| Fonte do alerta envelhecida | Frescor com validade de 180 dias e workflow semanal | `scripts/check-frescor.mjs` |

Itens A57 a A64 (abuso de agente/ferramenta, injeção de prompt, exfiltração
e superfícies de IA): N/A por superfície inexistente, pois o jogo não tem
agente, ferramenta, modelo de IA nem entrada de texto livre. A entrada do
jogador é só a escolha entre três ações fixas e teclas 1, 2, 3 e P.

Canário A49: token plantado de verdade no nascimento (19/12/2026), com URL
https neste arquivo e no README, nunca acessada, conferida pelo workflow
`canary-trava`.

<!-- canário A49 (tripwire de detecção): https://hjp0rv3pd72xdfniq66k76130.canarytokens.com/ -->
