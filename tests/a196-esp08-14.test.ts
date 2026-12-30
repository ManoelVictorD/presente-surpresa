import { describe, expect, it } from "vitest";
import { NIVEIS, montarPartida, pontuar, resumir } from "../src/lib/engine";


type CasoDePares<T extends Record<string, readonly unknown[]>> = {
  [K in keyof T]: T[K][number];
};

function casosDePares<T extends Record<string, readonly unknown[]>>(
  modelo: T,
  inviaveis: Set<string> = new Set(),
): { casos: CasoDePares<T>[]; cobertura: number; pares: number; produto: number } {
  const nomes = Object.keys(modelo) as (keyof T & string)[];
  let combinacoes: Record<string, unknown>[] = modelo[nomes[0]].map(
    (v) => ({ [nomes[0]]: v }),
  );
  for (const nome of nomes.slice(1)) {
    combinacoes = combinacoes.flatMap((c) =>
      modelo[nome].map((v) => ({ ...c, [nome]: v })),
    );
  }
  const chave = (a: string, va: unknown, b: string, vb: unknown) =>
    `${a}=${String(va)}|${b}=${String(vb)}`;
  const pares = new Set<string>();
  for (let i = 0; i < nomes.length; i += 1) {
    for (let j = i + 1; j < nomes.length; j += 1) {
      for (const va of modelo[nomes[i]]) {
        for (const vb of modelo[nomes[j]]) {
          const k = chave(nomes[i], va, nomes[j], vb);
          if (!inviaveis.has(k)) pares.add(k);
        }
      }
    }
  }
  const cobertos = new Set<string>();
  const casos: Record<string, unknown>[] = [];
  const paresDoCaso = (c: Record<string, unknown>): string[] => {
    const lista: string[] = [];
    for (let i = 0; i < nomes.length; i += 1) {
      for (let j = i + 1; j < nomes.length; j += 1) {
        lista.push(chave(nomes[i], c[nomes[i]], nomes[j], c[nomes[j]]));
      }
    }
    return lista;
  };
  while (cobertos.size < pares.size) {
    let melhor: Record<string, unknown> | null = null;
    let ganho = -1;
    for (const c of combinacoes) {
      const g = paresDoCaso(c).filter((k) => pares.has(k) && !cobertos.has(k)).length;
      if (g > ganho) { ganho = g; melhor = c; }
    }
    if (!melhor || ganho <= 0) break;
    casos.push(melhor);
    for (const k of paresDoCaso(melhor)) if (pares.has(k)) cobertos.add(k);
  }
  return {
    casos: casos as CasoDePares<T>[],
    cobertura: cobertos.size / pares.size,
    pares: pares.size,
    produto: combinacoes.length,
  };
}

describe("ESP-14 pares de nível, semente e padrão de acerto", () => {
  it("todos os pares viáveis com partida íntegra e resumo coerente", () => {
    const modelo = {
      nivel: [0, 1, 2],
      seed: [7, 42, 2026],
      padrao: ["tudo", "metade", "nada"],
    };
    const { casos, cobertura, produto } = casosDePares(modelo);
    expect(cobertura).toBe(1);
    expect(casos.length).toBeLessThanOrEqual(produto);
    for (const c of casos) {
      const nivel = NIVEIS[c.nivel];
      const partida = montarPartida(nivel, c.seed);
      expect(partida).toHaveLength(nivel.conversas);
      const ids = partida.map((r) => r.conversa.id);
      expect(new Set(ids).size).toBe(ids.length);
      let sequencia = 0;
      const respostas = partida.map((rodada, i) => {
        const acertou = c.padrao === "tudo" || (c.padrao === "metade" && i % 2 === 0);
        const pontos = pontuar(acertou, sequencia);
        sequencia = acertou ? sequencia + 1 : 0;
        return { conversaId: rodada.conversa.id, sinal: rodada.conversa.sinal, acertou, pontos };
      });
      const resumo = resumir(respostas);
      expect(resumo.total).toBe(nivel.conversas);
      expect(resumo.acertos).toBe(respostas.filter((r) => r.acertou).length);
      if (c.padrao === "nada") expect(resumo.pontos).toBe(0);
      if (c.padrao === "tudo") expect(resumo.nota).toBe("S");
    }
  });
});
