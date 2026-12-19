import solid from '@solidjs/vite-plugin';
import { defineProject } from 'vitest/config';

// Sample comparisons compile for the server, and @solidjs/web loads its server build
export default defineProject({
  plugins: [solid({ ssr: true })],
  resolve: { conditions: ['solid', 'node'] },
  test: { name: 'solid', environment: 'node', include: ['test/**/*.test.tsx'], exclude: ['test/**/*.dom.test.tsx'] },
});
