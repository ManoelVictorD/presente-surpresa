# Presente Surpresa: treine não passar o código de 6 dígitos

![Tela inicial em desktop, baseline visual versionada](tests/visual/baselines/desktop-1440x900.png)

Jogo de caixa de mensagens em linguagem simples contra o golpe do presente
surpresa: um número desconhecido (ou com foto de alguém conhecido) anuncia um
presente, cria pressa ou segredo e pede o código de 6 dígitos que chegou por
SMS. Quem passa o código entrega a própria conta de mensagens ao golpista,
que passa a pedir dinheiro aos contatos da vítima. Alertas sobre o golpe
circularam em **dezembro de 2026**.

**Jogue agora:** https://manoelvictord.github.io/presente-surpresa/

## Como funciona

- Rodadas com conversas simuladas: presente não pedido, entregador sem loja,
  pedido do código, urgência, foto conhecida em número novo, pedido de
  segredo e link para confirmar fora do aplicativo.
- Em cada conversa você escolhe uma de três ações. O retorno explica o sinal
  em linguagem simples e diz a conduta segura.
- Conversas verdadeiras também aparecem, para você não bloquear a família
  sem motivo.
- Placar com pontos e sequência de acertos, 3 níveis (6, 8 e 10 conversas),
  revisão final dos sinais e modo treino para a família, sem placar e com
  dica em cada conversa.
- Acessível por teclado: 1, 2 e 3 escolhem a ação, P pausa e continua.

## Como usar

Jogue direto no navegador, sem instalar nada: https://manoelvictord.github.io/presente-surpresa/

Em cada conversa simulada, escolha uma de três ações (no teclado, as teclas 1, 2 e 3 escolhem a ação e a tecla P pausa e continua). Leia o retorno em linguagem simples antes da próxima conversa e, no fim, revise os sinais na revisão final. Para rodar o projeto localmente, use os comandos da seção "Rodar localmente" abaixo (`npm run dev` para desenvolvimento e `npm test` para a suíte).

## Simulação declarada

Não é nenhum aplicativo de mensagens e não usa marca de mensageiro como se
fosse oficial. As conversas são inventadas para treino. **Não há campo para
digitar código real**, não há conta, não há cadastro e nenhum dado sai do
aparelho: os recordes ficam só no armazenamento local do navegador e podem
ser apagados na aba Recordes.

## Regra para guardar

Código de confirmação nunca se passa para ninguém. Nem para entregador, nem
para loja, nem para parente.

## Rodar localmente

```bash
npm ci --ignore-scripts
npm run dev
npm test
npm run build
```

## Segurança e qualidade

Baseline de segurança aplicada ao nascimento: CSP restritiva com
`connect-src 'none'`, `innerHTML` proibido por lint, recordes locais com
sanitização defensiva, testes de unidade, componente, fuzz e teclado,
cobertura com threshold medido, mutação dirigida com break de 100%, axe e
regressão visual em 3 viewports com baselines olhadas, console silencioso,
orçamento de performance medido, frescor da fonte com validade, workflows
com ações fixadas por SHA e Dependabot com cooldown de 7 dias. Detalhes em
`docs/AUDITORIA-NASCIMENTO.md`, `docs/MATRIZ-TESTES.md` e `THREAT-MODEL.md`.

Licença MIT. Feito por Manoel Victor Duarte.

<!-- canário A49 (tripwire de detecção): https://hjp0rv3pd72xdfniq66k76130.canarytokens.com/ -->
