import solid from '@solidjs/vite-plugin';
import { defineProject } from 'vitest/config';

// Interaction tests compile for the browser and run in jsdom
export default defineProject({
  plugins: [solid()],
  resolve: { conditions: ['solid', 'browser'] },
  test: { name: 'solid-dom', environment: 'jsdom', include: ['test/**/*.dom.test.tsx'] },
});
