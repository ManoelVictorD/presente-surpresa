# Auditoria especializada: Presente Surpresa (nascimento, 19/12/2026)

Nove auditores dedicados (AUD-01 a AUD-09). PASSA significa verificado com
evidência executável; N/A só por superfície inexistente, com motivo.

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

## AUD-09: olhar cético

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
