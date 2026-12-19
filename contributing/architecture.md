# 層と仕組み

## トークン

`packages/tokens/src/tokens.ts` が唯一の定義元です。ビルドで次の 3 つを作ります。

- `dist/tokens.css`: CSS 変数（`--nv-*`）。ライトは `:root`、ダークは `[data-theme="dark"]` と `prefers-color-scheme: dark`
- `dist/tailwind.css`: Tailwind v4 の `@theme`（`bg-surface`・`text-fg`・`rounded-lg` など）
- `dist/tokens.json`

色を足したり変えたりしたら、`packages/tokens/test/contrast.test.ts` に文字と地の組み合わせを足します。4.5:1（大きな文字と部品の輪郭は 3:1）を下回るとテストが落ちます。

## CSS

`packages/css/src/index.css` が入口で、部品ごとの CSS を読み込みます。

- 部品は `@layer components`、地の設定は `@layer base` に入ります。Tailwind のユーティリティ（`@layer utilities`）で上書きできます。
- リセットは書きません。`box-sizing`・余白・リストの印・ボタンや入力欄の文字の継承は preflight に任せます。
- Tailwind を使わないサイト向けに、preflight とトークンを含めた `dist/standalone.css` も出します。
- 状態は属性で表します（`[aria-current="page"]`・`[aria-pressed="true"]`・`[aria-invalid="true"]`・`:disabled`）。状態のためのクラスは作りません。
- すりガラス（`.nv-glass`）は浮く面だけに使います。文字を載せる面は不透明度 0.78 以上にします。

## core

`packages/core/src` はフレームワークに依存しない共通処理です。

| ファイル      | 中身                                                                                                         |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| `classes.ts`  | 部品のクラス名を組み立てる関数（`buttonClass` など）                                                         |
| `types.ts`    | 部品の種類の型（`ButtonVariant` など）。各フレームワークの index からも出す                                  |
| `icons.ts`    | 線のアイコンの path。`social.ts` は SNS のロゴ（Simple Icons、CC0）                                          |
| `logic.ts`    | ページ送りの番号・割合などの計算                                                                             |
| `behavior.ts` | ブラウザでの動き（`bindDropdown`・`bindTooltip`・`bindCarousel` など）。要素を受け取り、外すための関数を返す |
| `enhance.ts`  | 書いたままの HTML に動きを付ける `enhance`。文書へのイベントの委譲と、足された要素を MutationObserver で拾う |

## 部品

各フレームワークの部品は、どれも core を呼んで同じ HTML を出します。

|         | 状態の受け渡し                                      | 動き                                                                                                                               |
| ------- | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| Astro   | 属性と `nv-change` イベント                         | `src/client.ts` を `<script>` で読み、core の `enhance` を呼ぶ。スイッチとタブは `[data-nv-switch]`・`[data-nv-tabs]` だけを見る   |
| React   | `value` / `onValueChange` など（`default*` も可）   | `useEffect` で `bind*` を呼び、返った関数で外す                                                                                    |
| Vue     | `v-model`                                           | `onMounted` で `bind*`、`onBeforeUnmount` で外す                                                                                   |
| Svelte  | `bind:`                                             | `$effect` で `bind*` を呼ぶ                                                                                                        |
| Solid   | `value` / `onValueChange` など（React と同じ名前）  | `onSettled` で `bind*` を呼び、返った関数で外す                                                                                    |
| Angular | `[(checked)]`・`[(value)]`・`[(open)]`（`model()`） | `afterNextRender` で `bind*` を呼び、`DestroyRef` で外す。ネイティブの要素に付けるので、中の要素（`<a>`・`<input>`）は使う人が書く |
| HTML    | 属性と `nv-change` イベント                         | `@novalumo/ui-web` が core の `enhance` を呼ぶ。クラスと role（`.nv-switch[role="switch"]` など）で要素を探す                      |

## 同じ HTML を保つ

`test/parity/cases.ts` に、部品の組み立て方ごとの見本の HTML があります。各フレームワークの fixtures（`packages/react/test/fixtures.tsx`・`packages/vue/test/fixtures.ts`・`packages/svelte/test/Fixture.svelte`・`packages/solid/test/fixtures.tsx`・`packages/angular/test/fixtures.ts`・`packages/astro/test/Fixture.astro`）が同じ組み立て方で描き、`test/parity/normalize.ts` で属性の順番や空白をそろえてから比べます。

見本を足すと、すべてのフレームワークの fixtures を足すまで parity テストが落ちます。
