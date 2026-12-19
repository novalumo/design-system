# 落とし穴

実際に時間を取られたことの記録です。同じことで困ったら、ここに足してください。

## CSS とフォント

- **利用側のリセットは `@layer` に勝つ。** レイヤーの外にある `* { box-sizing: … }` などは、レイヤーの中の部品の指定より強くなります。部品は `border-box` を前提に書きます。
- **Figtree は文字が上に寄って見える。** 上下の余白に差があり、14px で約 1px ずれます。1 行のラベルは `--nv-text-shift`（既定 0.08em）で下げ、アイコンや矢印では打ち消します。
- **アイコンは格子の内側に描かれている。** 24px の格子の線の外に 2〜4px の空きがあるので、ボタンに入れるとアイコン側の余白だけ広く見えます。`.nv-button > svg` は左右を `-0.15em` 詰めています。
- **flex の部品の直下に `sr-only` の要素を置くと、Chrome は後ろの改行を項目として数え、gap がもう 1 つ付く。** ブログの Share ボタンで右だけ 8px 広くなりました。見えない文言は見える文字と一緒に 1 つの span で包みます。
- **余白は画素で測る。** 行間の半分が最後の行の下に付くので、文字の多い部品は下の余白が広く見えます。左右・上下の余白は、画面を撮って墨の端から測ります（アラートと開閉の下はこれで詰めました）。
- **フォント名のハッシュ。** Astro の fonts API や next/font はフォント名にハッシュを付けます。生成された変数を `--nv-font-latin`・`--nv-font-ja` に渡し、`fallbacks: []` にします。途中に `sans-serif` があると、和文がそこで OS の書体になります。
- **サイト独自の `@theme` 変数はダークで切り替わらない。** inline でない `@theme` の変数は `:root` で解決されるので、`data-theme="dark"` の要素の中でも値が変わりません。
- **`.nv-gradient-text` はライトで 3:1 未満。** 見出しには `.nv-gradient-mark` を使います。

## フレームワーク

- **Astro のテストはビルド済みの core を読む。** core を直したら `pnpm --filter @novalumo/ui-core build` を実行します。しないと「〜 is not a function」で落ちます。
- **Astro の JSX の三項演算子の中に HTML コメントを書くと構文エラーになる。** 説明は frontmatter に書きます。
- **React 19 は `<img>` に preload の `<link>` を足す。** parity の見本に画像を入れると HTML が合わなくなるので、見本の中身は文字にします。
- **Vue の `aria-pressed` などは `'true' | 'false'` の文字列で渡す。** boolean だと型が合いません。
- **Svelte は TypeScript 6 を使う。** `@sveltejs/package` 3 の要求で、Svelte のパッケージだけ版が違います。
- **Svelte の `tabindex` の警告。** 横にスクロールする帯のように、キーボードで動かすために `tabindex="0"` が要る場所では `svelte-ignore` を理由と一緒に書きます。

## lint と整形

- **`.astro` と `.svelte` は oxfmt で整形しない。** 部品のテンプレートは、要素のあいだに空白が入らないよう 1 行で書いています。整形で改行が入ると、インラインの要素のあいだに空白ができて見た目が変わります。
- **Vue のテンプレートは整形してよい。** Vue の既定（`whitespace: 'condense'`）は改行を含む空白を要素の境目で消すので、整形しても HTML は変わりません（parity テストで確かめています）。
- **`[...el.childNodes]` を「余計な展開」と言われることがある。** 回しながら要素を消すときは、生きた NodeList を配列に写す必要があります。理由を書いて規則を切ります。

## Solid

- **props を分割代入しない。** Solid の部品は 1 回だけ実行されるので、分割代入すると値の変化を追えなくなります。`omit(props, …)` で残りを分け、値は `props.x` で読みます。
- **Solid 2 の型は厳しい。** `aria-*` に真偽値を渡せないので `ariaBool()` で `"true"` / `"false"` にします。`tabIndex` ではなく `tabindex`、`focusable` は型にないので広げて渡します。
- **`Dynamic` はサーバーの HTML に `_hk`（hydration の目印）を付ける。** parity の比較では無視しています。
- **テストは 2 通りにコンパイルする。** 見本との比較はサーバー用（`vitest.config.ts`）、操作のテストはブラウザー用（`vitest.dom.config.ts`、`*.dom.test.tsx`）です。Solid 2 は更新をまとめて反映するので、操作のあとに `flush()` を呼んでから確かめます。

## Angular

- **静的に書いた入力は属性としても残る。** `<div nvAlert variant="success">` は `variant="success"` を出します。HTML の属性と同じ名前（`title`・`id`・`name`・`hidden`）の入力は意味が変わるので作りません（`heading`・`tipId`・`avatarName`）。parity の見本では入力を `[x]="…"` で渡し、部品を選ぶ `nvXxx` 属性と Angular の `ng-` 属性は比べません。
- **束ねた class の並びは入れ替わる。** parity の比較では class を並べ替えています。
- **テストは ngc でコンパイルしてから動かす。** JIT ではシグナルの入力を読めません。ルートの `pnpm test` が先に `test:compile` を実行します。部分コンパイルの `@angular/common` を動かすため、テストの最初で `@angular/compiler` を読みます。
- **oxfmt は `template:` の中の Angular のテンプレートも整形し、文字の前後に空白を入れる。** `<button>{{ label }}</button>` が `" 月 "` になり HTML が変わったので、`packages/angular` では埋め込みの整形を切っています（`.oxfmtrc.json` の overrides）。
- **TypeScript は 6.0 系。** Angular 22 の ngc は TypeScript 6.0 だけを受け付けるので、catalog の版ではなく `~6.0.3` にしています。

## HTML（ui-web）

- **`sideEffects` に載っていないファイルの `import './x.ts'` は、Vite が消す。** `packages/web/package.json` の `sideEffects` は配る `dist` のファイルだけを挙げているので、1 ファイル版（`src/standalone.ts`）で `import './auto.ts'` と書くと起動が消えました。起動は `start()` を呼ぶ形にしています。1 ファイル版を直したら、ブラウザーで実際に読み込んで確かめます。
- **jsdom には `showModal` と `close` がない。** ダイアログのテストでは prototype に足します。
- **Astro の部品とフレームワークの島を同じページに置くと、クラスだけで探す動きは島の部品にも付く。** スイッチとタブは Astro の印（`[data-nv-switch]`・`[data-nv-tabs]`）だけを見るようにしています。

## ドキュメントと道具

- **MDX の中では TypeScript の `as const` が使えない。**
- **Storybook 11 では、サイドバーの並びは `main.ts` の `storySorts` で決める。** `preview` の `options.storySort` は効きません。themes のキーは ASCII（`light` / `dark`）にしないと、URL の globals が効きません。
- **`docs/mock/index.html` は `pnpm build` で作り直される。** コミットし忘れると CI が落ちます。`packages/svelte/.svelte-kit` の変更は戻します。
- **`pnpm add` は `pnpm-workspace.yaml` を書き直し、コメントを消す。** catalog に依存が足されたときは、コメントが残っているか確かめて戻します。
- **npm への反映は数分ずれる。** 公開直後の `npm view` では前の版が出ることがあります。
