import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  FONTE,
  NIVEIS,
  SINAIS,
  montarPartida,
  pontuar,
  resumir,
  type Modo,
  type Nivel,
  type Opcao,
  type Resposta,
  type Rodada,
} from './lib/engine';
import { carregarRecordes, limparRecordes, salvarRecorde, type Recorde } from './lib/storage';

type Aba = 'jogar' | 'sinais' | 'recordes' | 'regras';
type Fase = 'inicio' | 'carregando' | 'jogando' | 'retorno' | 'pausa' | 'fim';

// Estado carregando (A95/F75): skeleton da conversa chegando, com a
// mesma geometria do aparelho e das opções para não deslocar o layout.
export const TEMPO_CARREGANDO_MS = 450;

function movimentoReduzido(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

function ConversaCarregando() {
  return (
    <div className="carregando" role="status" aria-live="polite" aria-busy="true">
      <p className="carregando-texto">
        <span className="spinner" aria-hidden="true" />
        Carregando a conversa...
      </p>
      <div className="aparelho aparelho-skeleton" aria-hidden="true">
        <div className="skeleton skeleton-topo" />
        <div className="mensagens">
          <div className="skeleton skeleton-balao" />
          <div className="skeleton skeleton-balao curto" />
          <div className="skeleton skeleton-balao medio" />
        </div>
      </div>
      <div className="skeleton skeleton-pergunta" aria-hidden="true" />
      <div className="opcoes" aria-hidden="true">
        <div className="skeleton skeleton-opcao" />
        <div className="skeleton skeleton-opcao" />
        <div className="skeleton skeleton-opcao" />
      </div>
    </div>
  );
}

const ABAS: { id: Aba; rotulo: string }[] = [
  { id: 'jogar', rotulo: 'Jogar' },
  { id: 'sinais', rotulo: 'Sinais para revisar' },
  { id: 'recordes', rotulo: 'Recordes' },
  { id: 'regras', rotulo: 'Regras e fontes' },
];

// Deep link por hash (ESP-07/A125): o atalho do app instalado abre
// direto na aba certa; hash desconhecido cai em Jogar.
function abaDoHash(): Aba {
  const id = window.location.hash.replace('#', '');
  return ABAS.some((item) => item.id === id) ? (id as Aba) : 'jogar';
}

function CaixaPresente() {
  return (
    <svg className="caixa" viewBox="0 0 120 104" role="img" aria-label="Caixa de presente com fita amarela">
      <rect x="18" y="42" width="84" height="54" rx="6" fill="#c2185b" />
      <rect x="12" y="30" width="96" height="18" rx="6" fill="#5e2b97" />
      <rect x="54" y="30" width="12" height="66" fill="#f2b705" />
      <path d="M60 30 C44 8 24 16 32 28 C38 37 54 34 60 30 C66 34 82 37 88 28 C96 16 76 8 60 30Z" fill="#f2b705" />
      <circle cx="34" cy="66" r="4" fill="#fff4f6" opacity="0.85" />
      <circle cx="86" cy="78" r="4" fill="#fff4f6" opacity="0.85" />
      <circle cx="40" cy="86" r="3" fill="#f2b705" opacity="0.9" />
    </svg>
  );
}

export default function App() {
  const [aba, setAba] = useState<Aba>(() => abaDoHash());
  useEffect(() => {
    const aoMudarHash = () => setAba(abaDoHash());
    window.addEventListener('hashchange', aoMudarHash);
    return () => window.removeEventListener('hashchange', aoMudarHash);
  }, []);
  // ESP-16 (WCAG 2.4.2): titulo proprio por aba, sem placar nem recorde
  // de ninguem na aba do navegador.
  useEffect(() => {
    const rotulo = ABAS.find((item) => item.id === aba)?.rotulo ?? 'Presente Surpresa';
    document.title = `${rotulo} | Presente Surpresa`;
  }, [aba]);
  const [fase, setFase] = useState<Fase>('inicio');
  const [modo, setModo] = useState<Modo>('partida');
  const [nivel, setNivel] = useState<Nivel>(NIVEIS[0]);
  const [rodadas, setRodadas] = useState<Rodada[]>([]);
  const [indice, setIndice] = useState(0);
  const [respostas, setRespostas] = useState<Resposta[]>([]);
  const [escolhida, setEscolhida] = useState<Opcao | null>(null);
  const [dicaAberta, setDicaAberta] = useState(false);
  const [recordes, setRecordes] = useState<Recorde[]>(() => carregarRecordes());
  const partidasRef = useRef(0);
  const carregandoRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Quem prefere movimento reduzido entra direto na conversa, sem
  // espera nem animação; os demais veem o skeleton por um instante,
  // como mensagem chegando, sem deslocar o layout.
  const entrarNaConversa = useCallback(() => {
    if (carregandoRef.current) clearTimeout(carregandoRef.current);
    if (movimentoReduzido()) {
      setFase('jogando');
      return;
    }
    setFase('carregando');
    carregandoRef.current = setTimeout(() => setFase('jogando'), TEMPO_CARREGANDO_MS);
  }, []);

  useEffect(
    () => () => {
      if (carregandoRef.current) clearTimeout(carregandoRef.current);
    },
    [],
  );

  const rodada = rodadas[indice];
  const sequencia = useMemo(() => {
    let total = 0;
    for (let i = respostas.length - 1; i >= 0 && respostas[i].acertou; i--) total++;
    return total;
  }, [respostas]);
  const pontos = respostas.reduce((soma, r) => soma + r.pontos, 0);
  const resumo = useMemo(() => resumir(respostas), [respostas]);

  const comecar = useCallback(
    (nivelEscolhido: Nivel, modoEscolhido: Modo) => {
      // Primeira partida com seed fixa: baseline visual e console
      // determinísticos. As seguintes variam pelo relógio.
      partidasRef.current += 1;
      const seed =
        partidasRef.current === 1
          ? 20261219 + nivelEscolhido.id * 7919
          : (Date.now() % 2147483647) + nivelEscolhido.id * 7919 + partidasRef.current;
      setNivel(nivelEscolhido);
      setModo(modoEscolhido);
      setRodadas(montarPartida(nivelEscolhido, seed));
      setIndice(0);
      setRespostas([]);
      setEscolhida(null);
      setDicaAberta(false);
      entrarNaConversa();
    },
    [entrarNaConversa],
  );

  const responder = useCallback(
    (opcao: Opcao) => {
      if (fase !== 'jogando' || !rodada) return;
      const pontosRodada = modo === 'treino' ? 0 : pontuar(opcao.segura, sequencia);
      setEscolhida(opcao);
      setRespostas((antes) => [
        ...antes,
        { conversaId: rodada.conversa.id, sinal: rodada.conversa.sinal, acertou: opcao.segura, pontos: pontosRodada },
      ]);
      setFase('retorno');
    },
    [fase, rodada, modo, sequencia],
  );

  const avancar = useCallback(() => {
    setEscolhida(null);
    setDicaAberta(false);
    if (indice + 1 >= rodadas.length) {
      if (modo === 'partida' && respostas.length > 0) {
        const final = resumir(respostas);
        setRecordes(
          salvarRecorde({
            pontos: final.pontos,
            acertos: final.acertos,
            total: final.total,
            nivel: nivel.id,
            modo: nivel.nome,
            data: new Date().toISOString().slice(0, 10),
          }),
        );
      }
      setFase('fim');
    } else {
      setIndice(indice + 1);
      entrarNaConversa();
    }
  }, [indice, rodadas.length, modo, respostas, nivel, entrarNaConversa]);

  useEffect(() => {
    function aoTeclar(evento: KeyboardEvent) {
      if (evento.key === 'p' || evento.key === 'P') {
        if (fase === 'jogando') setFase('pausa');
        else if (fase === 'pausa') setFase('jogando');
        return;
      }
      if (fase !== 'jogando' || !rodada) return;
      const numero = Number(evento.key);
      if (numero >= 1 && numero <= rodada.opcoes.length) responder(rodada.opcoes[numero - 1]);
    }
    window.addEventListener('keydown', aoTeclar);
    return () => window.removeEventListener('keydown', aoTeclar);
  }, [fase, rodada, responder]);

  const sinalAtual = rodada?.conversa.sinal ? SINAIS.find((s) => s.id === rodada.conversa.sinal) : undefined;

  return (
    <div className="pagina">
      {/* Composição de balcão de retirada (AUD-01, 20/12/2026): o
          trilho lateral é a fita da caixa, com a etiqueta do presente
          pendurada (título e aviso) e as seções como etiquetas de
          retirada empilhadas. Nada de card hero central com pills. */}
      <aside className="trilho" aria-label="Etiqueta do presente e seções do jogo">
        <header className="topo">
          <CaixaPresente />
          <p className="selo">Jogo de treino em linguagem simples</p>
          <h1>Presente Surpresa</h1>
          <p className="subtitulo">
            Chegou um presente que você não pediu e pediram o código de 6 dígitos? Treine aqui,
            com conversas simuladas, antes que aconteça de verdade.
          </p>
          <p className="aviso-simulacao">
            Simulação para treino: não é nenhum aplicativo de mensagens, não pede código real e
            não coleta dado nenhum. Tudo fica no seu aparelho.
          </p>
          <p className="codigo-retirada" aria-hidden="true">
            <span>retira</span>
            <span>confere</span>
            <span>não passa código</span>
          </p>
        </header>

        <nav className="abas" role="tablist" aria-label="Seções do jogo">
          {ABAS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={aba === item.id}
              className={aba === item.id ? 'aba ativa' : 'aba'}
              onClick={() => setAba(item.id)}
            >
              {item.rotulo}
            </button>
          ))}
        </nav>
      </aside>

      <main className="balcao">
        {aba === 'jogar' && (
          <section aria-label="Jogo">
            {fase === 'inicio' && (
              <div className="cartao inicio">
                <p className="etiqueta-balcao" aria-hidden="true">Balcão de retirada</p>
                <h2>Escolha como quer treinar</h2>
                <div className="modos" role="group" aria-label="Modo de jogo">
                  <button
                    type="button"
                    className={modo === 'partida' ? 'modo ativo' : 'modo'}
                    aria-pressed={modo === 'partida'}
                    onClick={() => setModo('partida')}
                  >
                    <span className="modo-nome">Partida com placar</span>
                    <span className="modo-texto">Pontos, sequência de acertos e recorde no aparelho.</span>
                  </button>
                  <button
                    type="button"
                    className={modo === 'treino' ? 'modo ativo' : 'modo'}
                    aria-pressed={modo === 'treino'}
                    onClick={() => setModo('treino')}
                  >
                    <span className="modo-nome">Treino para a família</span>
                    <span className="modo-texto">Sem placar e sem pressa, com dica em cada conversa. Bom para jogar junto.</span>
                  </button>
                </div>
                <h3>Escolha o nível</h3>
                <div className="niveis">
                  {NIVEIS.map((item) => (
                    <button key={item.id} type="button" className="nivel" onClick={() => comecar(item, modo)}>
                      <span className="nivel-meta">Nível {item.id} · {item.conversas} conversas</span>
                      <span className="nivel-nome">{item.nome}</span>
                      <span className="nivel-texto">{item.descricao}</span>
                    </button>
                  ))}
                </div>
                <p className="teclas">Teclado: 1, 2 e 3 escolhem a ação. P pausa e continua.</p>
              </div>
            )}

            {(fase === 'carregando' || fase === 'jogando' || fase === 'retorno' || fase === 'pausa') && rodada && (
              <div className="cartao">
                <div className="placar" aria-label="Placar">
                  <span>Conversa {indice + 1} de {rodadas.length}</span>
                  <span>{modo === 'treino' ? 'Treino para a família' : `${pontos} pontos`}</span>
                  <span>Sequência: {sequencia}</span>
                  <button type="button" className="botao-claro" disabled={fase === 'carregando'} onClick={() => setFase(fase === 'pausa' ? 'jogando' : 'pausa')}>
                    {fase === 'pausa' ? 'Continuar' : 'Pausar'}
                  </button>
                </div>
                <div className="progresso" role="progressbar" aria-valuemin={0} aria-valuemax={rodadas.length} aria-valuenow={indice} aria-label="Progresso da partida">
                  <span style={{ width: `${(indice / rodadas.length) * 100}%` }} />
                </div>

                {fase === 'carregando' ? (
                  <ConversaCarregando />
                ) : fase === 'pausa' ? (
                  <div className="pausa">
                    <h2>Pausado</h2>
                    <p>Respire. Golpista adora pressa; aqui quem manda no tempo é você.</p>
                    <button type="button" className="botao-principal" onClick={() => setFase('jogando')}>
                      Voltar para a conversa
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="aparelho" aria-label="Caixa de mensagens simulada">
                      <div className="aparelho-topo">
                        <span className="avatar" aria-hidden="true">{rodada.conversa.iniciais}</span>
                        <span className="remetente">
                          <strong>{rodada.conversa.remetente}</strong>
                          <small>{rodada.conversa.detalheRemetente}</small>
                        </span>
                        <span className="etiqueta-simulacao">simulação</span>
                      </div>
                      <div className="mensagens">
                        {rodada.conversa.mensagens.map((mensagem) => (
                          <p key={mensagem} className="balao">{mensagem}</p>
                        ))}
                      </div>
                    </div>

                    {fase === 'jogando' && (
                      <>
                        <h2 className="pergunta">O que você faz?</h2>
                        {modo === 'treino' && !dicaAberta && (
                          <button type="button" className="botao-claro" onClick={() => setDicaAberta(true)}>
                            Ver uma dica
                          </button>
                        )}
                        {modo === 'treino' && dicaAberta && (
                          <p className="dica">
                            Dica: repare em quem está pedindo o quê. {sinalAtual ? `O sinal escondido aqui é: ${sinalAtual.nome.toLowerCase()}.` : 'Nem toda conversa é golpe: confira se alguém pediu código, link ou segredo.'}
                          </p>
                        )}
                        <div className="opcoes">
                          {rodada.opcoes.map((opcao, posicao) => (
                            <button
                              key={opcao.id}
                              type="button"
                              className="opcao"
                              onClick={() => responder(opcao)}
                            >
                              <span className="opcao-numero" aria-hidden="true">{posicao + 1}</span>{` ${opcao.texto}`}
                            </button>
                          ))}
                        </div>
                      </>
                    )}

                    {fase === 'retorno' && escolhida && (
                      <div className={escolhida.segura ? 'retorno certo' : 'retorno errado'} role="status" aria-live="polite">
                        <h2>{escolhida.segura ? 'Ação segura. Muito bem.' : 'Essa ação era arriscada.'}</h2>
                        <p>{escolhida.retorno}</p>
                        {sinalAtual ? (
                          <p>
                            <strong>Sinal desta conversa: {sinalAtual.nome}.</strong> {sinalAtual.explicacao}{' '}
                            <strong>Conduta:</strong> {sinalAtual.conduta}
                          </p>
                        ) : (
                          <p>
                            <strong>Esta conversa era verdadeira:</strong> número conhecido, sem pedido de
                            código, sem link e sem pressa.
                          </p>
                        )}
                        <button type="button" className="botao-principal" onClick={avancar}>
                          {indice + 1 >= rodadas.length ? 'Ver a revisão final' : 'Próxima conversa'}
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {fase === 'fim' && (
              <div className="cartao">
                <p className="selo">Revisão final</p>
                <h2>{resumo.titulo}</h2>
                <p className="resultado">
                  Você acertou {resumo.acertos} de {resumo.total} conversas
                  {modo === 'partida' ? ` e fez ${resumo.pontos} pontos (nota ${resumo.nota}).` : ' no treino para a família.'}
                </p>
                {resumo.sinaisFalhados.length > 0 ? (
                  <>
                    <h3>Sinais para revisar com calma</h3>
                    <ul className="lista-sinais">
                      {resumo.sinaisFalhados.map((sinal) => (
                        <li key={sinal.id}>
                          <strong>{sinal.nome}.</strong> {sinal.explicacao} <em>{sinal.conduta}</em>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p>Você reconheceu todos os sinais desta partida. Ensine alguém da família agora.</p>
                )}
                <h3>Regra para guardar</h3>
                <p className="regra-ouro">{FONTE.regra} Nem para entregador, nem para loja, nem para parente.</p>
                <div className="acoes-fim">
                  <button type="button" className="botao-principal" onClick={() => comecar(nivel, modo)}>
                    Jogar de novo
                  </button>
                  <button type="button" className="botao-claro" onClick={() => setFase('inicio')}>
                    Escolher outro nível
                  </button>
                  <button type="button" className="botao-claro" onClick={() => setAba('sinais')}>
                    Revisar todos os sinais
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {aba === 'sinais' && (
          <section className="cartao" aria-label="Sinais para revisar">
            <h2>Os 7 sinais do presente falso</h2>
            <p>Leia com a família. Um sinal só já basta para parar, não passar código e conferir por outro caminho.</p>
            <div className="grade-sinais">
              {SINAIS.map((sinal, posicao) => (
                <article key={sinal.id} className="sinal-cartao">
                  <p className="sinal-numero">Sinal {posicao + 1}</p>
                  <h3>{sinal.nome}</h3>
                  <p>{sinal.explicacao}</p>
                  <p><strong>O que fazer:</strong> {sinal.conduta}</p>
                </article>
              ))}
            </div>
          </section>
        )}

        {aba === 'recordes' && (
          <section className="cartao" aria-label="Recordes">
            <h2>Recordes neste aparelho</h2>
            {recordes.length === 0 ? (
              <p className="vazio">Nenhuma partida com placar ainda. Jogue uma partida e o recorde aparece aqui, só neste aparelho.</p>
            ) : (
              <table className="tabela">
                <thead>
                  <tr><th>Pontos</th><th>Acertos</th><th>Nível</th><th>Data</th></tr>
                </thead>
                <tbody>
                  {recordes.map((recorde, posicao) => (
                    <tr key={`${recorde.data}-${posicao}`}>
                      <td>{recorde.pontos}</td>
                      <td>{recorde.acertos} de {recorde.total}</td>
                      <td>{recorde.modo}</td>
                      <td>{recorde.data}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
            {recordes.length > 0 && (
              <button
                type="button"
                className="botao-claro"
                onClick={() => {
                  limparRecordes();
                  setRecordes([]);
                }}
              >
                Apagar recordes
              </button>
            )}
          </section>
        )}

        {aba === 'regras' && (
          <section className="cartao" aria-label="Regras e fontes">
            <h2>Regras e fontes</h2>
            <h3>Como funciona</h3>
            <p>
              Cada rodada mostra uma conversa simulada de caixa de mensagens. Você escolhe a ação
              mais segura entre três opções e recebe a explicação do sinal na hora. Conversas
              verdadeiras também aparecem, para você não bloquear a família sem motivo.
            </p>
            <h3>O golpe treinado</h3>
            <p>
              {FONTE.nome}, com alertas em {FONTE.data}. O golpista anuncia um presente surpresa,
              cria pressa ou segredo e pede o código de 6 dígitos que chega por SMS. Com esse
              código, ele entra na conta da vítima e pede dinheiro aos contatos dela.
            </p>
            <h3>Se acontecer de verdade</h3>
            <ol>
              <li>Não passe código nenhum e bloqueie o número.</li>
              <li>Avise a família pelos números que você já conhece.</li>
              <li>Se já passou o código, tente recuperar a conta no próprio aplicativo e avise seus contatos por outro caminho.</li>
              <li>Ative a confirmação em duas etapas com uma senha que só você sabe.</li>
            </ol>
            <h3>Privacidade</h3>
            <p>
              Sem conta, sem cadastro e sem campo para digitar código. Recordes ficam só no seu
              aparelho e podem ser apagados na aba Recordes.
            </p>
          </section>
        )}
        <footer className="rodape">
          <p>Presente Surpresa · jogo de treino gratuito e local · {FONTE.regra}</p>
        </footer>
      </main>
    </div>
  );
}
