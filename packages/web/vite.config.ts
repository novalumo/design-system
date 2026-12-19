import { defineConfig } from 'vite';

// バンドラーを使わないページ向けに、core を中に含めた 1 ファイルを作る（tsc の出力と同じ dist に足す）
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: { entry: 'src/standalone.ts', formats: ['es'], fileName: () => 'novalumo-ui.js' },
  },
});
