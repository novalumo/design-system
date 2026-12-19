# Novalumo Design System

[English](README.md)

Novalumo のサイトとプロダクトで共通に使うデザインシステムです。対象は novalumo.com・blog.novalumo.com・Novalumo アカウント・各プロダクトです。トークン・CSS（`nv-` クラス）と、Astro・React・Vue・Svelte・Solid・Angular の部品と、フレームワークなしの HTML を動かすスクリプトからなります。

**[ドキュメント](https://designsystem.novalumo.com/docs/)** · [Storybook](https://designsystem.storybook.novalumo.dev)

## 特徴

- **見た目は CSS 1 か所。** 各フレームワークの部品はクラスと ARIA 属性を付けるだけです。どのフレームワークでも同じ HTML が出ることをテストで確かめています。
- **WCAG 2.2 AA。** 色の組み合わせはテストで検証しています。操作部品は最小 32px で、フォーカスは 2px の輪です。色だけに頼らずに伝えます。
- **ライトとダーク。** `data-theme` と `prefers-color-scheme` で切り替わります。ライトは温かい白、ダークは青みのある紺です。
- **Tailwind v4 の上に載る。** リセットは Tailwind の preflight に任せます。部品は `components` レイヤーに入るので、ユーティリティで上書きできます。

## インストール

部品・CSS・Tailwind を入れます。

```sh
npm install @novalumo/ui-react @novalumo/ui-css tailwindcss
```

ほかのフレームワークでは `@novalumo/ui-react` を `@novalumo/ui-vue`・`@novalumo/ui-svelte`・`@novalumo/ui-solid`・`@novalumo/ui-angular`・`@novalumo/ui-astro` に替えます。

CSS は 1 回だけ読み込みます。

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

Tailwind を使わないサイトでは `@novalumo/ui-css/standalone.css` を読み込みます。preflight とトークンも入っています。

フレームワークを使わないページでは、ドキュメントの HTML をそのまま書き、`@novalumo/ui-web` を読み込むとスイッチ・タブ・ダイアログなどが動きます。

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/@novalumo/ui-web/dist/novalumo-ui.js"></script>
```

## 例

```tsx
import { Button, Input, Switch } from '@novalumo/ui-react';

<Input label="メールアドレス" type="email" required hint="仕事用のアドレス" />
<Switch aria-label="通知" checked={on} onCheckedChange={setOn} />
<Button type="submit" arrow>送信</Button>
```

Vue は `v-model`、Svelte は `bind:`、Solid は React と同じ `value` / `onValueChange`、Angular はネイティブの要素に付ける属性（`<button nvSwitch [(checked)]>`）、Astro と HTML（`@novalumo/ui-web`）は属性とイベント（`nv-change`）で状態を受け渡します。書き方は[フレームワークごとのページ](https://designsystem.novalumo.com/docs/frameworks/react/)にあります。

## 導入するときの注意

- ライトだけのサイトでは `<html data-theme="light">` を付けます。付けないと、OS がダークのときに部品だけダークになります。
- 文字は欧文 Figtree・和文 Noto Sans JP をサイト側で読み込みます。フォント名にハッシュが付く読み込み方（Astro の fonts API、next/font）では、生成された変数を `--nv-font-latin`・`--nv-font-ja` に渡します。
- 既存の Tailwind のサイトでは、`rounded-sm`〜`rounded-xl` と `blue-*`・`red-*`・`amber-*` がデザインシステムの値に置き換わります。
- 部品の既定の文言（「必須」「閉じる」など）は英語が既定です。日本語のサイトでは言語を `ja` に指定します。

詳しくは[導入](https://designsystem.novalumo.com/docs/install/)を見てください。

## パッケージ

| パッケージ                                   | 中身                                                              |
| -------------------------------------------- | ----------------------------------------------------------------- |
| [`@novalumo/design-tokens`](packages/tokens) | トークン（色・文字・形・余白）。CSS 変数・Tailwind のテーマ・JSON |
| [`@novalumo/ui-css`](packages/css)           | 部品の CSS（`nv-` クラス）                                        |
| [`@novalumo/ui-core`](packages/core)         | クラス名の組み立て・アイコン・キー操作などの共通処理              |
| [`@novalumo/ui-astro`](packages/astro)       | Astro の部品                                                      |
| [`@novalumo/ui-react`](packages/react)       | React 19 の部品                                                   |
| [`@novalumo/ui-vue`](packages/vue)           | Vue 3.5 の部品                                                    |
| [`@novalumo/ui-svelte`](packages/svelte)     | Svelte 5 の部品                                                   |
| [`@novalumo/ui-solid`](packages/solid)       | Solid 2 の部品                                                    |
| [`@novalumo/ui-angular`](packages/angular)   | Angular 21・22 の部品（ネイティブの要素に付ける）                 |
| [`@novalumo/ui-web`](packages/web)           | フレームワークなしの nv- の HTML を動かすスクリプト               |

すべて同じ版で npm に公開しています（MIT、provenance 付き）。

## 開発に加わる

[CONTRIBUTING.md](CONTRIBUTING.md)（英語）から読んでください。エージェントは [AGENTS.md](AGENTS.md) を読みます。

- アクセシビリティの問題の報告: [ACCESSIBILITY.md](ACCESSIBILITY.md)
- セキュリティの問題の報告: [SECURITY.md](SECURITY.md)

## ライセンス

[MIT](LICENSE)
