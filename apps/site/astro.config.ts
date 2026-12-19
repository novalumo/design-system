import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import tailwindcss from '@tailwindcss/vite';

// The brand page lives at / and /ja/ (src/pages), the Starlight docs under /docs/ and /ja/docs/.
// English is the root locale; Japanese pages mirror the same slugs under /ja/.
export default defineConfig({
  site: 'https://designsystem.novalumo.com',
  integrations: [
    starlight({
      title: { en: 'Novalumo Design System', ja: 'Novalumo デザインシステム' },
      defaultLocale: 'root',
      locales: {
        root: { label: 'English', lang: 'en' },
        ja: { label: '日本語', lang: 'ja' },
      },
      logo: { light: './src/assets/logo-light.svg', dark: './src/assets/logo-dark.svg', alt: 'Novalumo', replacesTitle: false },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/docs.css'],
      head: [
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.googleapis.com' } },
        { tag: 'link', attrs: { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' } },
        {
          tag: 'link',
          attrs: {
            rel: 'stylesheet',
            href: 'https://fonts.googleapis.com/css2?family=Figtree:wght@400;500;600;700;800&family=Noto+Sans+JP:wght@400;500;700;800&display=swap',
          },
        },
      ],
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/novalumo/design-system' }],
      sidebar: [
        { label: 'Getting started', translations: { ja: 'はじめに' }, items: ['docs', 'docs/install', 'docs/accessibility'] },
        { label: 'Foundations', translations: { ja: '基本' }, items: [{ autogenerate: { directory: 'docs/foundations' } }] },
        { label: 'Components', translations: { ja: '部品' }, items: [{ autogenerate: { directory: 'docs/components' } }] },
        { label: 'Frameworks', translations: { ja: 'フレームワーク' }, items: [{ autogenerate: { directory: 'docs/frameworks' } }] },
      ],
    }),
  ],
  vite: { plugins: [tailwindcss()] },
});
