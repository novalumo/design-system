import { defineConfig } from 'cf/config';

export default defineConfig({
  accountId: 'fdd0aa8d20a27a118d0e8c68d4d976b5',
  worker: {
    name: 'novalumo-design-system-site',
    compatibilityDate: '2026-12-01',
    workersDev: false,
    previewUrls: false,
    assets: {
      notFoundHandling: '404-page',
    },
    domains: ['designsystem.novalumo.com'],
  },
});
