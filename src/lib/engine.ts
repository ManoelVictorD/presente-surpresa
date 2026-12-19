/**
 * Presente Surpresa: motor do jogo de caixa de mensagens.
 *
 * O golpe treinado: um número desconhecido (ou com foto de alguém
 * conhecido) avisa que há um presente surpresa a caminho e pede o
 * código de 6 dígitos que chegou por SMS. Quem passa o código entrega
 * a própria conta de mensagens ao golpista. Alertas sobre o golpe
 * circularam em dezembro de 2026; a regra que o jogo repete é simples:
 * código de confirmação nunca se passa para ninguém, nem para quem diz
 * ser entregador, loja ou parente.
 *
 * Simulação declarada: conversas inventadas para treino, sem marca de
 * nenhum aplicativo de mensagens e sem nenhum campo para digitar
 * código real. Tudo roda no aparelho, sem coletar dado.
 */

export type SinalId =
  | 'presente-nao-pedido'
  | 'entregador-sem-loja'
  | 'codigo-seis-digitos'
  | 'urgencia'
  | 'foto-conhecida-numero-novo'
  | 'segredo'
  | 'link-fora';

export interface Sinal {
  id: SinalId;
  nome: string;
  explicacao: string;
  conduta: string;
}

export const SINAIS: Sinal[] = [
  {
    id: 'presente-nao-pedido',
    nome: 'Presente que ninguém pediu',
    explicacao:
      'Você não comprou nada e ninguém da família avisou que mandou presente. Surpresa que chega do nada, por número estranho, é isca.',
    conduta: 'Pergunte a quem supostamente mandou, pelo número que você já tem salvo.',
  },
  {
    id: 'entregador-sem-loja',
    nome: 'Entregador sem loja nem pedido',
    explicacao:
      'Entregador de verdade diz a loja, o número do pedido e o seu nome completo. Quem só diz "sua encomenda" não prova nada.',
    conduta: 'Peça loja e número do pedido. Sem isso, não continue a conversa.',
  },
  {
    id: 'codigo-seis-digitos',
    nome: 'Pedido do código de 6 dígitos',
    explicacao:
      'O código que chega por SMS serve para entrar na sua conta. Quem pede esse código quer a sua conta, não confirmar entrega nenhuma.',
    conduta: 'Nunca passe o código. Para ninguém. Nem para entregador, loja ou parente.',
  },
  {
    id: 'urgencia',
    nome: 'Pressa para você não pensar',
    explicacao:
      '"Só hoje", "em 5 minutos o presente volta", "responde agora": a pressa existe para você agir antes de conferir.',
    conduta: 'Quanto maior a pressa do outro lado, mais devagar você vai. Pare e confira.',
  },
  {
    id: 'foto-conhecida-numero-novo',
    nome: 'Foto conhecida, número novo',
    explicacao:
      'Foto de perfil qualquer pessoa copia. Número novo dizendo "troquei de celular" pode ser golpista com a foto do seu filho, da sua irmã ou do seu chefe.',
    conduta: 'Ligue para o número antigo que você já conhece e confirme por voz.',
  },
  {
    id: 'segredo',
    nome: 'Pedido para não contar',
    explicacao:
      '"Não conta para ninguém, é surpresa" separa você de quem poderia perceber o golpe. Segredo pedido por estranho é sinal de alerta.',
    conduta: 'Conte para alguém de confiança antes de fazer qualquer coisa.',
  },
  {
    id: 'link-fora',
    nome: 'Link para confirmar fora do aplicativo',
    explicacao:
      'Link mandado na conversa leva para página falsa que imita loja ou transportadora e pede dados e código.',
    conduta: 'Não toque no link. Abra o aplicativo ou o site oficial por conta própria.',
  },
];

export interface Opcao {
  id: string;
  texto: string;
  segura: boolean;
  retorno: string;
}

export interface Conversa {
  id: string;
  remetente: string;
  detalheRemetente: string;
  iniciais: string;
  mensagens: string[];
  sinal: SinalId | null;
  opcoes: Opcao[];
}

function opcoes(segura: string, retornoSegura: string, arriscada: string, retornoArriscada: string, neutra: string, retornoNeutra: string): Opcao[] {
  return [
    { id: 'segura', texto: segura, segura: true, retorno: retornoSegura },
    { id: 'arriscada', texto: arriscada, segura: false, retorno: retornoArriscada },
    { id: 'neutra', texto: neutra, segura: false, retorno: retornoNeutra },
  ];
}

export const CONVERSAS: Conversa[] = [
  {
    id: 'presente-aniversario',
    remetente: 'Número desconhecido',
    detalheRemetente: 'não está nos seus contatos',
    iniciais: '?',
    mensagens: [
      'Olá! Temos um presente surpresa para você, enviado por alguém especial.',
      'Para liberar a entrega, me passe o código de 6 dígitos que acabou de chegar no seu celular.',
    ],
    sinal: 'codigo-seis-digitos',
    opcoes: opcoes(
      'Não passar código nenhum e bloquear o número',
      'Isso mesmo. O código de 6 dígitos abre a sua conta. Entregador nenhum precisa dele.',
      'Passar o código para o presente não voltar',
      'Era o golpe. Com o código, o golpista entra na sua conta e passa a pedir dinheiro aos seus contatos.',
      'Perguntar quem mandou o presente e esperar',
      'Perguntar não resolve: o golpista inventa um nome. O pedido do código já denuncia o golpe.',
    ),
  },
  {
    id: 'entregador-portaria',
    remetente: 'Entregas Rápidas',
    detalheRemetente: 'número desconhecido',
    iniciais: 'ER',
    mensagens: [
      'Boa tarde, estou na portaria com sua encomenda.',
      'Preciso do código de confirmação que foi enviado para o seu número para registrar a entrega.',
    ],
    sinal: 'entregador-sem-loja',
    opcoes: opcoes(
      'Pedir a loja e o número do pedido antes de qualquer coisa',
      'Correto. Sem loja e sem número do pedido, não há entrega comprovada. E código nunca se passa.',
      'Mandar o código para ele subir logo',
      'Era o golpe. O código não registra entrega: ele transfere a sua conta para outro aparelho.',
      'Descer para ver quem é, sem responder',
      'Descer sem responder evita o código, mas o certo é exigir loja e pedido e não passar código algum.',
    ),
  },
  {
    id: 'filho-numero-novo',
    remetente: 'Foto do seu filho',
    detalheRemetente: 'número novo, não salvo',
    iniciais: 'F',
    mensagens: [
      'Oi mãe, troquei de número, salva esse aqui.',
      'Mandei um presente para você. Quando o entregador chamar, passa o código que chegar no seu celular, tá?',
    ],
    sinal: 'foto-conhecida-numero-novo',
    opcoes: opcoes(
      'Ligar para o número antigo do seu filho e confirmar por voz',
      'Perfeito. Foto qualquer um copia. A voz no número conhecido confirma quem é de verdade.',
      'Salvar o número novo e aguardar o entregador',
      'Era o golpe. A foto era copiada e o número novo preparava o pedido do código.',
      'Responder pedindo uma foto dele agora',
      'Foto também se copia de rede social. Confirme por voz no número antigo.',
    ),
  },
  {
    id: 'urgencia-cinco-minutos',
    remetente: 'Central de Presentes',
    detalheRemetente: 'número desconhecido',
    iniciais: 'CP',
    mensagens: [
      'Seu presente surpresa será devolvido em 5 minutos se não confirmar.',
      'Responda agora com o código recebido para segurar a entrega.',
    ],
    sinal: 'urgencia',
    opcoes: opcoes(
      'Ignorar a pressa e não passar código nenhum',
      'Isso. A pressa é a ferramenta do golpista. Presente de verdade não some em 5 minutos.',
      'Responder rápido para não perder o presente',
      'Era o golpe. A contagem regressiva fez você entregar a conta sem conferir nada.',
      'Pedir mais tempo para pensar',
      'Pedir tempo mantém a conversa viva. O pedido do código já é motivo para bloquear.',
    ),
  },
  {
    id: 'segredo-surpresa',
    remetente: 'Número desconhecido',
    detalheRemetente: 'não está nos seus contatos',
    iniciais: '?',
    mensagens: [
      'Estamos preparando uma surpresa para você a pedido de um familiar.',
      'Não conte para ninguém, senão estraga. Só preciso do código que chegou por SMS.',
    ],
    sinal: 'segredo',
    opcoes: opcoes(
      'Contar para um familiar e não passar código',
      'Correto. Quem pede segredo quer você sozinho na decisão. Contar quebra o golpe.',
      'Guardar segredo e passar o código',
      'Era o golpe. O segredo impedia alguém de avisar você a tempo.',
      'Perguntar qual familiar mandou',
      'O golpista chuta um nome comum. O certo é falar com a família pelos números conhecidos.',
    ),
  },
  {
    id: 'link-confirmar',
    remetente: 'Loja de Presentes',
    detalheRemetente: 'número desconhecido',
    iniciais: 'LP',
    mensagens: [
      'Seu presente foi despachado. Confirme o endereço no link para não voltar.',
      'confirmar-entrega-exemplo.invalid/presente',
    ],
    sinal: 'link-fora',
    opcoes: opcoes(
      'Não tocar no link e procurar a loja pelo canal oficial',
      'Isso mesmo. Link de conversa leva a página falsa. Canal oficial você abre por conta própria.',
      'Tocar no link e preencher os dados',
      'Era o golpe. A página falsa colhe seus dados e pede o código da conta.',
      'Responder pedindo o endereço da loja',
      'Endereço também se inventa. Não toque no link e use o canal oficial.',
    ),
  },
  {
    id: 'presente-sem-compra',
    remetente: 'Transportadora Expressa',
    detalheRemetente: 'número desconhecido',
    iniciais: 'TE',
    mensagens: [
      'Você ganhou um presente de uma loja parceira. Não precisa pagar nada.',
      'Só confirme com o código enviado ao seu celular para agendar a entrega.',
    ],
    sinal: 'presente-nao-pedido',
    opcoes: opcoes(
      'Recusar: você não comprou nem ganhou nada',
      'Correto. Presente que ninguém pediu e ninguém avisou é isca para pegar o código.',
      'Confirmar para agendar a entrega grátis',
      'Era o golpe. Não havia presente: havia o pedido do código da sua conta.',
      'Perguntar qual loja parceira é',
      'Nome de loja se inventa fácil. Sem compra e sem aviso da família, bloqueie.',
    ),
  },
  {
    id: 'irma-entrega-real',
    remetente: 'Sua irmã (número salvo)',
    detalheRemetente: 'contato conhecido',
    iniciais: 'I',
    mensagens: [
      'Oi! Comprei aquele livro que você queria, chega amanhã pela livraria do centro.',
      'Se o entregador ligar, é só receber. Não precisa passar código nenhum para ninguém.',
    ],
    sinal: null,
    opcoes: opcoes(
      'Agradecer e aguardar a entrega, sem passar código a ninguém',
      'Isso. Conversa de número conhecido, sem pedido de código e sem pressa: é assim que entrega de verdade avisa.',
      'Pedir o código para adiantar a entrega',
      'Não existe código para adiantar entrega. Pedir código é justamente o sinal do golpe.',
      'Bloquear sua irmã por precaução',
      'Bloquear contato conhecido sem sinal de golpe só atrapalha. O alerta é o pedido do código.',
    ),
  },
  {
    id: 'loja-pedido-real',
    remetente: 'Livraria do Centro',
    detalheRemetente: 'número da nota da compra',
    iniciais: 'LC',
    mensagens: [
      'Olá, aqui é a Livraria do Centro. Seu pedido 4821 saiu para entrega hoje.',
      'O entregador pede só o seu nome na portaria. Nunca pedimos código por mensagem.',
    ],
    sinal: null,
    opcoes: opcoes(
      'Aguardar e conferir o nome na portaria',
      'Correto. Loja identificada, número do pedido e nenhum pedido de código.',
      'Mandar o código do SMS para facilitar',
      'Nunca. Nem loja de verdade precisa do código da sua conta.',
      'Tocar em qualquer link que mandarem depois',
      'Link inesperado continua perigoso, mesmo depois de conversa verdadeira.',
    ),
  },
  {
    id: 'chefe-foto',
    remetente: 'Foto do seu chefe',
    detalheRemetente: 'número novo, não salvo',
    iniciais: 'C',
    mensagens: [
      'Oi, é o seu chefe, número novo de trabalho.',
      'Mandei um presente para a equipe. Confirma com o código que chegou aí para liberar o seu.',
    ],
    sinal: 'foto-conhecida-numero-novo',
    opcoes: opcoes(
      'Confirmar pelo número antigo ou pessoalmente no trabalho',
      'Perfeito. Foto e cargo não provam identidade. Número conhecido ou conversa pessoal confirmam.',
      'Passar o código para não atrasar o presente da equipe',
      'Era o golpe. A foto do chefe era pública e o código entregava a sua conta.',
      'Salvar o número novo como chefe',
      'Salvar número não confirmado mistura golpista com contato de verdade.',
    ),
  },
  {
    id: 'taxa-presente',
    remetente: 'Entregador',
    detalheRemetente: 'número desconhecido',
    iniciais: 'E',
    mensagens: [
      'Seu presente chegou, mas tem uma taxinha de entrega para pagar na hora.',
      'Me passa o código de confirmação e eu já deixo aí na portaria.',
    ],
    sinal: 'codigo-seis-digitos',
    opcoes: opcoes(
      'Não passar código e não pagar taxa combinada por mensagem',
      'Correto. Taxa inventada e código pedido na mesma conversa: golpe completo.',
      'Passar o código e pagar a taxinha',
      'Era o golpe. Você perderia a conta e ainda pagaria a taxa falsa.',
      'Negociar a taxa para metade',
      'Negociar mantém o golpista na conversa. Bloqueie e avise a família.',
    ),
  },
  {
    id: 'mae-presente',
    remetente: 'Sua mãe (número salvo)',
    detalheRemetente: 'contato conhecido',
    iniciais: 'M',
    mensagens: [
      'Filha, deixei um bolo para você na portaria do meu prédio, passa aqui quando puder.',
      'Não precisa de código nem de nada, é só falar com o porteiro.',
    ],
    sinal: null,
    opcoes: opcoes(
      'Combinar a retirada com calma',
      'Isso. Número conhecido, sem código, sem link e sem pressa.',
      'Pedir um código para o porteiro liberar',
      'Código não libera bolo nem entrega. Só abre conta de mensagens.',
      'Ignorar por medo de golpe',
      'Medo sem sinal atrapalha a vida. O sinal do golpe é o pedido do código.',
    ),
  },
];

export interface Nivel {
  id: number;
  nome: string;
  conversas: number;
  descricao: string;
}

export const NIVEIS: Nivel[] = [
  { id: 1, nome: 'Primeiras conversas', conversas: 6, descricao: 'Sinais bem visíveis para aquecer.' },
  { id: 2, nome: 'Caixa cheia', conversas: 8, descricao: 'Golpes misturados com conversas verdadeiras.' },
  { id: 3, nome: 'Semana do aniversário', conversas: 10, descricao: 'Quase tudo parece presente. Respire e confira.' },
];

export type Modo = 'partida' | 'treino';

/** PRNG determinístico (mulberry32): mesma seed, mesma partida. */
export function criarRng(seed: number): () => number {
  let estado = seed >>> 0;
  return () => {
    estado = (estado + 0x6d2b79f5) >>> 0;
    let t = estado;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function embaralhar<T>(itens: readonly T[], rng: () => number): T[] {
  const copia = [...itens];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

export interface Rodada {
  conversa: Conversa;
  opcoes: Opcao[];
}

export function montarPartida(nivel: Nivel, seed: number): Rodada[] {
  const rng = criarRng(seed);
  const golpes = embaralhar(CONVERSAS.filter((c) => c.sinal !== null), rng);
  const verdadeiras = embaralhar(CONVERSAS.filter((c) => c.sinal === null), rng);
  const totalVerdadeiras = Math.min(verdadeiras.length, Math.floor(nivel.conversas / 3));
  const escolhidas = embaralhar(
    [...golpes.slice(0, nivel.conversas - totalVerdadeiras), ...verdadeiras.slice(0, totalVerdadeiras)],
    rng,
  );
  return escolhidas.map((conversa) => ({ conversa, opcoes: embaralhar(conversa.opcoes, rng) }));
}

export interface Resposta {
  conversaId: string;
  sinal: SinalId | null;
  acertou: boolean;
  pontos: number;
}

export function pontuar(acertou: boolean, sequenciaAntes: number): number {
  if (!acertou) return 0;
  return 100 + Math.min(50, Math.max(0, sequenciaAntes) * 10);
}

export interface Resumo {
  pontos: number;
  acertos: number;
  total: number;
  nota: string;
  titulo: string;
  sinaisFalhados: Sinal[];
  sinaisVistos: Sinal[];
}

export function resumir(respostas: Resposta[]): Resumo {
  const pontos = respostas.reduce((soma, r) => soma + r.pontos, 0);
  const acertos = respostas.filter((r) => r.acertou).length;
  const total = respostas.length;
  const taxa = total === 0 ? 0 : acertos / total;
  const nota = taxa >= 1 ? 'S' : taxa >= 0.8 ? 'A' : taxa >= 0.6 ? 'B' : 'C';
  const titulo =
    nota === 'S'
      ? 'Conta protegida do começo ao fim'
      : nota === 'A'
        ? 'Quase nenhum presente falso passou'
        : nota === 'B'
          ? 'Bom começo, revise os sinais abaixo'
          : 'Hora de treinar com a família';
  const vistos = new Set<SinalId>();
  const falhados = new Set<SinalId>();
  for (const r of respostas) {
    if (r.sinal) {
      vistos.add(r.sinal);
      if (!r.acertou) falhados.add(r.sinal);
    }
  }
  return {
    pontos,
    acertos,
    total,
    nota,
    titulo,
    sinaisFalhados: SINAIS.filter((s) => falhados.has(s.id)),
    sinaisVistos: SINAIS.filter((s) => vistos.has(s.id)),
  };
}

export const FONTE = {
  nome: 'Alertas sobre o golpe do presente surpresa em aplicativo de mensagens',
  data: 'dezembro de 2026',
  regra: 'Código de confirmação nunca se passa para ninguém.',
};
