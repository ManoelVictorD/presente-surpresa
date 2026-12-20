// Regressão AUD-01 (20/12/2026): a assinatura de layout do Presente
// Surpresa media semelhança 1,000 com o comprovante-falso (card hero
// central, pills, 2 cards de modo, 3 cards de nível). A composição
// vigente é o balcão de retirada: trilho lateral de fita com a
// navegação em etiquetas verticais, modos em faixas empilhadas e
// níveis em prateleira escalonada de linhas. Este teste reprova se o
// esqueleto antigo voltar, mesmo com paleta ou fonte diferentes.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../src/App';

const css = readFileSync(join(process.cwd(), 'src', 'index.css'), 'utf8');

describe('AUD-01 regressão: esqueleto idêntico ao comprovante-falso', () => {
  it('monta trilho lateral com título e navegação, fora do balcão do jogo', () => {
    const { container } = render(<App />);
    const trilho = container.querySelector('.trilho');
    expect(trilho).not.toBeNull();
    expect(trilho?.querySelector('h1')?.textContent).toBe('Presente Surpresa');
    expect(trilho?.querySelector('nav[role="tablist"]')).not.toBeNull();
    const balcao = container.querySelector('main.balcao');
    expect(balcao).not.toBeNull();
    expect(balcao?.querySelector('nav')).toBeNull();
    expect(screen.getByRole('heading', { name: 'Escolha como quer treinar' })).toBeInTheDocument();
  });

  it('página em duas colunas com navegação vertical em etiquetas, sem pills', () => {
    expect(css).toMatch(/\.pagina\s*\{[^}]*grid-template-columns:\s*320px minmax\(0, 1fr\)/);
    expect(css).toMatch(/\.abas\s*\{[^}]*flex-direction:\s*column/);
    expect(css).not.toMatch(/\.aba\s*\{[^}]*border-radius:\s*999px/);
  });

  it('modos em faixas empilhadas e níveis em prateleira escalonada, sem grade de cartões', () => {
    expect(css).toMatch(/\.modos\s*\{[^}]*flex-direction:\s*column/);
    expect(css).toMatch(/\.niveis\s*\{[^}]*flex-direction:\s*column/);
    expect(css).not.toMatch(/\.niveis\s*\{[^}]*grid-template-columns:\s*repeat\(3/);
    expect(css).not.toMatch(/\.modos\s*\{[^}]*grid-template-columns:\s*1fr 1fr/);
    expect(css).toMatch(/\.nivel:nth-child\(3\)\s*\{\s*margin-left:\s*128px/);
  });
});
