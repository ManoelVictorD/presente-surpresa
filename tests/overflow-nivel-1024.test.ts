// Regressao AUD-02 21/12/2026: botoes .nivel ate 1104px em 1024px
// (largura de 640px somada a margem do escalonamento).
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const css = readFileSync(join(process.cwd(), 'src', 'index.css'), 'utf8');

describe('AUD-02 regressao: nivel escalonado estourava 1024px', () => {
  it('largura do nivel desconta o proprio deslocamento', () => {
    expect(css).toContain('width: min(640px, calc(100% - var(--deslocamento-nivel, 0px)))');
    expect(css).toContain('--deslocamento-nivel: 64px');
    expect(css).toContain('--deslocamento-nivel: 128px');
  });
});
