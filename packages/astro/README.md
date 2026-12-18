# @novalumo/ui-astro

Novalumo デザインシステムの Astro 部品（39 個）。部品は見た目を持たず、`@novalumo/ui-css` の `nv-` クラスと ARIA 属性を付けるだけなので、どのフレームワークでも同じ HTML・同じ見た目になります。

```sh
npm install @novalumo/ui-astro @novalumo/ui-css tailwindcss
```

CSS はサイト全体で 1 回だけ読み込みます（Tailwind CSS v4 の上に載せます）。

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

```astro
---
import { Button, Card, CardTitle, CardText } from '@novalumo/ui-astro';
---
<Card tone="mint" arrow>
  <CardTitle href="/services">サービス</CardTitle>
  <CardText>Web とアプリの開発</CardText>
</Card>
<Button href="/contact" arrow>相談する</Button>
```

JavaScript はスイッチ・タブ・ダイアログの小さな `<script>` だけです。

ドキュメント: https://designsystem.novalumo.com ／ 部品の見本（Storybook）: https://designsystem.storybook.novalumo.dev

ライセンス: MIT
