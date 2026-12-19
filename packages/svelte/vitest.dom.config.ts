import { defineProject } from 'vitest/config';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { svelteTesting } from '@testing-library/svelte/vite';

export default defineProject({
  plugins: [svelte({ configFile: false }), svelteTesting()],
  test: { name: 'svelte-dom', include: ['test/interaction.test.ts'] },
});
