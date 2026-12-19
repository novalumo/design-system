# 開発の手引き

人にもエージェントにも向けた、このリポジトリで作業するための資料です。まずルートの [AGENTS.md](../AGENTS.md) を読み、作業に要るものを読んでください。

| ファイル                           | 中身                                                               |
| ---------------------------------- | ------------------------------------------------------------------ |
| [architecture.md](architecture.md) | トークン・CSS・core・部品の層と、同じ HTML を保つ仕組み            |
| [components.md](components.md)     | 部品を足す・直すときの手順と確認                                   |
| [pitfalls.md](pitfalls.md)         | 実際に時間を取られた落とし穴（フレームワーク・ブラウザ・道具ごと） |
| [releasing.md](releasing.md)       | Changesets・版上げ・npm への公開・サイトと Storybook の公開        |

## リポジトリの構成

```
packages/
  tokens/     トークンの定義（src/tokens.ts）と生成物
  css/        部品の CSS（nv- クラス）
  core/       クラス名・型・アイコン・ブラウザでの動き
  astro/      Astro の部品（.astro のまま配る）
  react/      React 19 の部品
  vue/        Vue 3.5 の部品
  svelte/     Svelte 5 の部品
  solid/      Solid 2 の部品（JSX のまま配る）
  angular/    Angular 21・22 の部品（ネイティブの要素に付ける。ngc でビルド）
  web/        フレームワークなしの HTML を動かすスクリプト（core の enhance と 1 ファイル版）
apps/
  site/       ブランドページ（/）とドキュメント（/docs/、Starlight）
  storybook/  HTML の Storybook
test/parity/  すべてのフレームワークで同じ HTML を出すための見本
scripts/      モックの生成（build-mock.ts）と npm への公開（publish.ts）
docs/mock/    ビルドした CSS を埋め込んだ 1 ファイルのモック
```

## 進め方

- **小さく、毎回緑に。** 変更はそれを確かめるテストと一緒に入れます。不具合の修正には、直す前に落ちるテストを付けます。
- **既にある部品から始める。** 新しい部品は、形の近い部品（例: 開くものなら Drawer、切り替えなら Tabs）を写して作ります。
- **すべてのフレームワークを同時に。** 1 つのフレームワークにだけ合う形なら、形が間違っています。
- **見た目を変えるときは画面で確かめる。** ドキュメントのプレビュー（`pnpm build:site` のあと `apps/site` で `npx astro preview`）を Playwright で撮り、ライト・ダーク・狭い幅で見ます。
- **PR は小さく分ける。** 1 つの PR では 1 つのことを変えます。

## マージ前の確認

```sh
pnpm lint
pnpm format:check
pnpm build
pnpm test
pnpm typecheck
pnpm build:site
pnpm release --dry-run
pnpm check:packages   # tarball を空の利用側に入れて使えるか（exports・型・Astro + Tailwind のビルド）
pnpm check:a11y       # build:site のあと、全ページをライト・ダークで axe にかける（WCAG 2.2 AA）
```

CI（`.github/workflows/ci.yml`）も同じことに加え、`docs/mock` がコミット済みか、Storybook がビルドできるかを確かめます。`check:a11y` は `.github/workflows/a11y.yml` が毎週月曜と、見た目に関わるファイルを変える PR で実行します。ローカルの Chromium が Playwright の版と合わないときは `CHROMIUM_PATH` で実行ファイルを指定します。

## lint と整形

- **oxlint**（`.oxlintrc.json`）: correctness は error、suspicious は warn で、`pnpm lint` は警告も落とします。TypeScript・React・Vue・jsx-a11y・import・unicorn・vitest の規則を使います。規則を切るときは、その場で `oxlint-disable-next-line` と理由を書きます。全体で切るのは、部品の形で誤検知するものだけです。
- **oxfmt**（`.oxfmtrc.json`）: TypeScript・CSS・JSON・Markdown・MDX・Vue を整形します。`.astro` と `.svelte` は整形しません（下の落とし穴を参照）。
- エディターは VS Code なら Oxc の拡張（`.vscode/extensions.json` で推奨）を入れると、保存時に整形と lint が効きます。

## 依存パッケージ

`pnpm-workspace.yaml` で次のように運用しています。

- **`minimumReleaseAge`**: 公開から 1 週間たっていない版は入れません。急ぎで入れる版は、理由を書いたうえで `minimumReleaseAgeExclude` に足します。
- **`trustPolicy: no-downgrade`**: 前の版にあった provenance や Trusted Publishing の証明がなくなった版は入れません。正当な理由で証明のない版を入れるときは、理由を書いて `trustPolicyExclude` に足します。
- **`blockExoticSubdeps`**: 依存の依存が git や URL を指していたら入れません。
- **`onlyBuiltDependencies`**: インストール時にスクリプトを実行してよい依存は、ここに並べたものだけです。
- **catalog**: 2 つ以上のパッケージで使う依存の版は `catalog:` にまとめ、各 `package.json` では `"catalog:"` と書きます。`pnpm add` は catalog にある依存なら自動で `catalog:` を使います（`catalogMode: prefer`）。peerDependencies は利用者に許す幅なので、catalog にせず個別に書きます。Svelte のパッケージだけは TypeScript 6 が要るので個別の版です。
