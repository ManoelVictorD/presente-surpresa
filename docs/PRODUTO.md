# Produto: Presente Surpresa

Dor real: o golpe do presente surpresa em aplicativo de mensagens pede o
código de 6 dígitos e rouba a conta da vítima (alertas de dezembro de
2026). Quem mais cai é quem recebe a conversa sem repertório: pais, avós e
familiares que não querem estragar a surpresa.

Produto: jogo de caixa de mensagens em linguagem simples. Rodadas com
conversas simuladas (presente, entregador, código, urgência, foto de perfil
conhecida, pedido para não contar, link externo), escolha entre ação segura
e arriscada, feedback que explica o sinal, placar, níveis, revisão final
dos sinais e modo treino para a família. Acessível por teclado, sem coletar
dado e sem pedir código real em nenhum campo. Simulação declarada, sem
marca de mensageiro como se fosse oficial.

Diferencial: treina a decisão dentro da conversa, incluindo conversas
verdadeiras para não ensinar bloqueio indiscriminado, e termina com a regra
única que resolve o golpe: código de confirmação nunca se passa.

## ESP-01 Produto: práticas vigentes (passada de 27/12/2026)

Registro de produto sem número inventado: hipótese aparece como hipótese, sem amostra, usuário ou métrica afirmada. Medição é local quando existir, sem telemetria de terceiros. As oito práticas desta passada: feature toggles com ciclo de vida, árvore de oportunidade e solução com North Star, Kano, CD3, pré-mortem, mapeamento de suposições, mapa de impacto e teste de porta falsa.

### Feature toggles com ciclo de vida

Fonte: Hodgson e Fowler, Feature Toggles. Todo toggle admitido tem tipo, dono, prazo ou condição de remoção e teste nos dois estados; experimento só liga com hipótese e métrica de guarda registradas antes.

| Toggle | Tipo | Dono | Remoção | Teste nos dois estados |
|---|---|---|---|---|
| modo treino para a família, sem placar e com dica | liberação | mantenedor | remover se o treino guiado virar o caminho único consolidado | com dica e sem dica, a mesma conversa mantém o retorno seguro |
| recordes locais apagáveis na aba Recordes | ops | mantenedor | sem remoção, é a saída de privacidade revisada a cada formato de recorde | recorde gravado só no aparelho e apagado pela aba, conferidos |

### Árvore de oportunidade e solução (OST)

North Star (definição registrada, sem telemetria afirmada): rodadas concluídas em que a pessoa recusa passar o código de 6 dígitos nas conversas de golpe e mantém as conversas verdadeiras sem bloqueio, com a revisão final dos sinais lida. Definição registrada sem telemetria coletada hoje; métrica como hipótese e instrumentação futura local, sem inventar dado.

Oportunidades a partir da dor real:
- a conversa chega com pressa ou segredo e a pessoa não quer estragar a surpresa
- foto conhecida em número novo passa confiança que o número não merece
- treino que só mostra golpe ensina a bloquear a família de verdade
- o pedido do código parece detalhe da entrega, não a entrega da conta

Soluções comparadas:

| Solução | Decisão | Motivo |
|---|---|---|
| jogo de caixa de mensagens com conversas de golpe e verdadeiras misturadas | adotada | treina a decisão dentro da conversa, sem campo para código real |
| cartilha de sinais para ler antes | descartada | não treina a decisão sob pressa simulada |
| simulação pedindo um código de exemplo digitado | descartada | cria o hábito que o produto quer desfazer |

Hipótese e teste de suposição com limiar antes de construir: misturar conversa verdadeira com golpe faz a pessoa recusar o código sem bloquear quem é da família. Teste: rodada de nível 1 com conversa verdadeira e pedido de código; limiar hipotético de recusar o código e não bloquear a conversa verdadeira. Sem amostra coletada.

### Kano (hipótese, sem amostra)

Classificação hipotética com 10 itens, 2 por classe nas classes obrigatória, desempenho, atrativa, indiferente e reversa, sem questionário aplicado e sem coeficiente inventado. Regra de decisão: obrigatória incompleta reprova lançamento; indiferente e reversa só permanecem ou são recusadas com a justificativa registrada.

| Funcionalidade | Classe Kano | Justificativa |
|---|---|---|
| nenhum campo para digitar código real | obrigatória | campo de código criaria o hábito do golpe |
| retorno em linguagem simples com o sinal e a conduta segura | obrigatória | sem explicação, o acerto vira sorte |
| 3 níveis com 6, 8 e 10 conversas | desempenho | mais conversa por nível, mais repertório de sinal |
| placar com sequência de acertos | desempenho | aproxima o treino da decisão repetida |
| modo treino para a família, sem placar e com dica | atrativa | traz quem mais cai para treinar sem vergonha |
| revisão final dos sinais da rodada | atrativa | fecha a regra única depois da prática |
| tema visual da caixa de mensagens | indiferente | não decide o código; justificativa registrada |
| recorde decorativo por nível | indiferente | ajuda pouco além do placar; mantido só com custo baixo |
| pedir o código real para validar a lição | reversa | é o gesto do golpe; recusado |
| conta com cadastro para guardar recorde | reversa | dado pessoal sem necessidade; recusada |

### CD3: custo de atraso dividido pela duração

Custo de atraso por semana em ordem de grandeza declarada como estimativa de produto, unidade relativa própria deste repo, sem dado financeiro medido. Duração até resultado utilizável em semanas, também estimada. Fila ordenada da maior para a menor razão; dependência obrigatória e item de data fixa não são substituídos pela razão. Recalcular quando escopo ou prazo mudar.

| Item candidato | Custo de atraso por semana (estimativa) | Duração até utilizável (semanas, estimativa) | CD3 |
|---|---:|---:|---:|
| rodada nova com entregador que pede foto do documento | 11 | 2 | 5,5 |
| guia curto para mostrar o jogo aos pais sem placar | 7 | 1,5 | 4,67 |
| conversa de link para confirmar fora do aplicativo, variante nova | 9 | 2,5 | 3,6 |
| revisão final imprimível dos sinais para a geladeira | 5 | 2 | 2,5 |
| nível extra só com foto conhecida em número novo | 6 | 3 | 2 |

### Pré-mortem

Premissa: daqui a um ano o produto fracassou de forma espetacular e pública. Causas plausíveis específicas escritas antes da discussão, cada uma convertida em mitigação, sinal de alerta precoce ou decisão registrada, com dono da mitigação:

- Causa: pessoa decora as conversas e acerta sem aprender o sinal. Resposta: mitigação: conversas verdadeiras misturadas e revisão do sinal, não da resposta; dono: mantenedor.
- Causa: golpe muda o roteiro e o jogo fica velho. Resposta: sinal precoce: frescor da fonte com validade; decisão: conversa nova entra com fonte datada; dono: mantenedor.
- Causa: jogador sai bloqueando a família de verdade. Resposta: mitigação: conversa verdadeira presente e retorno que separa sinal de pessoa; dono: mantenedor.
- Causa: simulação é confundida com aplicativo oficial. Resposta: mitigação: simulação declarada e nenhuma marca de mensageiro como oficial; dono: mantenedor.
- Causa: recorde local guarda dado além do placar. Resposta: sinal precoce: sanitização defensiva do armazenamento local; decisão: recorde mínimo e apagável; dono: mantenedor.

### Mapeamento de suposições

Cada crença classificada em desejabilidade, viabilidade ou factibilidade e posicionada por importância e evidência observável. O quadrante importante e sem evidência é testado primeiro pelo teste mais barato registrado; opinião sem observação conta como ausência de evidência. Decisão de perseverar, pivotar ou encerrar registrada com o resultado do teste.

| Suposição | Tipo | Importância | Evidência | Teste mais barato do quadrante importante sem evidência | Decisão registrada |
|---|---|---|---|---|---|
| quem joga reconhece o pedido de código fora do jogo | desejabilidade | alta | baixa | conversa nova, fora das rodadas, apresentada depois do jogo | perseverar se recusar o código; reforçar a revisão se hesitar |
| conversa verdadeira evita o bloqueio indiscriminado | desejabilidade | alta | baixa | observar a ação na conversa verdadeira da rodada | perseverar misturado; ajustar o retorno se bloquear a família |
| linguagem simples basta para pais e avós | desejabilidade | alta | baixa | rodada em modo treino observada sem ajuda | perseverar; reescrever o retorno onde travar |
| teclado 1, 2, 3 e P cobre quem não usa o mouse | viabilidade | média | média | rodada inteira só pelo teclado | perseverar com foco visível; corrigir atalho que falhar |
| conversa nova entra sem quebrar nível e placar | factibilidade | média | média | adicionar conversa de exemplo e rodar a suíte | perseverar se o ciclo for curto |
| recorde só local é entendido como privacidade | viabilidade | média | baixa | abrir a aba Recordes e observar a reação ao apagar | perseverar local; explicar melhor se gerar desconfiança |

### Mapa de impacto

Objetivo mensurável no centro, atores que podem ajudar ou bloquear, impacto como mudança de comportamento observável, entregável ligado a impacto nomeado e suposição testável, sem entrega órfã. Fonte: Gojko Adzic, Impact Mapping. Replanejamento registrado quando o impacto for atingido ou a entrega não mover o comportamento.

Objetivo: rodadas concluídas em que a pessoa recusa passar o código de 6 dígitos nas conversas de golpe e mantém as conversas verdadeiras sem bloqueio, com a revisão final dos sinais lida.

| Ator | Impacto (comportamento observável) | Entregável | Suposição testável |
|---|---|---|---|
| filho ou neto que apresenta o jogo | coloca os pais para treinar no modo família | guia curto sem placar | o modo treino reduz a vergonha de errar |
| pessoa que recebe a conversa real | recusa o código e confirma pelo número conhecido | revisão final dos sinais | a regra única é lembrada sob pressa |
| família de verdade | não é bloqueada sem motivo depois do treino | conversas verdadeiras na rodada | o sinal separa golpe de parente |
| mantenedor | atualiza a conversa quando o roteiro do golpe muda | frescor da fonte com validade | a validade visível dispara a revisão |

### Teste de porta falsa

Candidata ainda sem demanda provada: botão de rodada para o golpe do entregador que pede foto do documento. Ponto de entrada real no lugar onde a necessidade aparece, sugerindo disponibilidade sem cobrar por algo inexistente. Fonte: Testing Business Ideas, seção 2.5 Fake Door.

- Hipótese declarada antes da exposição: quem já jogou quer treinar o roteiro novo antes de ele virar conversa real.
- Limiar de decisão definido antes da exposição: limiar definido antes da exposição: construir só se os pedidos de aviso superarem os cliques sem pedido na janela registrada, com os dois números anotados antes de decidir.
- Registro do resultado e retirada do artefato: registro: hipótese, limiar, expostos, cliques e pedidos anotados nesta seção ao fim da janela; sem exposição feita até 27/12/2026, nenhum número é afirmado. Aviso honesto no clique: ainda não existe, com pedido de aviso opcional e sem coleta. Retirada: a porta sai do ar ao fim da janela, construída ou não a rodada.
