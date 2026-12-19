# Dicionário de dados

Único dado persistido: recordes no `localStorage`, chave
`presente-surpresa:recordes:v1`, no máximo 5 itens.

| Campo | Tipo | Regra |
| --- | --- | --- |
| pontos | número | inteiro entre 0 e 100000 |
| acertos | número | inteiro entre 0 e 100 |
| total | número | inteiro entre 0 e 100 |
| nivel | número | 1 a 3 |
| modo | texto | nome do nível, até 60 caracteres |
| data | texto | data ISO curta, até 40 caracteres |

Leitura sempre sanitizada: item inválido é corrigido ou descartado.
