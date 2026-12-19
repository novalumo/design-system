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
| `@novalumo/ui-css` | 部品の CSS（`nv-` クラス）。Tailwind v4 の上に載せ、リセットは Tailwind の preflight に任せる。部品は `base` / `components` レイヤーに入るので、Tailwind のユーティリティで上書きできる。Tailwind を使わないサイト向けに preflight・トークン込みの `dist/standalone.css` も出す |
| `@novalumo/ui-core` | 部品のクラス名・アイコンの線・ページ送りやタブのキー操作などの小さな計算。各フレームワークの部品が共通で使う |
| `@novalumo/ui-astro` | Astro の部品（`.astro` のまま配る。JS はスイッチ・タブ・ダイアログの小さな `<script>` だけ） |
| `@novalumo/ui-react` | React 19 の部品 |
| `@novalumo/ui-vue` | Vue 3.5 の部品（`v-model` 対応） |
| `@novalumo/ui-svelte` | Svelte 5 の部品（runes。`bind:` 対応） |

Astro・Vue・React・Svelte の部品は見た目を持たず、`@novalumo/ui-css` のクラスと ARIA 属性を付けるだけにする。見た目は CSS 1 か所で決まるので、どのフレームワークでも同じになる。クラス名の組み立ては `@novalumo/ui-core` にまとめてあり、`test/parity/cases.ts` の見本（22 件）と同じ HTML が 4 つのフレームワークすべてから出ることをテストで確かめている。

部品は 39 個: `Button` `Arrow` `Icon` / `Tag` `Dot` `Count` `Avatar` `AvatarGroup` `Ring` `Stat` / `Card` `CardTitle` `CardText` `CardMedia` `Meta` `Notice` `Alert` / `Input` `Textarea` `Select` `Checkbox` `Radio` `Choice` `Switch` / `Navbar` `NavbarLinks` `NavbarLink` `Tabs` `Breadcrumb` `Pagination` `Steps` `List` `ListItem` `Accordion` / `Menu` `MenuItem` `MenuSeparator` `Dialog` `Toast`。

## 使い方

CSS はどの使い方でも 1 回だけ読み込む。

```css
/* 基本: Tailwind v4 の上に載せる。リセットは Tailwind の preflight */
@import 'tailwindcss';
@import '@novalumo/ui-css'; /* トークンを Tailwind のテーマにする（bg-surface・text-fg・rounded-lg など）＋部品 */

/* Tailwind を使わないサイト: preflight・トークン・部品を 1 つにした CSS */
@import '@novalumo/ui-css/standalone.css';
```

- ライトだけのサイトは `<html data-theme="light">` を付ける（付けないと OS がダークのときに部品だけダークになる）。暗い帯の中だけ部品をダークにするときは、その要素に `data-theme="dark"`
- 文字は欧文 Figtree・和文 Noto Sans JP をサイトで読み込む。Astro の fonts API や next/font のようにフォント名にハッシュが付く読み込み方では、生成された変数を `--nv-font-latin`・`--nv-font-ja` に渡す（総称の `sans-serif` は付けない設定にする。途中に総称があると和文がそこで止まる）
- 既存の Tailwind のサイトでは、`rounded-sm`〜`rounded-xl` と `blue-*`・`red-*`・`amber-*` がデザインシステムの値に置き換わる

部品の CSS は自前のリセットを持たず、`box-sizing`・余白・リストの印・ボタンや入力欄の文字の継承などは preflight を前提にしている。

```html
<!-- HTML だけ -->
<body class="nv-root">
  <button class="nv-button" type="button">相談する</button>
</body>
```

```astro
---
// Astro
import { Button, Card, CardTitle, CardText, Switch } from '@novalumo/ui-astro';
---
<Card tone="mint" arrow>
  <CardTitle href="/services">サービス</CardTitle>
  <CardText>Web とアプリの開発</CardText>
</Card>
<Button href="/contact" arrow>相談する</Button>
<Switch aria-label="通知" checked />
```

```tsx
// React
import { Button, Input, Switch } from '@novalumo/ui-react';

<Input label="メールアドレス" type="email" required hint="仕事用のアドレス" />
<Switch aria-label="通知" checked={on} onCheckedChange={setOn} />
<Button type="submit" arrow>送信</Button>
```

```vue
<!-- Vue -->
<script setup lang="ts">
import { ref } from 'vue';
import { Button, Input, Switch } from '@novalumo/ui-vue';
const email = ref('');
const on = ref(true);
</script>
<template>
  <Input v-model="email" label="メールアドレス" type="email" required />
  <Switch v-model="on" aria-label="通知" />
  <Button type="submit" arrow>送信</Button>
</template>
```

```svelte
<!-- Svelte -->
<script lang="ts">
  import { Button, Input, Switch } from '@novalumo/ui-svelte';
  let email = $state('');
  let on = $state(true);
</script>
<Input bind:value={email} label="メールアドレス" type="email" required />
<Switch bind:checked={on} aria-label="通知" />
<Button type="submit" arrow>送信</Button>
```

状態を持つ部品の受け渡しはフレームワークの流儀に合わせる。

| 部品 | React | Vue | Svelte | Astro |
| --- | --- | --- | --- | --- |
| `Switch` | `checked` / `onCheckedChange`（`defaultChecked` も可） | `v-model` | `bind:checked` | 押すと `aria-checked` が切り替わり、`nv-change` イベント（`detail.checked`） |
| `Tabs` | `value` / `onValueChange`（`defaultValue` も可） | `v-model` | `bind:value` | 選ぶと `aria-controls` のパネルの `hidden` を切り替え、`nv-change`（`detail.value`） |
| `Dialog` | `open` / `onClose` | `v-model:open` | `bind:open` | 開くボタンに `data-nv-dialog-open="ダイアログの id"`、閉じるボタンに `data-nv-dialog-close` |
| 入力欄 | 通常の `value` / `onChange` | `v-model` | `bind:value`（`Checkbox` は `bind:checked`、`Radio` は `bind:group`） | 通常の属性 |

入力欄（`Input` `Textarea` `Select`）は `label` を必ず取り、`hint` と `error` を渡すと `aria-describedby` と `aria-invalid` を付ける。`Switch` と `Tabs` は名前（`aria-label` か `label`）が必須。

npm で公開している（MIT）。使う側は部品と CSS と Tailwind を入れる。

```sh
npm install @novalumo/ui-react @novalumo/ui-css tailwindcss   # Vue・Svelte・Astro は ui-vue・ui-svelte・ui-astro
```

## 開発

```sh
pnpm install
pnpm build            # トークン → CSS → docs/mock/index.html
pnpm test             # コントラストの検証・部品の HTML の一致・操作のテスト
pnpm typecheck        # 型の検査（Storybook のストーリーも含む）
pnpm storybook        # Storybook を http://localhost:6006 で開く
pnpm build:storybook  # 静的な Storybook を apps/storybook/storybook-static に出力
pnpm --filter @novalumo/site dev  # ブランドページとドキュメントを http://localhost:4321 で開く
pnpm build:site       # 静的なサイトを apps/site/dist に出力
```

### Storybook

`apps/storybook` は HTML 向けの Storybook（`@storybook/html-vite`）で、Tailwind（`@tailwindcss/vite`）を通して部品の CSS（`packages/css/src`）をそのまま読み込む（`.storybook/tailwind.css`。利用側のサイトと同じ読み込み方）。ストーリーでは Tailwind のユーティリティも使える。CSS を直すとその場で反映される。ストーリーは TypeScript で、`nv-` のクラスを付けた HTML を返す。

- **基本**: 色（意味の色・実測のコントラスト比）・文字・形と余白
- **部品**: 部品ごとの見本。Controls で文言や種類を変えられる
- **組み合わせ**: 部品を画面に組んだ例

ツールバーでライト / ダークを切り替えられる。Accessibility パネルには axe の検査結果が出る（WCAG 2.2 AA の規則。違反はエラー扱い）。Storybook の見本は HTML で書いてあり、各フレームワークの部品は同じ HTML を出す（`test/parity`）ので、見本の見た目がそのまま部品の見た目になる。「フレームワークで使う」のページに各フレームワークでの書き方がある。

### ブランドページとドキュメント（apps/site）

`apps/site` は Astro のサイトで、トップ（`/`）がデザインシステムのブランドページ、`/docs/` 以下が Starlight のドキュメント（導入・アクセシビリティ・色・文字・形・各部品・各フレームワーク）。どちらも `@novalumo/ui-astro` の部品で組んでいて、Astro で使うときの実例を兼ねる。

- CSS は Tailwind v4（`@tailwindcss/vite`）の上に `@novalumo/ui-css` を載せる。ドキュメントは `@astrojs/starlight-tailwind` で Starlight とつなぎ、Starlight の色（`--sl-color-*`）をトークンに合わせている（`src/styles/docs.css`）。
- テーマは Starlight と同じ `data-theme` と localStorage の `starlight-theme` を使うので、ブランドページとドキュメントで切り替えが引き継がれる。
- ドキュメントは `src/content/docs/docs/` の MDX。見本は `src/components/Example.astro`（部品をそのまま描き、下にコードを出す）。

`main` に入ると `.github/workflows/deploy-site.yml` がサイトをビルドし、Storybook と同じく Cloudflare Workers の静的アセットとして https://designsystem.novalumo.com に出す（設定は `apps/site/wrangler.jsonc`。見つからないページは Starlight の 404 ページを返す）。

### 公開

`main` に入ると GitHub Actions（`.github/workflows/deploy-storybook.yml`）が Storybook をビルドし、Cloudflare Workers の静的アセットとして https://designsystem.storybook.novalumo.dev に出す（設定は `apps/storybook/wrangler.jsonc`）。Actions の画面から手動でも実行できる。アカウント ID は `wrangler.jsonc` に書いてあり、リポジトリには secret `CLOUDFLARE_API_TOKEN`（Workers のスクリプトと、`novalumo.dev`・`novalumo.com` のゾーンの Workers ルート・DNS を編集できる API トークン。サイトのデプロイも同じトークンを使う）だけが要る。

PR では `.github/workflows/ci.yml` がビルド・テスト・型の検査・Storybook とサイトのビルドを確かめる。

### 公開（npm）

公開する 7 パッケージ（`@novalumo/*`）は同じ版で出す（Changesets の `fixed`）。

1. 変更を入れる PR で `pnpm changeset` を実行し、変更の種類と説明を `.changeset/` に足す
2. 出すときは `pnpm changeset version` で版と CHANGELOG を更新し、その PR を main に入れる
3. main に入ると `.github/workflows/release.yml` が、まだ npm にない版を `scripts/publish.ts` で公開する（`pnpm pack` で `workspace:*` を実際の版にしてから `npm publish`）

認証は npm の Trusted Publishing（OIDC）で、npm 側で各パッケージにこのリポジトリの `release.yml`・環境 `npm` を Trusted Publisher として登録してある。トークンは置かない（0.1.0 だけはパッケージがまだ npm になかったので NPM_TOKEN で出した）。公開物には provenance（どのコミットからビルドしたかの証明）が付く。CI では `pnpm release --dry-run` で、公開物を作れることだけを確かめる。

### 依存パッケージ

`pnpm-workspace.yaml` の `minimumReleaseAge` で、公開から 1 週間（10080 分）たっていない版は入れない。急ぎで入れる必要がある版は、理由を書いたうえで `minimumReleaseAgeExclude` に足す。

`docs/mock/index.html` はビルドした CSS を埋め込んだ 1 ファイルのモックで、ブラウザで直接開ける。`docs/mock/directions.html` はデザインの方向性の比較（検討中）。
