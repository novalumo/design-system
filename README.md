# Novalumo Design System

コーポレートサイト（novalumo.com）・ブログ（blog.novalumo.com）・Novalumo アカウント・各プロダクトで共通に使うデザインシステム。

## 方針

- **フラットで角が取れた形**: 影は浮く面（メニュー・ダイアログ・トースト）だけ。ボタンとチップは pill、入力欄 14px、カード 20px、ダイアログ 28px
- **適度な透明感**: ナビ・ダイアログ・メニュー・トーストはすりガラス（`.nv-glass`）。文字を載せる面は不透明度 0.78 以上で、どんな背景でも 4.5:1 を保つ。透明度を下げる設定・非対応ブラウザでは不透明になる
- **WCAG 2.2 AA**: 色の組み合わせは `packages/tokens/test/contrast.test.ts` で検証。操作部品は最小 32px、フォーカスは 2px の輪、リンクは下線付き、エラーは文言とアイコンでも示す
- **ブランド**: グラデーションはライト `#5fe8b9` → `#38b6f8`、ダーク `#29d3c0` → `#3d84ff`（上に載せる文字は `#0b1220` だけ）。文字と塗りのボタンは濃くした青 `#0068c9`
- **トーン**: ライトは白ベースで、少し温かいニュートラル（sand）を使い、明るく優しく、かつフォーマルに。ダークは青みの強いニュートラル（slate）でクールに
- **文字**: 見出し・本文とも和文 Noto Sans JP、欧文 Figtree（novalumo.com・アカウントと同じ）。丸ゴシックにはせず、ロゴの丸みは形と線で受ける

## パッケージ

| パッケージ | 中身 |
| --- | --- |
| `@novalumo/design-tokens` | トークンの定義（`src/tokens.ts`）と生成物: CSS 変数 `dist/tokens.css`、Tailwind v4 テーマ `dist/tailwind.css`、`dist/tokens.json` |
| `@novalumo/ui-css` | フレームワーク非依存の部品 CSS（`nv-` クラス、`@layer nv.*`）。`dist/index.css` はトークン込み |
| `@novalumo/ui-astro` | Astro コンポーネント（JS なしで出力。novalumo.com・ブログ・form は Astro）（予定） |
| `@novalumo/ui-react` / `ui-vue` / `ui-svelte` | 同じクラスを出力する薄い部品（予定） |

Astro・Vue・React・Svelte の部品は見た目を持たず、`@novalumo/ui-css` のクラスと ARIA 属性を付けるだけにする。見た目は CSS 1 か所で決まるので、どのフレームワークでも同じになる。

## 使い方（予定）

```css
/* Tailwind v4 のサイト */
@import 'tailwindcss';
@import '@novalumo/design-tokens/tailwind.css'; /* bg-surface・text-fg・rounded-lg など */
@import '@novalumo/ui-css/components.css';
```

```html
<!-- CSS だけで使う -->
<link rel="stylesheet" href="@novalumo/ui-css/dist/index.css">
<body class="nv-root">
  <button class="nv-button nv-button--brand">無料で相談する</button>
</body>
```

ライト / ダークは OS の設定に従い、`<html data-theme="light|dark">` で上書きできる（account-frontend と同じ方式）。

## 開発

```sh
pnpm install
pnpm build            # トークン → CSS → docs/mock/index.html
pnpm test             # コントラストの検証
pnpm typecheck        # 型の検査（Storybook のストーリーも含む）
pnpm storybook        # Storybook を http://localhost:6006 で開く
pnpm build:storybook  # 静的な Storybook を apps/storybook/storybook-static に出力
```

### Storybook

`apps/storybook` は HTML 向けの Storybook（`@storybook/html-vite`）で、部品の CSS（`packages/css/src`）をそのまま読み込む。CSS を直すとその場で反映される。ストーリーは TypeScript で、`nv-` のクラスを付けた HTML を返す。

- **基本**: 色（意味の色・実測のコントラスト比）・文字・形と余白
- **部品**: 部品ごとの見本。Controls で文言や種類を変えられる
- **組み合わせ**: 部品を画面に組んだ例

ツールバーでライト / ダークを切り替えられる。Accessibility パネルには axe の検査結果が出る（WCAG 2.2 AA の規則。違反はエラー扱い）。Vue・React・Svelte・Astro の部品ができたら、同じ見本をそれぞれの部品で書いたストーリーを足す。

### 公開

`main` に入ると GitHub Actions（`.github/workflows/deploy-storybook.yml`）が Storybook をビルドし、Cloudflare Workers の静的アセットとして https://designsystem.storybook.novalumo.dev に出す（設定は `apps/storybook/wrangler.jsonc`）。Actions の画面から手動でも実行できる。リポジトリには次の 2 つが要る（novalumo.com と同じ名前）。

- secret `CLOUDFLARE_API_TOKEN`: Workers のスクリプトと、`novalumo.dev` のゾーンの Workers ルート・DNS を編集できる API トークン
- variable `CLOUDFLARE_ACCOUNT_ID`: Novalumo の Cloudflare アカウント ID

PR では `.github/workflows/ci.yml` がビルド・テスト・型の検査・Storybook のビルドを確かめる。

### 依存パッケージ

`pnpm-workspace.yaml` の `minimumReleaseAge` で、公開から 1 週間（10080 分）たっていない版は入れない。急ぎで入れる必要がある版は、理由を書いたうえで `minimumReleaseAgeExclude` に足す。

`docs/mock/index.html` はビルドした CSS を埋め込んだ 1 ファイルのモックで、ブラウザで直接開ける。`docs/mock/directions.html` はデザインの方向性の比較（検討中）。
