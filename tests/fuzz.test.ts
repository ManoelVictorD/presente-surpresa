import { describe, expect, it } from 'vitest';
import { NIVEIS, criarRng, embaralhar, montarPartida, pontuar, resumir } from '../src/lib/engine';
import { sanitizarRecordes } from '../src/lib/storage';

/** Fuzz determinístico: entradas extremas nunca quebram o motor. */
describe('fuzz do motor', () => {
  it('seeds extremas geram partidas jogáveis', () => {
    for (const seed of [0, -1, 2 ** 31, Number.MAX_SAFE_INTEGER, 1.5, -99999]) {
      for (const nivel of NIVEIS) {
        const rodadas = montarPartida(nivel, seed);
        expect(rodadas).toHaveLength(nivel.conversas);
        for (const rodada of rodadas) {
          expect(rodada.opcoes.filter((o) => o.segura)).toHaveLength(1);
          expect(rodada.conversa.mensagens.length).toBeGreaterThan(0);
        }
      }
    }
  });
  it('rng aguenta seeds extremas', () => {
    for (const seed of [0, -1, Number.MAX_SAFE_INTEGER, NaN]) {
      const v = criarRng(seed)();
      expect(v).toBeGreaterThanOrEqual(0);
      expect(v).toBeLessThan(1);
    }
  });
  it('embaralhar listas vazias e unitárias', () => {
    expect(embaralhar([], criarRng(1))).toEqual([]);
    expect(embaralhar(['a'], criarRng(1))).toEqual(['a']);
  });
  it('pontuar aguenta sequências absurdas', () => {
    expect(pontuar(true, -5)).toBe(100);
    expect(pontuar(true, 10 ** 9)).toBe(150);
    expect(pontuar(false, 10 ** 9)).toBe(0);
  });
  it('resumir aguenta respostas extremas', () => {
    const r = resumir(
      Array.from({ length: 500 }, (_, i) => ({
        conversaId: String(i),
        sinal: null,
        acertou: i % 2 === 0,
        pontos: 100,
      })),
    );
    expect(r.total).toBe(500);
    expect(Number.isFinite(r.pontos)).toBe(true);
  });
  it('sanitizar recordes com lixo arbitrário', () => {
    const lixo: unknown[] = [undefined, null, 0, '', {}, [], [[]], [{ pontos: {} }], [{ pontos: Infinity }]];
    for (const item of lixo) {
      expect(Array.isArray(sanitizarRecordes(item))).toBe(true);
    }
    expect(sanitizarRecordes([{ pontos: Infinity }])[0].pontos).toBe(0);
  });
});
