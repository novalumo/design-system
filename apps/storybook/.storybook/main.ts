import { defineMain } from '@storybook/html-vite/node';
import tailwindcss from '@tailwindcss/vite';

export default defineMain({
  framework: '@storybook/html-vite',
  stories: ['../src/**/*.mdx', '../src/**/*.stories.ts'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y', '@storybook/addon-themes'],
  staticDirs: ['../public'],
  core: { disableTelemetry: true },
  viteFinal: (config) => ({ ...config, plugins: [...(config.plugins ?? []), tailwindcss()] }),
  docs: { defaultName: '説明' },
  // Sidebar order: introduction → using with frameworks → foundations (tokens) → components → patterns
  storySorts: [{ order: ['はじめに', 'フレームワークで使う', '基本', ['色', '文字', '形と余白'], '部品', '組み合わせ'] }],
});
