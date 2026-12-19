# @novalumo/ui-web

Novalumo デザインシステムの nv- の HTML を、読み込むだけで動かすスクリプトです。フレームワークを使わないページ向けで、独自のタグは使いません。

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@novalumo/ui-css/dist/standalone.css" />
<script type="module" src="https://cdn.jsdelivr.net/npm/@novalumo/ui-web/dist/novalumo-ui.js"></script>

<button type="button" role="switch" aria-checked="false" class="nv-switch" aria-label="通知"></button>
```

バンドラーを使うときは `import '@novalumo/ui-web/auto'`、範囲を決めて付けるときは `import { enhance } from '@novalumo/ui-web'` です。

使い方は [ドキュメント](https://designsystem.novalumo.com/docs/frameworks/web/) にあります。
