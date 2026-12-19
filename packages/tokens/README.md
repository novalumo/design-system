# @novalumo/design-tokens

Novalumo デザインシステムのトークン（色・角丸・余白・文字・影・すりガラス・動き）。ライトとダークの 2 テーマがあり、文字と地の組み合わせは WCAG 2.2 AA のコントラストを満たすことをテストしています。

```sh
npm install @novalumo/design-tokens
```

| 入口                                   | 中身                                                                         |
| -------------------------------------- | ---------------------------------------------------------------------------- |
| `@novalumo/design-tokens`              | TypeScript の値（`semantic`・`palette`・`radius` など）                      |
| `@novalumo/design-tokens/tokens.css`   | CSS 変数（`--nv-*`）。`data-theme` と OS の設定でライト / ダークを切り替える |
| `@novalumo/design-tokens/tailwind.css` | Tailwind CSS v4 の `@theme inline`                                           |
| `@novalumo/design-tokens/tokens.json`  | ほかのツール向けの JSON                                                      |
| `@novalumo/design-tokens/contrast`     | コントラスト比の計算                                                         |

```ts
import { semantic } from '@novalumo/design-tokens';

semantic.light.primary; // '#0068c9'
```

部品の CSS ごと使うときは `@novalumo/ui-css` を入れます（このパッケージも一緒に入ります）。

ドキュメント: https://designsystem.novalumo.com ／ 部品の見本（Storybook）: https://designsystem.storybook.novalumo.dev

ライセンス: MIT
