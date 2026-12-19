import type { Preview } from '@storybook/html-vite';
import { withThemeByDataAttribute } from '@storybook/addon-themes';

// Load Tailwind → tokens → component CSS (tailwind.css). Components read src, so CSS edits show up immediately
import './tailwind.css';
import './preview.css';
import { svgDefs } from '../src/lib/icons.ts';
// Bring the sample HTML to life (switches, tabs, dialogs and so on), loaded the same way as a framework-free page
import '@novalumo/ui-web/auto';

// Insert once the base the components assume (.nv-root) and the gradient definition used by the circle decorations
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
    // WCAG 2.2 AA is the minimum, so axe violations are errors
    a11y: {
      test: 'error',
      options: { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] } },
    },
  },
  tags: ['autodocs'],
};

export default preview;
