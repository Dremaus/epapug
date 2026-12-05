import { defineConfig } from 'vitest/config';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = path.dirname(fileURLToPath(import.meta.url));

export default defineConfig({
  resolve: {
    alias: {
      '@contracts': path.resolve(dir, 'packages/provider-contracts/src/index.ts'),
    },
  },
  test: {
    environment: 'node',
    include: ['services/**/*.test.ts', 'packages/**/*.test.ts'],
    exclude: ['node_modules/**', 'e2e/**'],
  },
});
