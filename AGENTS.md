# Novalumo Design System

Novalumo のサイトとプロダクトで共通に使うデザインシステムです。見た目は `@novalumo/ui-css` の `nv-` クラスが 1 か所で決めます。Astro・React・Vue・Svelte・Solid・Angular の部品は、そのクラスと ARIA 属性を付けた HTML を出すだけの薄い層です。

## 全体の形

- **トークン**（`packages/tokens/src/tokens.ts`）が色・文字・形・余白の唯一の定義元です。CSS 変数・Tailwind のテーマ・JSON はここから生成します。
- **CSS**（`packages/css/src/*.css`）が部品の見た目です。Tailwind v4 の上に載り、`@layer components` に入ります。
- **core**（`packages/core/src`）がクラス名の組み立て（`classes.ts`）・型（`types.ts`）・アイコン（`icons.ts`）・ブラウザでの動き（`behavior.ts`）を持ちます。フレームワークに依存しません。
- **部品**（`packages/{astro,react,vue,svelte,solid,angular}`）は core を呼んで HTML を出します。動きは core の `bind*` 関数を mount 時に呼びます。Angular はネイティブの要素に付けるディレクティブ（`<button nvButton>`）です。
- **ui-web**（`packages/web`）はフレームワークなしのページ向けです。手で書いた nv- の HTML に core の `enhance`（`enhance.ts`）で動きを付けます。Astro の部品も同じ `enhance` を使います。
- **同じ HTML。** `test/parity/cases.ts` の見本と同じ HTML が すべてのフレームワークから出ることを、各パッケージの parity テストで確かめます。

## まず読むもの

1. [contributing/README.md](contributing/README.md): リポジトリの構成・進め方・マージ前の確認
2. [contributing/components.md](contributing/components.md): 部品を足す・直すときの手順
3. [contributing/pitfalls.md](contributing/pitfalls.md): 実際に時間を取られた落とし穴

## 決まり

- **ひとつの役割にひとつの部品。** 似た部品を組み合わせて同じことを言わせません（例: タグは点＋ことば、告知は 1 行の帯、結果はアラート）。
- **どのフレームワークでも同じ形。** 部品を足すときは CSS・core・すべてのフレームワーク・parity の見本・ドキュメントをそろえます。1 つだけ先に出しません。
- **見た目は CSS に。** 部品に style やフレームワーク固有の見た目を書きません。状態は ARIA 属性（`aria-current`・`aria-pressed` など）で表し、CSS はそれを見ます。
- **WCAG 2.2 AA を下回らない。** 色だけで伝えない・名前のない操作部品を作らない・フォーカスの輪を消さない。色を足したら `packages/tokens/test/contrast.test.ts` に組み合わせを足します。
- **自前のリセットを書かない。** preflight に任せます。利用側のレイヤー外のリセットは `@layer` に勝つので、部品は `box-sizing: border-box` を前提にします。
- **文字の位置は実測で。** Figtree は上下の余白に差があり、1 行のラベルは `--nv-text-shift` で下げています。文字や行間を変えたら、画面を撮って画素で確かめます。
- **依存を増やす前に相談する。** 公開するパッケージに実行時の依存を足すときや、公開 API の名前や形を変えるときは、先に人に確かめます。
- **ことばは日本語。** コメント・ドキュメント・コミットメッセージは日本語で書きます。コードの識別子は英語です。
- **コメントは要るときだけ。** 読んだ人が誤解しそうな理由（ブラウザの癖・WCAG の決まり・トレードオフ）だけを書きます。何をしているかは書きません。

## 確認するコマンド

```sh
pnpm lint        # oxlint（警告も落とす）
pnpm format      # oxfmt で整形（確認だけなら pnpm format:check）
pnpm build       # トークン → CSS → 部品 → docs/mock/index.html
pnpm test        # コントラスト・HTML の一致・操作
pnpm typecheck   # 型（Storybook とサイトも含む）
pnpm build:site  # ブランドページとドキュメント
pnpm check:packages  # 公開する tarball を空の利用側に入れて確かめる（exports・型・Astro のビルド）
```

- `pnpm build` は `docs/mock/index.html` を作り直します。CI はこれがコミット済みかを確かめるので、変わったらコミットします。Svelte のビルドで変わる `packages/svelte/.svelte-kit` は戻します。
- core を直したら `pnpm --filter @novalumo/ui-core build` を実行します。Astro のテストはビルド済みの core を読みます。
- テストが落ちたら、落ちたものだけを直しながら再実行します。

## 公開

パッケージはすべて同じ版で出します。部品を足す PR に `pnpm changeset` の記録を入れ、出すときは `pnpm changeset version` で版を上げて main に入れます。main で `package.json` の版が変わると Release が npm に公開します。詳しくは [contributing/releasing.md](contributing/releasing.md) にあります。
