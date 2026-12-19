# @novalumo/ui-css

CSS for the Novalumo design system: `nv-` class components (buttons, inputs, cards, navigation, dialogs and more) and the setup that turns the tokens into a Tailwind theme. Resets are left to Tailwind's preflight.

```sh
npm install @novalumo/ui-css tailwindcss
```

```css
@import 'tailwindcss';
@import '@novalumo/ui-css'; /* also enables bg-surface, text-fg, rounded-lg and so on */
```

```html
<body class="nv-root">
  <button class="nv-button" type="button">Contact us</button>
</body>
```

Sites without Tailwind load the CSS that bundles preflight, the tokens and the components.

```css
@import '@novalumo/ui-css/standalone.css';
```

There are two themes, light and dark, switched by `<html data-theme="dark">` or the OS setting.

Components are in `@novalumo/ui-react`, `@novalumo/ui-vue`, `@novalumo/ui-svelte`, `@novalumo/ui-solid`, `@novalumo/ui-angular` and `@novalumo/ui-astro`.

Docs: https://designsystem.novalumo.com · Component samples (Storybook): https://designsystem.storybook.novalumo.dev

License: MIT
