# Novalumo Design System

The design system shared by Novalumo's sites and products. The look is decided in one place: the `nv-` classes of `@novalumo/ui-css`. The Astro, React, Vue, Svelte, Solid and Angular components are a thin layer that only outputs HTML with those classes and ARIA attributes.

## The overall shape

- **Tokens** (`packages/tokens/src/tokens.ts`) are the single source of colour, type, shape and spacing. CSS variables, the Tailwind theme and JSON are generated from them.
- **CSS** (`packages/css/src/*.css`) is how the components look. It sits on top of Tailwind v4, in `@layer components`.
- **core** (`packages/core/src`) builds class names (`classes.ts`) and holds the types (`types.ts`), icons (`icons.ts`), browser behaviour (`behavior.ts`) and default labels (`messages.ts`). It depends on no framework.
- **Components** (`packages/{astro,react,vue,svelte,solid,angular}`) call core and output HTML. Behaviour comes from core's `bind*` functions, called on mount. Angular uses directives on native elements (`<button nvButton>`).
- **ui-web** (`packages/web`) is for pages without a framework. It adds behaviour to hand-written nv- HTML with core's `enhance` (`enhance.ts`). The Astro components use the same `enhance`.
- **The same HTML.** Each package's parity test checks that every framework outputs the same HTML as the samples in `test/parity/cases.ts`.

## Read first

1. [contributing/README.md](contributing/README.md): repository layout, how to work, checks before merging
2. [contributing/components.md](contributing/components.md): steps for adding or changing a component
3. [contributing/pitfalls.md](contributing/pitfalls.md): pitfalls that actually cost us time

## Rules

- **One component per role.** Don't combine similar components to say the same thing (for example: a tag is a dot or an icon plus words, a notice is a one-line band, a result is an alert).
- **The same shape in every framework.** When adding a component, line up the CSS, core, every framework, the parity samples and the docs. Never ship one framework first.
- **The look lives in CSS.** Components carry no styles or framework-specific looks. State is expressed with ARIA attributes (`aria-current`, `aria-pressed` and so on), and the CSS reads them.
- **Never below WCAG 2.2 AA.** Don't rely on colour alone, don't make controls without a name, don't remove the focus ring. When you add a colour, add its pairs to `packages/tokens/test/contrast.test.ts`.
- **No reset of our own.** Leave it to preflight. A consumer's reset outside a layer beats `@layer`, so components assume `box-sizing: border-box`.
- **Measure where text sits.** Figtree has uneven space above and below, so one-line labels are pushed down with `--nv-text-shift`. When you change type or line height, take a screenshot and check it in pixels.
- **Default labels come from core.** Text a component shows on its own (“Required”, “Close”, landmark names…) goes in `packages/core/src/messages.ts` with English and Japanese entries, never as a literal in a component.
- **Ask before adding dependencies.** Check with a person before adding a runtime dependency to a published package, or renaming or reshaping a public API.
- **English.** Comments, docs, commit messages and PRs are in English, and code identifiers too. The docs site has a Japanese mirror: when you add or change a page under `apps/site/src/content/docs/docs/`, update the same page under `apps/site/src/content/docs/ja/docs/`.
- **Comments only when needed.** Only write reasons a reader could get wrong (browser quirks, WCAG rules, trade-offs). Don't describe what the code does.

## Commands to check

```sh
pnpm lint        # oxlint (warnings fail too)
pnpm format      # format with oxfmt (pnpm format:check to only check)
pnpm build       # tokens → CSS → components → docs/mock/index.html
pnpm test        # contrast, matching HTML, interaction
pnpm typecheck   # types (Storybook and the site too)
pnpm build:site  # brand page and docs
pnpm check:packages  # install the published tarballs in an empty consumer (exports, types, Astro build)
```

- `pnpm build` regenerates `docs/mock/index.html`. CI checks that it is committed, so commit it when it changes. Revert the changes the Svelte build makes to `packages/svelte/.svelte-kit`.
- After changing core, run `pnpm --filter @novalumo/ui-core build`. The Astro tests read the built core.
- When a test fails, re-run only the failing ones while you fix them.

## Releasing

Every package ships with the same version. A PR that adds a component includes a `pnpm changeset` entry; to release, bump the version with `pnpm changeset version` and merge it into main. When a `package.json` version changes on main, Release publishes to npm. Details are in [contributing/releasing.md](contributing/releasing.md).
