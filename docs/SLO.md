# SLO

- Disponibilidade da página: monitorada pelo workflow de uptime.
- Console silencioso e gate visual verdes no CI a cada push.
- Orçamento de performance: dist até 403.549 bytes (medido + 15%).
- Frescor da fonte do alerta: revisão em até 180 dias, cobrada semanalmente.

## Alerta de queima multijanela, decisão de 2026-12-30

Prática N/A neste repositório por superfície inexistente, com decisão e
números em vez de alerta fingido. O jogo é página estática com orçamento de performance medido em bytes, sem processo residente: são 0 servidores do projeto e nenhuma sonda de disponibilidade própria. A verificação da página mede publicação e console. Se um dia houver placar com servidor, o gatilho é orçamento de erro declarado e alerta multijanela antes de aceitar a primeira pontuação remota. Quando o gatilho
acontecer, o desenho é o do Google SRE Workbook, capítulo 5: queima
acima do limiar na janela longa e na curta ao mesmo tempo, janela curta
perto de um doze avos da longa, chamado imediato só para queima rápida
e tarefa para queima lenta, com precisão, cobertura e tempos de
detecção e rearme medidos.
