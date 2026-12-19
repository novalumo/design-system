import solid from '@solidjs/vite-plugin';
import { defineProject } from 'vitest/config';

// 見本との比較はサーバー用にコンパイルし、@solidjs/web もサーバー用の build を読む
export default defineProject({
  plugins: [solid({ ssr: true })],
  resolve: { conditions: ['solid', 'node'] },
  test: { name: 'solid', environment: 'node', include: ['test/**/*.test.tsx'], exclude: ['test/**/*.dom.test.tsx'] },
});
