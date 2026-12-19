# Layers and mechanisms

## Tokens

`packages/tokens/src/tokens.ts` is the single source. The build produces three files:

- `dist/tokens.css`: CSS variables (`--nv-*`). Light in `:root`, dark in `[data-theme="dark"]` and `prefers-color-scheme: dark`
- `dist/tailwind.css`: Tailwind v4 `@theme` (`bg-surface`, `text-fg`, `rounded-lg` and so on)
- `dist/tokens.json`

When you add or change a colour, add its text-on-background pairs to `packages/tokens/test/contrast.test.ts`. The test fails below 4.5:1 (3:1 for large text and component outlines).

## CSS

`packages/css/src/index.css` is the entry point and imports each component's CSS.

- Components go in `@layer components`, base settings in `@layer base`. Tailwind utilities (`@layer utilities`) can override them.
- No resets. `box-sizing`, margins, list markers and font inheritance for buttons and inputs are left to preflight.
- For sites without Tailwind, `dist/standalone.css` includes preflight and the tokens.
- State is expressed with attributes (`[aria-current="page"]`, `[aria-pressed="true"]`, `[aria-invalid="true"]`, `:disabled`). No classes for state.
- Frosted glass (`.nv-glass`) is only for floating surfaces. Surfaces that carry text are at least 0.78 opaque.

## core

`packages/core/src` holds the framework-free shared logic.

| File          | Contents                                                                                                               |
| ------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `classes.ts`  | Functions that build component class names (`buttonClass` and so on)                                                   |
| `types.ts`    | Types for component variants (`ButtonVariant` and so on), also exported from each framework's index                    |
| `icons.ts`    | Line icon paths. `social.ts` holds social logos (Simple Icons, CC0)                                                    |
| `logic.ts`    | Calculations such as pagination numbers and percentages                                                                |
| `messages.ts` | Default labels in English and Japanese (`getMessages`, `resolveLocale`)                                                |
| `behavior.ts` | Browser behaviour (`bindDropdown`, `bindTooltip`, `bindCarousel` and so on). Takes an element and returns a cleanup    |
| `enhance.ts`  | `enhance`, which adds behaviour to hand-written HTML: delegated document events, plus a MutationObserver for new nodes |

## Components

Every framework's components call core and output the same HTML.

|         | Passing state                                        | Behaviour                                                                                                                                   | Default label language                                    |
| ------- | ---------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------- |
| Astro   | attributes and the `nv-change` event                 | `src/client.ts` loaded with `<script>` calls core's `enhance`. Switches and tabs only look at `[data-nv-switch]` and `[data-nv-tabs]`       | `Astro.locals.nvLocale`, then `Astro.currentLocale`       |
| React   | `value` / `onValueChange` and so on (`default*` too) | `bind*` in `useEffect`, cleaned up with the returned function                                                                               | `LocaleProvider`                                          |
| Vue     | `v-model`                                            | `bind*` in `onMounted`, cleaned up in `onBeforeUnmount`                                                                                     | `NV_LOCALE` / `provideLocale` / `LocaleProvider`          |
| Svelte  | `bind:`                                              | `bind*` in `$effect`                                                                                                                        | `LocaleProvider` / `setLocale` (context)                  |
| Solid   | `value` / `onValueChange` and so on (same as React)  | `bind*` in `onSettled`, cleaned up with the returned function                                                                               | `LocaleProvider`                                          |
| Angular | `[(checked)]`, `[(value)]`, `[(open)]` (`model()`)   | `bind*` in `afterNextRender`, cleaned up with `DestroyRef`. Directives sit on native elements, so users write the inner `<a>` and `<input>` | `NV_LOCALE` / `provideNvLocale`, otherwise `LOCALE_ID`    |
| HTML    | attributes and the `nv-change` event                 | `@novalumo/ui-web` calls core's `enhance`. Elements are found by class and role (`.nv-switch[role="switch"]` and so on)                     | labels are written in the HTML; the calendar reads `lang` |

## Keeping the same HTML

`test/parity/cases.ts` holds the expected HTML for each way of building a component. Each framework's fixtures (`packages/react/test/fixtures.tsx`, `packages/vue/test/fixtures.ts`, `packages/svelte/test/Fixture.svelte`, `packages/solid/test/fixtures.tsx`, `packages/angular/test/fixtures.ts`, `packages/astro/test/Fixture.astro`) render the same thing, and `test/parity/normalize.ts` lines up attribute order and whitespace before comparing.

Once you add a sample, the parity tests fail until every framework's fixtures have it.
