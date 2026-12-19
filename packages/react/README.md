# @novalumo/ui-react

Novalumo デザインシステムの React 19 部品（39 個）。部品は見た目を持たず、`@novalumo/ui-css` の `nv-` クラスと ARIA 属性を付けるだけなので、どのフレームワークでも同じ HTML・同じ見た目になります。

```sh
npm install @novalumo/ui-react @novalumo/ui-css tailwindcss
```

CSS はサイト全体で 1 回だけ読み込みます（Tailwind CSS v4 の上に載せます）。

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

```tsx
import { Button, Input, Switch } from '@novalumo/ui-react';

<Input label="メールアドレス" type="email" required />
<Switch aria-label="通知" checked={on} onCheckedChange={setOn} />
<Button type="submit" arrow>送信</Button>
```

ドキュメント: https://designsystem.novalumo.com ／ 部品の見本（Storybook）: https://designsystem.storybook.novalumo.dev

ライセンス: MIT
