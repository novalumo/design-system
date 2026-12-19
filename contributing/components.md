# Adding or changing a component

## Order

1. **CSS**: write the `nv-` classes in the matching file under `packages/css/src/` (or create a file and import it from `index.css`)
2. **core**: add the class-name function, types, icons, behaviour (`bind*`) and any default labels (`messages.ts`, English and Japanese), then run `pnpm --filter @novalumo/ui-core build`
3. **Astro and HTML**: create `packages/astro/src/<Name>.astro` and export it from `src/index.ts`. Add behaviour to core's `enhance.ts` (it serves both Astro and `@novalumo/ui-web`). Add interaction tests in `packages/web/test`
4. **React**: add it to the matching file in `packages/react/src/` (export a new file from `index.ts`)
5. **Vue**: create `packages/vue/src/<Name>.vue` and export it from `index.ts`
6. **Svelte**: create `packages/svelte/src/lib/<Name>.svelte` and export it from `index.ts`
7. **Solid**: add it to the matching file in `packages/solid/src/` (same names and arguments as React)
8. **Angular**: add an `nvXxx` directive for the native element to the matching file in `packages/angular/src/`, and add it to `NV_COMPONENTS` in `src/all.ts`
9. **Samples**: add the HTML to `test/parity/cases.ts`, and the same build to every fixture
10. **Docs**: add a sample and an explanation to the MDX in `apps/site/src/content/docs/docs/components/`, and the Japanese version in `apps/site/src/content/docs/ja/docs/components/`
11. **Record**: run `pnpm changeset` (the same bump for every package)

New types in `types.ts` also go in each framework index's `export type { … }`.

## Names and arguments

- A component has the same name in every framework. Child components take the parent's name as a prefix (`Navbar` → `NavbarLink`).
- Components that need a name make `label` required. Icon-only buttons always get an `aria-label`.
- Visual variants are `variant`, colour variants `tone`, size `size`.
- Icons come in as `icon` (a core icon name). Replacements come through slots in Astro and Vue, `iconNode` in React and Solid, `iconSnippet` in Svelte, and an `<svg>` placed inside in Angular.
- Text the component shows by itself takes its default from core's messages (`useMessages()` / `injectMessages()` / `messagesFor(Astro)`), and a prop overrides it.

## What to check

- `pnpm test` and `pnpm typecheck` pass
- In the docs preview, screenshot light, dark and a 390px width
- Everything works with the keyboard alone, and the focus ring is visible
- Check where text sits (above and below one-line labels) and the line height in pixels
- After `pnpm build`, commit `docs/mock/index.html`
