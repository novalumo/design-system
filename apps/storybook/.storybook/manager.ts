import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

// Brand Storybook itself too (light background, primary blue, rounded corners)
addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Novalumo デザインシステム',
    brandImage: './logo.svg',
    brandUrl: 'https://www.novalumo.com/',
    brandTarget: '_blank',
    colorPrimary: '#0b1220',
    colorSecondary: '#0068c9',
    appBg: '#fbf8f3',
    appContentBg: '#fffdf9',
    appBorderRadius: 12,
    inputBorderRadius: 12,
    fontBase: "Figtree, 'Noto Sans JP', system-ui, sans-serif",
    fontCode: "ui-monospace, 'SFMono-Regular', Menlo, monospace",
  }),
});
