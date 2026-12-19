# Pitfalls

A record of things that actually cost us time. If you get stuck on something similar, add it here.

## CSS and fonts

- **A consumer's reset beats `@layer`.** Rules outside a layer, such as `* { box-sizing: … }`, are stronger than the components' rules inside a layer. Components are written assuming `border-box`.
- **Figtree looks shifted up.** It has uneven space above and below, about 1px off at 14px. One-line labels are pushed down with `--nv-text-shift` (0.08em by default), and icons and arrows cancel it.
- **Icons are drawn inside their grid.** There are 2–4px of space outside the lines of the 24px grid, so inside a button the icon side looks wider. `.nv-button > svg` is pulled in by `-0.15em` on each side.
- **An `sr-only` element directly inside a flex component makes Chrome count the following line break as an item, adding one more gap.** The blog's Share button ended up 8px wider on the right. Wrap the hidden text together with the visible text in one span.
- **Measure spacing in pixels.** Half the line height sits below the last line, so text-heavy components look like they have more space at the bottom. Measure padding from the edge of the ink in a screenshot (this is how the alert and the disclosure bottoms were tightened).
- **Hashed font names.** Astro's fonts API and next/font add a hash to font names. Pass the generated variables to `--nv-font-latin` and `--nv-font-ja`, and set `fallbacks: []`. A `sans-serif` in the middle makes Japanese fall back to the OS font there.
- **A site's own `@theme` variables don't switch in dark mode.** Non-inline `@theme` variables resolve at `:root`, so their values don't change inside a `data-theme="dark"` element.
- **`.nv-gradient-text` is below 3:1 in light mode.** Use `.nv-gradient-mark` for headings.

## Frameworks

- **The Astro tests read the built core.** After changing core, run `pnpm --filter @novalumo/ui-core build`. Otherwise they fail with “… is not a function”.
- **An HTML comment inside a ternary in Astro's JSX is a syntax error.** Put explanations in the frontmatter.
- **React 19 adds a preload `<link>` for `<img>`.** Images in parity samples break the HTML match, so samples use text.
- **Vue's `aria-pressed` and similar take the strings `'true' | 'false'`.** Booleans don't type-check.
- **Vue prop defaults can call `inject`.** Vue sets the current instance while running a default factory, so `{ label: () => useMessages().main }` works.
- **Svelte uses TypeScript 6.** `@sveltejs/package` 3 requires it, so only the Svelte package has a different version.
- **Svelte's `tabindex` warning.** Where `tabindex="0"` is needed for keyboard use, as in a horizontally scrolling strip, write `svelte-ignore` with the reason.
- **Svelte parity tests must resolve `svelte` to its server build.** `@testing-library/svelte/vite` adds the browser condition, and `getContext` from the browser build throws during server rendering. Parity runs from `vitest.config.ts` without it; interaction tests run from `vitest.dom.config.ts`.
- **Svelte's `getContext` only works while a component initialises.** Read messages with `const t = useMessages()` before `$props()` and use `t.x` as the prop's fallback.

## Lint and formatting

- **`.astro` and `.svelte` are not formatted with oxfmt.** Component templates are written on one line so no whitespace appears between elements. Line breaks from formatting would create spaces between inline elements and change the look.
- **Vue templates may be formatted.** Vue's default (`whitespace: 'condense'`) removes whitespace containing line breaks at element boundaries, so formatting doesn't change the HTML (checked by the parity tests).
- **`[...el.childNodes]` can be flagged as a “useless spread”.** When removing elements while iterating, the live NodeList has to be copied into an array. Turn the rule off with the reason.

## Solid

- **Don't destructure props.** Solid components run once, so destructuring loses track of changes. Split off the rest with `omit(props, …)` and read values as `props.x`.
- **Solid 2's types are strict.** `aria-*` can't take booleans, so `ariaBool()` turns them into `"true"` / `"false"`. Use `tabindex`, not `tabIndex`. `focusable` isn't in the types, so it is spread in.
- **`Dynamic` adds `_hk` (a hydration marker) to server HTML.** The parity comparison ignores it.
- **Tests compile two ways.** Sample comparisons are compiled for the server (`vitest.config.ts`), interaction tests for the browser (`vitest.dom.config.ts`, `*.dom.test.tsx`). Solid 2 batches updates, so call `flush()` after an interaction before checking.

## Angular

- **Statically written inputs also stay as attributes.** `<div nvAlert variant="success">` outputs `variant="success"`. Inputs named like HTML attributes (`title`, `id`, `name`, `hidden`) would change meaning, so we don't create them (`heading`, `tipId`, `avatarName`). Parity samples pass inputs with `[x]="…"`, and the `nvXxx` selector attributes and Angular's `ng-` attributes are not compared.
- **The order of bound classes changes.** The parity comparison sorts classes.
- **Tests run after compiling with ngc.** JIT can't read signal inputs. The root `pnpm test` runs `test:compile` first. To run the partially compiled `@angular/common`, the tests load `@angular/compiler` first.
- **oxfmt also formats Angular templates inside `template:` and adds spaces around text.** `<button>{{ label }}</button>` became `" 月 "` and changed the HTML, so embedded formatting is off for `packages/angular` (overrides in `.oxfmtrc.json`).
- **TypeScript is 6.0.** Angular 22's ngc only accepts TypeScript 6.0, so it is pinned to `~6.0.3` instead of the catalog version.
- **`inject()` works in field initialisers.** Directives read default labels with `input(injectMessages().x)`.

## HTML (ui-web)

- **Vite drops `import './x.ts'` for files not listed in `sideEffects`.** `sideEffects` in `packages/web/package.json` only lists the shipped `dist` files, so `import './auto.ts'` in the single-file build (`src/standalone.ts`) removed the startup. Startup is now a call to `start()`. After changing the single-file build, load it in a real browser to check.
- **jsdom has no `showModal` or `close`.** Dialog tests add them to the prototype.
- **With Astro components and framework islands on one page, class-based behaviour also attaches to island components.** Switches and tabs only look at Astro's markers (`[data-nv-switch]`, `[data-nv-tabs]`).

## Docs and tools

- **TypeScript's `as const` can't be used inside MDX.**
- **In Storybook 11, the sidebar order is set by `storySorts` in `main.ts`.** `options.storySort` in `preview` has no effect. Theme keys must be ASCII (`light` / `dark`) for globals in the URL to work.
- **`pnpm build` regenerates `docs/mock/index.html`.** Forgetting to commit it fails CI. Revert the changes to `packages/svelte/.svelte-kit`.
- **`pnpm add` rewrites `pnpm-workspace.yaml` and drops its comments.** When a dependency is added to the catalog, check the comments are still there and restore them.
- **npm takes a few minutes to catch up.** Right after publishing, `npm view` can still show the previous version.
- **Starlight's root locale.** English pages are the root locale; in components, `Astro.locals.starlightRoute?.locale` is `'ja'` on Japanese pages and `undefined` on English ones. `Astro.currentLocale` is `'en'` or `'ja'`.
