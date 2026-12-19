import solid from '@solidjs/vite-plugin';
import { defineProject } from 'vitest/config';

// 操作のテストはブラウザー用にコンパイルし、jsdom で動かす
export default defineProject({
  plugins: [solid()],
  resolve: { conditions: ['solid', 'browser'] },
  test: { name: 'solid-dom', environment: 'jsdom', include: ['test/**/*.dom.test.tsx'] },
});
