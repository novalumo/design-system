# Releasing

## npm

All `@novalumo/*` packages ship with the same version (Changesets `fixed`).

1. In the PR with the change, run `pnpm changeset` and add the kind of change and a description to `.changeset/`
2. To release, update the versions and CHANGELOGs with `pnpm changeset version`. This can go in the same PR as the component
3. When a version in `packages/*/package.json` changes on main, `.github/workflows/release.yml` publishes the versions not yet on npm with `scripts/publish.ts` (`pnpm pack` turns `workspace:*` into real versions, then `npm publish`)

An entry in `.changeset/` alone publishes nothing. Packages are published only when the version is bumped.

Authentication is npm Trusted Publishing (OIDC). On npm, each package has this repository's `release.yml` and the `npm` environment registered as its Trusted Publisher, and no token is stored. Published packages carry provenance. In CI, `pnpm release --dry-run` checks that the packages can be built, and `pnpm check:packages` installs those tarballs in an empty consumer outside the repository (do the files exports point to exist, is any `workspace:` left, import from Node, types, an Astro + Tailwind build). Missing files or wrong exports can't be found inside the repository, where workspace links make everything work.

### Publishing a new package for the first time

npm's Trusted Publisher can only be set on packages that already exist on npm. Release warns about and skips a new package (for example `@novalumo/ui-solid`). The first time only, publish it one of these ways:

1. **By hand**: log in to npm with an account that can publish to `@novalumo`, run `pnpm --filter <package name> build`, then `pnpm publish --access public` in the package directory (no provenance)
2. **With a temporary token**: put a granular token that can bypass 2FA in the `NPM_TOKEN` secret, pass `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}` to the Publish step in `release.yml`, run Release by hand, then delete the token

Once it is published, register the Trusted Publisher (this repository's `release.yml`, environment `npm`) in the package's settings on npm. From the next version on, it publishes through OIDC.

## Site and Storybook

When changes land on main, these two are deployed as static assets on Cloudflare Workers.

|                     | Workflow               | URL                                         | Config                           |
| ------------------- | ---------------------- | ------------------------------------------- | -------------------------------- |
| Brand page and docs | `deploy-site.yml`      | https://designsystem.novalumo.com           | `apps/site/cloudflare.config.ts` |
| Storybook           | `deploy-storybook.yml` | https://designsystem.storybook.novalumo.dev | `apps/storybook/wrangler.jsonc`  |

Both use the `CLOUDFLARE_API_TOKEN` secret: an API token that can edit the Workers scripts, and the Workers routes and DNS of the `novalumo.dev` and `novalumo.com` zones. They can also be run by hand from the Actions page.
