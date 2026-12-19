import { defineConfig } from 'vitest/config';

// パッケージごとに設定が違う（JSX・Vue・Svelte・Angular・Astro のコンパイル）ので project に分ける
export default defineConfig({
  test: {
    projects: [
      { test: { name: 'tokens-core', include: ['packages/tokens/test/**/*.test.ts', 'packages/core/test/**/*.test.ts'] } },
      'packages/react',
      'packages/vue',
      'packages/svelte/vitest.config.ts',
      'packages/svelte/vitest.dom.config.ts',
      'packages/solid/vitest.config.ts',
      'packages/solid/vitest.dom.config.ts',
      'packages/web',
      // ngc でコンパイルした出力を動かす（ルートの pnpm test が先にコンパイルする）
      'packages/angular',
      'packages/astro',
    ],
  },
});
