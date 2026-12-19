# Resposta a incidente: Presente Surpresa

Superfície pequena: site estático sem dado de usuário. Incidentes
prováveis: dependência vulnerável, workflow comprometido, página fora do
ar ou conteúdo de treino desatualizado.

1. Confirmar o fato na fonte: CI, alertas do Dependabot, uptime e Pages.
2. Conter: reverter o commit pelo histórico do GitHub ou republicar a
   última versão boa pelo workflow de Pages.
3. Corrigir na mesma passada: atualizar dependência, ajustar conversa ou
   fonte, rodar a suíte completa e os gates visuais.
4. Registrar no CHANGELOG e, se houver dado de usuário envolvido (não há
   coleta por desenho), comunicar no README.
