# @novalumo/design-tokens

Tokens for the Novalumo design system (colour, radius, spacing, type, shadow, frosted glass, motion). There are two themes, light and dark, and tests check that text-on-background pairs meet WCAG 2.2 AA contrast.

```sh
npm install @novalumo/design-tokens
```

| Entry                                  | Contents                                                                            |
| -------------------------------------- | ----------------------------------------------------------------------------------- |
| `@novalumo/design-tokens`              | TypeScript values (`semantic`, `palette`, `radius` and so on)                       |
| `@novalumo/design-tokens/tokens.css`   | CSS variables (`--nv-*`), switching light / dark by `data-theme` and the OS setting |
| `@novalumo/design-tokens/tailwind.css` | Tailwind CSS v4 `@theme inline`                                                     |
| `@novalumo/design-tokens/tokens.json`  | JSON for other tools                                                                |
| `@novalumo/design-tokens/contrast`     | Contrast ratio calculation                                                          |

```ts
import { semantic } from '@novalumo/design-tokens';

semantic.light.primary; // '#0068c9'
```

To use the component CSS as well, install `@novalumo/ui-css` (this package comes with it).

Docs: https://designsystem.novalumo.com · Component samples (Storybook): https://designsystem.storybook.novalumo.dev

License: MIT
