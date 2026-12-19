# 公開

## npm

`@novalumo/*` のパッケージはすべて同じ版で出します（Changesets の `fixed`）。

1. 変更を入れる PR で `pnpm changeset` を実行し、変更の種類と説明を `.changeset/` に足す
2. 出すときは `pnpm changeset version` で版と CHANGELOG を更新する。部品を足す PR に一緒に入れてもよい
3. main で `packages/*/package.json` の版が変わると、`.github/workflows/release.yml` が、まだ npm にない版を `scripts/publish.ts` で公開する（`pnpm pack` で `workspace:*` を実際の版にしてから `npm publish`）

`.changeset/` に記録があるだけでは公開されません。版を上げて初めて公開されます。

認証は npm の Trusted Publishing（OIDC）です。npm 側で各パッケージに、このリポジトリの `release.yml` と環境 `npm` を Trusted Publisher として登録してあり、トークンは置きません。公開物には provenance が付きます。CI では `pnpm release --dry-run` で公開物を作れることを、`pnpm check:packages` でその tarball をリポジトリの外の空の利用側に入れて使えること（exports が指すファイルがあるか・workspace: が残っていないか・Node からの import・型・Astro + Tailwind のビルド）を確かめます。files の漏れや exports の誤りは、ワークスペースのリンクで動くリポジトリの中では見つかりません。

### 新しいパッケージを初めて出すとき

npm の Trusted Publisher は、npm に既にあるパッケージにしか設定できません。新しいパッケージ（例: `@novalumo/ui-solid`）は、Release では警告を出して飛ばします。初回だけ次のどちらかで出します。

1. **手で出す**: npm に `@novalumo` の公開権限があるアカウントでログインし、`pnpm --filter <パッケージ名> build` のあと、そのパッケージのディレクトリで `pnpm publish --access public` を実行する（provenance は付かない）
2. **一時的なトークンで出す**: 2FA を回避できる granular token を secret `NPM_TOKEN` に入れ、`release.yml` の Publish に `NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}` を渡して Release を手動で実行し、終わったらトークンを消す

公開できたら、npm のパッケージの設定で Trusted Publisher（このリポジトリの `release.yml`、環境 `npm`）を登録します。次の版からは OIDC で出ます。

## サイトと Storybook

main に入ると、次の 2 つが Cloudflare Workers の静的アセットとして公開されます。

|                              | ワークフロー           | 公開先                                      | 設定                            |
| ---------------------------- | ---------------------- | ------------------------------------------- | ------------------------------- |
| ブランドページとドキュメント | `deploy-site.yml`      | https://designsystem.novalumo.com           | `apps/site/wrangler.jsonc`      |
| Storybook                    | `deploy-storybook.yml` | https://designsystem.storybook.novalumo.dev | `apps/storybook/wrangler.jsonc` |

どちらも secret `CLOUDFLARE_API_TOKEN` を使います。Workers のスクリプトと、`novalumo.dev`・`novalumo.com` のゾーンの Workers ルートと DNS を編集できる API トークンです。Actions の画面から手動でも実行できます。
