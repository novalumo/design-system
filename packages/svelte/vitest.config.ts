import { defineProject } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';

// Parity renders on the server, so `svelte` must resolve to its server build (getContext fails in the browser build there)
export default defineProject({
  plugins: [svelte({ configFile: false })],
  test: { name: 'svelte', environment: 'node', include: ['test/parity.test.ts'] },
});
