# Contributor guide

Material for working in this repository, for people and agents alike. Read [AGENTS.md](../AGENTS.md) at the root first, then whatever the work needs.

| File                               | Contents                                                                       |
| ---------------------------------- | ------------------------------------------------------------------------------ |
| [architecture.md](architecture.md) | The layers (tokens, CSS, core, components) and how the same HTML is kept       |
| [components.md](components.md)     | Steps and checks for adding or changing a component                            |
| [pitfalls.md](pitfalls.md)         | Pitfalls that actually cost us time (by framework, browser and tool)           |
| [releasing.md](releasing.md)       | Changesets, version bumps, publishing to npm, deploying the site and Storybook |

## Repository layout

```
packages/
  tokens/     token definitions (src/tokens.ts) and generated files
  css/        component CSS (nv- classes)
  core/       class names, types, icons, default labels, browser behaviour
  astro/      Astro components (shipped as .astro)
  react/      React 19 components
  vue/        Vue 3.5 components
  svelte/     Svelte 5 components
  solid/      Solid 2 components (shipped as JSX)
  angular/    Angular 21 and 22 components (directives on native elements, built with ngc)
  web/        script for framework-free HTML (core's enhance plus a single-file build)
apps/
  site/       brand page (/) and docs (/docs/, Starlight; Japanese under /ja/)
  storybook/  HTML Storybook
test/parity/  samples that make every framework output the same HTML
scripts/      mock generation (build-mock.ts) and publishing to npm (publish.ts)
docs/mock/    single-file mock with the built CSS embedded
```

## How to work

- **Small, and green every time.** A change goes in with the test that checks it. A bug fix comes with a test that fails before the fix.
- **Start from an existing component.** Build a new component by copying one with a similar shape (for example Drawer for something that opens, Tabs for switching).
- **Every framework at once.** If a shape only fits one framework, the shape is wrong.
- **Check visual changes on screen.** Take screenshots of the docs preview (`npx astro preview` in `apps/site` after `pnpm build:site`) with Playwright, in light, dark and a narrow width.
- **Keep PRs small.** One PR changes one thing.
- **English.** Code comments, docs, commit messages and PRs are written in English. Docs site pages also have a Japanese copy under `apps/site/src/content/docs/ja/`.

## Checks before merging

```sh
pnpm lint
pnpm format:check
pnpm build
pnpm test
pnpm typecheck
pnpm build:site
pnpm release --dry-run
pnpm check:packages   # install the tarballs in an empty consumer (exports, types, Astro + Tailwind build)
pnpm check:a11y       # after build:site, run axe on every page in light and dark (WCAG 2.2 AA)
```

CI (`.github/workflows/ci.yml`) does the same, and also checks that `docs/mock` is committed and that Storybook builds. `check:a11y` runs from `.github/workflows/a11y.yml` every Monday and on PRs that touch files affecting the look. When the local Chromium doesn't match Playwright's version, point `CHROMIUM_PATH` at the executable.

## Lint and formatting

- **oxlint** (`.oxlintrc.json`): correctness is an error, suspicious a warning, and `pnpm lint` fails on warnings too. It uses the TypeScript, React, Vue, jsx-a11y, import, unicorn and vitest rules. To turn a rule off, write `oxlint-disable-next-line` with the reason right there. Rules are only turned off globally when the component shapes cause false positives.
- **oxfmt** (`.oxfmtrc.json`): formats TypeScript, CSS, JSON, Markdown, MDX and Vue. `.astro` and `.svelte` are not formatted (see the pitfalls).
- In VS Code, install the Oxc extension (recommended in `.vscode/extensions.json`) to format and lint on save.

## Dependencies

`pnpm-workspace.yaml` is run like this:

- **`minimumReleaseAge`**: versions published less than a week ago are not installed. To take an urgent version, add it to `minimumReleaseAgeExclude` with the reason.
- **`trustPolicy: no-downgrade`**: versions that lost the provenance or Trusted Publishing attestation the previous version had are not installed. To take an unattested version for a legitimate reason, add it to `trustPolicyExclude` with the reason.
- **`blockExoticSubdeps`**: transitive dependencies pointing at git or a URL are not installed.
- **`onlyBuiltDependencies`**: only the dependencies listed here may run scripts at install time.
- **catalog**: versions of dependencies used by two or more packages go in `catalog:`, and each `package.json` says `"catalog:"`. `pnpm add` uses `catalog:` automatically for dependencies in the catalog (`catalogMode: prefer`). peerDependencies are the range we allow consumers, so they are written per package, not in the catalog. Only the Svelte package pins its own version, because it needs TypeScript 6.
