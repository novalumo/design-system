import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

// One file per component (only the components used are loaded). Vue and shared packages are external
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
