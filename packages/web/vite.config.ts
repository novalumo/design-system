import { defineConfig } from 'vite';

// Builds a single file with core included, for pages without a bundler (added to the same dist as the tsc output)
export default defineConfig({
  build: {
    outDir: 'dist',
    emptyOutDir: false,
    lib: { entry: 'src/standalone.ts', formats: ['es'], fileName: () => 'novalumo-ui.js' },
  },
});
