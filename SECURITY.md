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
