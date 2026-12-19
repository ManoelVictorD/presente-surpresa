import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
    testTimeout: 30000,
    hookTimeout: 30000,
    coverage: {
      provider: 'v8',
      reporter: ['text', 'json-summary'],
      include: ['src/lib/**/*.ts', 'src/App.tsx', 'src/main.tsx'],
      // Ratchet medido no nascimento (19/12/2026): UI inteira na
      // medição (App.tsx + main.tsx + src/lib). Medido: 97,64 stmts /
      // 94,40 branches / 96,49 funções / 98,61 linhas; piso travado
      // logo abaixo do medido, só sobe.
      thresholds: { lines: 98, functions: 96, branches: 94, statements: 97 },
    },
  },
});
