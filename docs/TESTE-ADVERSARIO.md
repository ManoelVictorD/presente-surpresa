# Teste adversário: Presente Surpresa

Tentativas feitas contra o próprio jogo no nascimento:

- Storage adulterado com JSON quebrado, texto gigante, tipos errados e
  storage que lança erro: sanitização devolve lista segura, sem quebrar.
- Seeds extremas e sequências absurdas no motor: partida sempre jogável,
  pontuação sempre finita.
- Procurar campo para digitar código: não existe nenhum input na interface,
  coberto por teste.
- Ação segura que manda passar código: proibida por teste em todas as
  conversas.
- XSS por texto de conversa: JSX escapa e `innerHTML` é proibido por lint.
- Framing da página: frame-buster clássico no head.
- Link da conversa simulada: domínio `.invalid`, não resolve e não é
  clicável na interface.
