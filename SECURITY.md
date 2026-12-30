# Segurança

Presente Surpresa é um jogo estático 100% local: sem servidor, sem conta,
sem coleta de dados e sem nenhum campo para digitar código de confirmação.

## Reportar vulnerabilidade

Use o relato privado de vulnerabilidades do GitHub (aba Security deste
repositório) ou o contato em `public/.well-known/security.txt`. Não abra
issue pública com detalhe explorável antes da correção.

## Práticas aplicadas

- CSP via meta com `default-src 'self'` e `connect-src 'none'`; proteção
  contra framing por script clássico no head.
- `innerHTML` proibido por lint; texto entra por JSX, que escapa por padrão.
- Recordes locais sanitizados na leitura: dado corrompido nunca quebra o jogo.
- Dependências com lockfile, Dependabot com cooldown de 7 dias, dependency
  review, CodeQL, Semgrep, gitleaks com config que estende a padrão,
  TruffleHog, Trivy, zizmor, SBOM e ações fixadas por SHA com actions.lock.
- Secret scanning e push protection habilitados no repositório.

## Análise de causa raiz de vulnerabilidade (SSDF RV.3), 2026-12-30

Registro vivo deste repositório. Toda vulnerabilidade confirmada entra
aqui com sintoma, causa raiz além do sintoma, correção, busca de
semelhante da mesma classe no restante do código e mudança de processo
quando a causa puder voltar. As causas são relidas em conjunto a cada
rotação de especialistas em busca de padrão, e padrão encontrado vira
trava mecânica ou item de checklist, nunca só recomendação.

Primeiro registro, confirmado em 2026-12-25 no commit
`c0ffb30`: verificadores do repositório abriam URL sem restringir
o esquema, alerta dynamic-urllib. Causa raiz: o código de verificação
confiava na URL de entrada e não tinha lista de esquemas permitidos,
porque nasceu como ferramenta interna e a fronteira de confiança não foi
nomeada. Correção: abridor restrito a HTTP e HTTPS. Busca de semelhante
nesta passada: varredura de abridores de URL e chamadas de rede em
scripts e src, sem outro abridor irrestrito encontrado. Processo
atualizado: verificador novo que busca rede declara esquemas permitidos
antes da primeira requisição.
