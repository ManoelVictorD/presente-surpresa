import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { NIVEIS, montarPartida } from '../src/lib/engine';
import App from '../src/App';

beforeEach(() => {
  localStorage.clear();
});

async function jogarNivel1(user: ReturnType<typeof userEvent.setup>, escolherSegura = true) {
  await user.click(screen.getByRole('button', { name: /Nível 1/ }));
  for (let i = 0; i < 6; i++) {
    await screen.findByText('O que você faz?');
    const opcoes = screen.getAllByRole('button').filter((b) => b.className.includes('opcao'));
    expect(opcoes).toHaveLength(3);
    await user.click(escolherSegura ? opcoes[0] : opcoes[1]);
    expect(screen.getByRole('status')).toBeInTheDocument();
    await user.click(
      screen.getByRole('button', { name: i === 5 ? 'Ver a revisão final' : 'Próxima conversa' }),
    );
  }
}

describe('tela inicial', () => {
  it('apresenta o jogo como simulação sem código real', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: 'Presente Surpresa' })).toBeInTheDocument();
    expect(screen.getByText(/Simulação para treino/)).toBeInTheDocument();
    expect(screen.getByText(/não pede código real/)).toBeInTheDocument();
  });
  it('não tem nenhum campo para digitar código', () => {
    const { container } = render(<App />);
    expect(container.querySelectorAll('input')).toHaveLength(0);
  });
  it('oferece partida, treino para a família e 3 níveis', () => {
    render(<App />);
    expect(screen.getByRole('button', { name: /Partida com placar/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Treino para a família/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Nível 3/ })).toBeInTheDocument();
  });
});

describe('partida completa', () => {
  it('joga 6 conversas e chega à revisão final com regra de ouro', async () => {
    const user = userEvent.setup();
    render(<App />);
    await jogarNivel1(user);
    expect(screen.getByText(/Você acertou \d+ de 6 conversas/)).toBeInTheDocument();
    expect(screen.getAllByText(/Código de confirmação nunca se passa/).length).toBeGreaterThanOrEqual(1);
  });
  it('grava recorde local ao fim da partida', async () => {
    const user = userEvent.setup();
    render(<App />);
    await jogarNivel1(user);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText('Primeiras conversas')).toBeInTheDocument();
  });
  it('jogar de novo reinicia as conversas', async () => {
    const user = userEvent.setup();
    render(<App />);
    await jogarNivel1(user);
    await user.click(screen.getByRole('button', { name: 'Jogar de novo' }));
    expect(await screen.findByText('Conversa 1 de 6')).toBeInTheDocument();
    expect(await screen.findByText('O que você faz?')).toBeInTheDocument();
  });
  it('escolher outro nível volta para a escolha', async () => {
    const user = userEvent.setup();
    render(<App />);
    await jogarNivel1(user);
    await user.click(screen.getByRole('button', { name: 'Escolher outro nível' }));
    expect(screen.getByText('Escolha como quer treinar')).toBeInTheDocument();
  });
});

describe('treino para a família', () => {
  it('mostra dica e não grava recorde', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Treino para a família/ }));
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    expect(screen.getByText('Treino para a família')).toBeInTheDocument();
    await user.click(await screen.findByRole('button', { name: 'Ver uma dica' }));
    expect(screen.getByText(/Dica: repare em quem está pedindo/)).toBeInTheDocument();
    for (let i = 0; i < 6; i++) {
      await screen.findByText('O que você faz?');
      const opcoes = screen.getAllByRole('button').filter((b) => b.className.includes('opcao'));
      await user.click(opcoes[0]);
      await user.click(
        screen.getByRole('button', { name: i === 5 ? 'Ver a revisão final' : 'Próxima conversa' }),
      );
    }
    expect(screen.getByText(/no treino para a família/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/Nenhuma partida com placar ainda/)).toBeInTheDocument();
  });
});

describe('teclado e pausa', () => {
  it('teclas 1 a 3 respondem e P pausa e continua', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    await screen.findByText('O que você faz?');
    await user.keyboard('p');
    expect(screen.getByText('Pausado')).toBeInTheDocument();
    await user.keyboard('p');
    expect(screen.getByText('O que você faz?')).toBeInTheDocument();
    await user.keyboard('1');
    expect(screen.getByRole('status')).toBeInTheDocument();
  });
  it('botão pausar e voltar funciona', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 2/ }));
    await screen.findByText('O que você faz?');
    await user.click(screen.getByRole('button', { name: 'Pausar' }));
    await user.click(screen.getByRole('button', { name: 'Voltar para a conversa' }));
    expect(screen.getByText('Conversa 1 de 8')).toBeInTheDocument();
  });
});

describe('abas de apoio', () => {
  it('sinais para revisar lista os 7 sinais', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Sinais para revisar' }));
    expect(screen.getByText('Pedido do código de 6 dígitos')).toBeInTheDocument();
    expect(screen.getByText('Foto conhecida, número novo')).toBeInTheDocument();
    expect(screen.getAllByText(/^Sinal \d$/)).toHaveLength(7);
  });
  it('regras e fontes explica o golpe e a privacidade', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Regras e fontes' }));
    expect(screen.getByText(/dezembro de 2026/)).toBeInTheDocument();
    expect(screen.getByText(/Sem conta, sem cadastro/)).toBeInTheDocument();
  });
  it('recordes vazios mostram estado vazio e apagar limpa', async () => {
    const user = userEvent.setup();
    render(<App />);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText(/Nenhuma partida com placar ainda/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Jogar' }));
    await jogarNivel1(user);
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    await user.click(screen.getByRole('button', { name: 'Apagar recordes' }));
    expect(screen.getByText(/Nenhuma partida com placar ainda/)).toBeInTheDocument();
  });
});

describe('partidas determinísticas', () => {
  async function jogarComSeed(user: ReturnType<typeof userEvent.setup>, segura: boolean) {
    const rodadas = montarPartida(NIVEIS[0], 20261219 + NIVEIS[0].id * 7919);
    await user.click(screen.getByRole('button', { name: /Partida com placar/ }));
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    for (let i = 0; i < rodadas.length; i++) {
      const alvo = rodadas[i].opcoes.find((o) => o.segura === segura);
      await user.click(await screen.findByRole('button', { name: new RegExp(alvo!.texto.slice(0, 24).replace(/[.*+?^${}()|[\]\\]/g, '\\$&')) }));
      await user.click(
        screen.getByRole('button', { name: i === rodadas.length - 1 ? 'Ver a revisão final' : 'Próxima conversa' }),
      );
    }
  }
  it('tudo certo: nota máxima e convite para ensinar a família', async () => {
    const user = userEvent.setup();
    render(<App />);
    await jogarComSeed(user, true);
    expect(screen.getByText(/Você acertou 6 de 6 conversas/)).toBeInTheDocument();
    expect(screen.getByText(/Ensine alguém da família/)).toBeInTheDocument();
    expect(screen.getByText(/fez 750 pontos/)).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Recordes' }));
    expect(screen.getByText('750')).toBeInTheDocument();
    await user.click(screen.getByRole('tab', { name: 'Jogar' }));
    await user.click(screen.getByRole('button', { name: 'Revisar todos os sinais' }));
    expect(screen.getByText('Os 7 sinais do presente falso')).toBeInTheDocument();
  });
  it('tudo errado: revisão final lista sinais para revisar', async () => {
    const user = userEvent.setup();
    render(<App />);
    await jogarComSeed(user, false);
    expect(screen.getByText(/Você acertou 0 de 6 conversas/)).toBeInTheDocument();
    expect(screen.getByText('Sinais para revisar com calma')).toBeInTheDocument();
  });
});

describe('estado carregando (skeleton)', () => {
  it('mostra skeleton com spinner e aria-busy, sem opções, e depois a conversa', async () => {
    const user = userEvent.setup();
    const { container } = render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    const carregando = screen.getByText(/Carregando a conversa/);
    expect(carregando).toBeInTheDocument();
    expect(container.querySelector('.carregando')).toHaveAttribute('aria-busy', 'true');
    expect(container.querySelectorAll('.skeleton-opcao')).toHaveLength(3);
    expect(container.querySelector('.spinner')).not.toBeNull();
    expect(screen.queryByText('O que você faz?')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Pausar' })).toBeDisabled();
    expect(await screen.findByText('O que você faz?')).toBeInTheDocument();
    expect(screen.queryByText(/Carregando a conversa/)).not.toBeInTheDocument();
    // Próxima conversa também passa pelo estado carregando.
    const opcoes = screen.getAllByRole('button').filter((b) => b.className.includes('opcao'));
    await user.click(opcoes[0]);
    await user.click(screen.getByRole('button', { name: 'Próxima conversa' }));
    expect(screen.getByText(/Carregando a conversa/)).toBeInTheDocument();
    expect(await screen.findByText('O que você faz?')).toBeInTheDocument();
  });
  it('prefers-reduced-motion entra direto, sem skeleton nem espera', async () => {
    const original = window.matchMedia;
    window.matchMedia = ((consulta: string) => ({
      matches: consulta.includes('prefers-reduced-motion'),
      media: consulta,
      onchange: null,
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false,
    })) as typeof window.matchMedia;
    try {
      const user = userEvent.setup();
      render(<App />);
      await user.click(screen.getByRole('button', { name: /Nível 1/ }));
      expect(screen.queryByText(/Carregando a conversa/)).not.toBeInTheDocument();
      expect(screen.getByText('O que você faz?')).toBeInTheDocument();
    } finally {
      window.matchMedia = original;
    }
  });
  it('desmontar durante o carregando limpa o temporizador sem erro', async () => {
    const user = userEvent.setup();
    const { unmount } = render(<App />);
    await user.click(screen.getByRole('button', { name: /Nível 1/ }));
    expect(screen.getByText(/Carregando a conversa/)).toBeInTheDocument();
    unmount();
  });
});
