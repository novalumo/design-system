import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// 部品ごとにファイルを分けて出す（使う部品だけが読み込まれる）。Vue と共通部品は外に出す
export default defineConfig({
  plugins: [vue()],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'] },
    outDir: 'dist',
    emptyOutDir: true,
    rolldownOptions: {
      external: ['vue', /^@novalumo\//],
      output: { preserveModules: true, preserveModulesRoot: 'src', entryFileNames: '[name].js' },
    },
  },
});
