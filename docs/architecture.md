# Arquitetura

Jogo estático local em React 19 + TypeScript estrito + Vite.

- `src/lib/engine.ts`: motor puro sem DOM. Sinais, conversas, níveis,
  partida determinística por seed (primeira partida com seed fixa para
  baseline visual estável), pontuação e resumo com revisão de sinais.
- `src/lib/storage.ts`: recordes locais com sanitização defensiva.
- `src/App.tsx`: interface com abas Jogar, Sinais para revisar, Recordes e
  Regras e fontes; máquina de fases início, jogando, retorno, pausa e fim.
- `scripts/`: gates executáveis de console silencioso, regressão visual
  com axe, mutação dirigida, orçamento de performance, frescor de fonte,
  teclado e formato.
- PWA: manifest e service worker versionado, só do próprio domínio.
- CSP `connect-src 'none'`: o aplicativo não faz nenhuma chamada de rede.
