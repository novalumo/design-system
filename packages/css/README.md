# @novalumo/ui-css

Novalumo デザインシステムの CSS。`nv-` クラスの部品（ボタン・入力欄・カード・ナビ・ダイアログなど）と、トークンを Tailwind のテーマにする設定が入っています。リセットは Tailwind の preflight に任せます。

```sh
npm install @novalumo/ui-css tailwindcss
```

```css
@import 'tailwindcss';
@import '@novalumo/ui-css'; /* bg-surface・text-fg・rounded-lg なども使えるようになる */
```

```html
<body class="nv-root">
  <button class="nv-button" type="button">相談する</button>
</body>
```

Tailwind を使わないサイトは、preflight・トークン・部品を 1 つにした CSS を読み込みます。

```css
@import '@novalumo/ui-css/standalone.css';
```

テーマはライト・ダークの 2 つで、`<html data-theme="dark">` か OS の設定で切り替わります。

React・Vue・Svelte・Astro の部品は `@novalumo/ui-react`・`@novalumo/ui-vue`・`@novalumo/ui-svelte`・`@novalumo/ui-astro` にあります。

ドキュメント: https://designsystem.novalumo.com ／ 部品の見本（Storybook）: https://designsystem.storybook.novalumo.dev

ライセンス: MIT
