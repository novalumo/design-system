import { defineConfig } from 'vitest/config';

// Packages need different setups (compiling JSX, Vue, Svelte, Angular, Astro), so each is its own project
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
      // Runs the ngc-compiled output (the root pnpm test compiles first)
      'packages/angular',
      'packages/astro',
    ],
  },
});
