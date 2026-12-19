# Novalumo Design System

[日本語](README.ja.md)

The design system shared by Novalumo's sites and products: novalumo.com, blog.novalumo.com, the Novalumo account and each product. It consists of tokens, CSS (`nv-` classes), components for Astro, React, Vue, Svelte, Solid and Angular, and a script that brings framework-free HTML to life.

**[Documentation](https://designsystem.novalumo.com/docs/)** · [Storybook](https://designsystem.storybook.novalumo.dev)

## Features

- **The look lives in one place: CSS.** Each framework's components only add classes and ARIA attributes. Tests check that every framework outputs the same HTML.
- **WCAG 2.2 AA.** Colour pairs are verified by tests. Controls are at least 32px and focus is a 2px ring. Nothing relies on colour alone.
- **Light and dark.** Switched by `data-theme` and `prefers-color-scheme`. Light is a warm white, dark a bluish navy.
- **Built on Tailwind v4.** Resets are left to Tailwind's preflight. Components live in the `components` layer, so utilities can override them.
- **English and Japanese.** Default labels are English and switch to Japanese with one setting.

## Installation

Install the components, the CSS and Tailwind.

```sh
npm install @novalumo/ui-react @novalumo/ui-css tailwindcss
```

For other frameworks, replace `@novalumo/ui-react` with `@novalumo/ui-vue`, `@novalumo/ui-svelte`, `@novalumo/ui-solid`, `@novalumo/ui-angular` or `@novalumo/ui-astro`.

Load the CSS once.

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

Sites without Tailwind load `@novalumo/ui-css/standalone.css`, which includes preflight and the tokens.

On pages without a framework, write the HTML from the docs as is and load `@novalumo/ui-web`; switches, tabs, dialogs and so on start working.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@novalumo/ui-web/dist/novalumo-ui.js"></script>
```

## Example

```tsx
import { Button, Input, Switch } from '@novalumo/ui-react';

<Input label="Email" type="email" required hint="Your work address" />
<Switch aria-label="Notifications" checked={on} onCheckedChange={setOn} />
<Button type="submit" arrow>Send</Button>
```

State is passed with `v-model` in Vue, `bind:` in Svelte, `value` / `onValueChange` in Solid (as in React), attributes on native elements in Angular (`<button nvSwitch [(checked)]>`), and attributes plus events (`nv-change`) in Astro and HTML (`@novalumo/ui-web`). See the [page for each framework](https://designsystem.novalumo.com/docs/frameworks/react/).

## Before you adopt it

- Light-only sites set `<html data-theme="light">`. Otherwise the components alone turn dark when the OS is in dark mode.
- Load Figtree (Latin) and Noto Sans JP (Japanese) on the site. When font names get a hash (Astro's fonts API, next/font), pass the generated variables to `--nv-font-latin` and `--nv-font-ja`.
- On an existing Tailwind site, `rounded-sm` to `rounded-xl` and `blue-*`, `red-*`, `amber-*` are replaced with the design system's values.
- Japanese sites set the locale to `ja` so default labels (“必須”, “閉じる”…) are in Japanese.

See [Installation](https://designsystem.novalumo.com/docs/install/) for details.

## Packages

| Package                                      | Contents                                                                     |
| -------------------------------------------- | ---------------------------------------------------------------------------- |
| [`@novalumo/design-tokens`](packages/tokens) | Tokens (colour, type, shape, spacing) as CSS variables, Tailwind theme, JSON |
| [`@novalumo/ui-css`](packages/css)           | Component CSS (`nv-` classes)                                                |
| [`@novalumo/ui-core`](packages/core)         | Shared logic: class names, icons, default labels, keyboard behaviour         |
| [`@novalumo/ui-astro`](packages/astro)       | Astro components                                                             |
| [`@novalumo/ui-react`](packages/react)       | React 19 components                                                          |
| [`@novalumo/ui-vue`](packages/vue)           | Vue 3.5 components                                                           |
| [`@novalumo/ui-svelte`](packages/svelte)     | Svelte 5 components                                                          |
| [`@novalumo/ui-solid`](packages/solid)       | Solid 2 components                                                           |
| [`@novalumo/ui-angular`](packages/angular)   | Angular 21 and 22 components (directives on native elements)                 |
| [`@novalumo/ui-web`](packages/web)           | Script that brings framework-free nv- HTML to life                           |

All are published to npm with the same version (MIT, with provenance).

## Contributing

Start with [CONTRIBUTING.md](CONTRIBUTING.md). Agents read [AGENTS.md](AGENTS.md).

- Reporting accessibility problems: [ACCESSIBILITY.md](ACCESSIBILITY.md)
- Reporting security problems: [SECURITY.md](SECURITY.md)

## License

[MIT](LICENSE)
