import { defineConfig } from 'vitest/config';

// パッケージごとに設定が違う（JSX・Vue・Svelte・Astro のコンパイル）ので project に分ける
export default defineConfig({
  test: {
    projects: [
      { test: { name: 'tokens-core', include: ['packages/tokens/test/**/*.test.ts', 'packages/core/test/**/*.test.ts'] } },
      'packages/react',
      'packages/vue',
      'packages/svelte',
      'packages/solid/vitest.config.ts',
      'packages/solid/vitest.dom.config.ts',
      'packages/web',
      'packages/astro',
    ],
  },
});
