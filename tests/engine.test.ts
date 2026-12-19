import { describe, expect, it } from 'vitest';
import {
  CONVERSAS,
  FONTE,
  NIVEIS,
  SINAIS,
  criarRng,
  embaralhar,
  montarPartida,
  pontuar,
  resumir,
  type Resposta,
} from '../src/lib/engine';

describe('sinais do golpe', () => {
  it('tem os 7 sinais combinados', () => {
    expect(SINAIS.map((s) => s.id)).toEqual([
      'presente-nao-pedido',
      'entregador-sem-loja',
      'codigo-seis-digitos',
      'urgencia',
      'foto-conhecida-numero-novo',
      'segredo',
      'link-fora',
    ]);
  });
  it('cada sinal explica e dá conduta em linguagem simples', () => {
    for (const sinal of SINAIS) {
      expect(sinal.nome.length).toBeGreaterThan(8);
      expect(sinal.explicacao.length).toBeGreaterThan(40);
      expect(sinal.conduta.length).toBeGreaterThan(20);
    }
  });
  it('a regra de ouro proíbe passar o código', () => {
    expect(FONTE.regra).toContain('nunca se passa');
    expect(FONTE.data).toContain('2026');
  });
});

describe('conversas simuladas', () => {
  it('cada conversa tem exatamente uma ação segura', () => {
    for (const conversa of CONVERSAS) {
      expect(conversa.opcoes).toHaveLength(3);
      expect(conversa.opcoes.filter((o) => o.segura)).toHaveLength(1);
    }
  });
  it('toda conversa de golpe aponta um sinal conhecido', () => {
    const ids = new Set(SINAIS.map((s) => s.id));
    for (const conversa of CONVERSAS) {
      if (conversa.sinal !== null) expect(ids.has(conversa.sinal)).toBe(true);
    }
  });
  it('há conversas verdadeiras para não bloquear a família', () => {
    expect(CONVERSAS.filter((c) => c.sinal === null).length).toBeGreaterThanOrEqual(3);
  });
  it('nenhuma conversa pede para digitar código real em campo', () => {
    for (const conversa of CONVERSAS) {
      const texto = [...conversa.mensagens, ...conversa.opcoes.map((o) => o.texto)].join(' ');
      expect(texto).not.toMatch(/digite (o|seu) código/i);
    }
  });
  it('a ação segura nunca manda passar o código', () => {
    for (const conversa of CONVERSAS) {
      const segura = conversa.opcoes.find((o) => o.segura);
      expect(segura?.texto).not.toMatch(/^Passar o código|^Mandar o código/);
    }
  });
  it('ids de conversa são únicos', () => {
    expect(new Set(CONVERSAS.map((c) => c.id)).size).toBe(CONVERSAS.length);
  });
  it('toda opção tem retorno explicativo', () => {
    for (const conversa of CONVERSAS) {
      for (const opcao of conversa.opcoes) expect(opcao.retorno.length).toBeGreaterThan(30);
    }
  });
});

describe('níveis e partida', () => {
  it('três níveis crescentes de 6, 8 e 10 conversas', () => {
    expect(NIVEIS.map((n) => n.conversas)).toEqual([6, 8, 10]);
  });
  it('monta a quantidade certa por nível', () => {
    for (const nivel of NIVEIS) {
      expect(montarPartida(nivel, 42)).toHaveLength(nivel.conversas);
    }
  });
  it('mesma seed gera a mesma partida', () => {
    const a = montarPartida(NIVEIS[1], 1234).map((r) => r.conversa.id);
    const b = montarPartida(NIVEIS[1], 1234).map((r) => r.conversa.id);
    expect(a).toEqual(b);
  });
  it('seeds diferentes embaralham a ordem', () => {
    const a = montarPartida(NIVEIS[2], 1).map((r) => r.conversa.id).join(',');
    const b = montarPartida(NIVEIS[2], 999).map((r) => r.conversa.id).join(',');
    expect(a).not.toBe(b);
  });
  it('mistura conversas verdadeiras sem dominar a partida', () => {
    for (const nivel of NIVEIS) {
      const rodadas = montarPartida(nivel, 7);
      const verdadeiras = rodadas.filter((r) => r.conversa.sinal === null).length;
      expect(verdadeiras).toBe(Math.floor(nivel.conversas / 3));
      expect(verdadeiras).toBeLessThan(nivel.conversas / 2);
    }
  });
  it('não repete conversa na mesma partida', () => {
    const ids = montarPartida(NIVEIS[2], 55).map((r) => r.conversa.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('opções vêm embaralhadas mas completas', () => {
    for (const rodada of montarPartida(NIVEIS[0], 3)) {
      expect(rodada.opcoes.map((o) => o.id).sort()).toEqual(['arriscada', 'neutra', 'segura']);
    }
  });
});

describe('pontuação', () => {
  it('acerto vale 100 mais bônus de sequência', () => {
    expect(pontuar(true, 0)).toBe(100);
    expect(pontuar(true, 3)).toBe(130);
  });
  it('bônus de sequência tem teto de 50', () => {
    expect(pontuar(true, 99)).toBe(150);
  });
  it('erro não pontua', () => {
    expect(pontuar(false, 10)).toBe(0);
  });
});

describe('resumo e revisão final', () => {
  const resposta = (sinal: Resposta['sinal'], acertou: boolean): Resposta => ({
    conversaId: 'x',
    sinal,
    acertou,
    pontos: acertou ? 100 : 0,
  });
  it('nota S com tudo certo', () => {
    const r = resumir([resposta('urgencia', true), resposta(null, true)]);
    expect(r.nota).toBe('S');
    expect(r.acertos).toBe(2);
    expect(r.sinaisFalhados).toEqual([]);
  });
  it('nota A, B e C por faixa', () => {
    const cinco = (acertos: number) =>
      resumir(Array.from({ length: 5 }, (_, i) => resposta('segredo', i < acertos)));
    expect(cinco(4).nota).toBe('A');
    expect(cinco(3).nota).toBe('B');
    expect(cinco(1).nota).toBe('C');
  });
  it('lista os sinais falhados sem repetir', () => {
    const r = resumir([
      resposta('codigo-seis-digitos', false),
      resposta('codigo-seis-digitos', false),
      resposta('urgencia', false),
      resposta('segredo', true),
    ]);
    expect(r.sinaisFalhados.map((s) => s.id)).toEqual(['codigo-seis-digitos', 'urgencia']);
    expect(r.sinaisVistos.map((s) => s.id)).toContain('segredo');
  });
  it('resumo vazio não quebra', () => {
    const r = resumir([]);
    expect(r.total).toBe(0);
    expect(r.pontos).toBe(0);
    expect(r.nota).toBe('C');
  });
});

describe('rng determinístico', () => {
  it('gera valores entre 0 e 1', () => {
    const rng = criarRng(2026);
    for (let i = 0; i < 200; i++) {
      const v = rng();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
  it('embaralhar não perde nem duplica itens', () => {
    const itens = [1, 2, 3, 4, 5, 6, 7, 8];
    const copia = embaralhar(itens, criarRng(9));
    expect([...copia].sort((a, b) => a - b)).toEqual(itens);
    expect(itens).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
