import type { Preview } from '@storybook/html-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

// Tailwind → トークン → 部品の CSS の順に読む（tailwind.css）。部品は src を読むので、CSS を直すとその場で反映される
import './tailwind.css';
import './preview.css';
import { svgDefs } from '../src/lib/icons.ts';
// 見本の HTML をそのまま動かす（スイッチ・タブ・ダイアログなど）。フレームワークなしのページと同じ読み込み方
import '@novalumo/ui-web/auto';

// 部品が前提にする土台（.nv-root）と、円の飾りが使うグラデーションの定義を 1 回だけ入れる
document.body.classList.add('nv-root');
if (!document.getElementById('nv-defs')) document.body.insertAdjacentHTML('afterbegin', svgDefs);

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: 'light',
      attributeName: 'data-theme',
      parentSelector: 'html',
    }),
  ],
  parameters: {
    layout: 'padded',
    backgrounds: { disable: true },
    controls: { expanded: true, sort: 'requiredFirst' },
    // WCAG 2.2 AA を最低限にしているので、axe の違反はエラーとして出す
    a11y: {
      test: 'error',
      options: { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } },
    },
  },
  tags: ['autodocs'],
};

export default preview;
