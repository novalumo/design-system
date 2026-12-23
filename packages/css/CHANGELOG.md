# @novalumo/ui-css

## 0.19.0

### Minor Changes

- `Tag`: `icon` shows an icon in a circle of the tone's colour in place of the dot, for a mark that should stand out. An emoji or your own drawing goes in `iconNode` (React, Solid), the `icon` slot (Vue, Astro), `iconSnippet` (Svelte) or `<span nvTagIcon>` (Angular). New icon: `building`

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.19.0

## 0.18.0

### Minor Changes

- Fill the gaps that sit:less and Keeploft had to work around.
  
  - Theming: `--nv-color-action` / `--nv-color-action-fg` recolour the primary button and selected chips, tabs and pages. Also `--nv-button-radius`, `--nv-chip-*`, `--nv-choice-accent*`, `--nv-fab-*`, `--nv-chart-accent` and `--nv-sidebar-width`, `data-nv-button="raised"`, and `.nv-focus-scope`. Colour tokens now have zero specificity, so a plain `:root` rule of yours wins wherever it is loaded. If you set a colour on `:root` only, it now applies in dark as well: set the dark value on `[data-theme='dark']` too
  - `checkTheme` in `@novalumo/design-tokens/theme` tests a product's own colours against WCAG AA
  - New components: `Heatmap`, `BarChart`, `Gauge` and `ToastGroup`
  - `Button`: size `xl` and `note`. `Alert`: `title` is optional. `Toast`: `variant` and `title`. `Progress`: `tone` and `size`
  - `Dialog`: `closable`, `busy` and `full`. `Menu`: `showLabel`. `MenuItem`: `href`
  - `ItemList`: `variant="cards"` and `ordered`. `Item`: press, `value`, `done`, `disabled` and `current`
  - `Stat`: `icon`, `inline` and a note. `Choice`: `icon`. `Avatar`: initials when the image fails, `referrerPolicy`. `Sidebar`: `fixed`
  - `TagInput`: `max`, `normalize`, `addOnBlur`, what is still being typed, and no visible label when it is named another way
  - Emoji or your own drawing in place of `icon` in `Empty`, `Stat`, `Choice`, `MenuItem` and `SidebarLink`

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.18.0

## 0.17.5

### Patch Changes

- 7c9a503: Keep the check of a chosen menu item at its full size when the label is long
- @novalumo/design-tokens@0.17.5

## 0.17.4

### Patch Changes

- Breadcrumb: keep the trail on one line and cut the current page short with an ellipsis instead of wrapping, use a chevron separator instead of a dot (a dot at the start of a line read as a list bullet), and drop the underline from ancestor links until hover.
- @novalumo/design-tokens@0.17.4

## 0.17.3

### Patch Changes

- Prose tables: only column headers (`thead th`) get the strong bottom rule. Row headers in the body now keep the row's own rule, so a row's line no longer changes shade halfway across.
- @novalumo/design-tokens@0.17.3

## 0.17.2

### Patch Changes

- Selected chips now use the same ink fill as the primary button instead of the blue primary colour, so a filter row sits with the buttons around it.
- @novalumo/design-tokens@0.17.2

## 0.17.1

### Patch Changes

- Stop the data table's wrapper from clipping the ends of the last row's border. The rounded corner is now only on the focus ring.
- @novalumo/design-tokens@0.17.1

## 0.17.0

### Minor Changes

- Add `Table` (`nv-table`), a data table for rows compared column by column, such as invoices, a ticket queue or an audit log. The wrapper is a named, focusable region that scrolls a wide table sideways, and `nv-table__num` right-aligns amounts with tabular figures. Angular uses `<div nvTable label="…"><table>…</table></div>`.

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.17.0

## 0.16.1

### Patch Changes

- Single-line inputs are now 44px tall, the same as an md button, so an input and its submit button line up in a row. The button docs now give the real heights (32, 44 and 52px).
- @novalumo/design-tokens@0.16.1

## 0.16.0

### Minor Changes

- Add slide components for Slidev and other decks: `Slide` (content, cover, section and statement layouts, colour tones and the circle-and-dot decoration), `SlideColumns` and `SlideFooter` (deck name and slide number). Type scales with the slide's width. The default spoken slide number (`slide` in core's messages) is in English and Japanese.

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.16.0

## 0.15.1

### Patch Changes

- @novalumo/design-tokens@0.15.1

## 0.15.0

### Minor Changes

- Add `Hero cover` (one image fills the hero edge to edge under a flat scrim, text aligned to the page width) and `Band bleed` (an edge-to-edge band whose content lines up with the page width, so sections on and off bands are equally wide). Both read the new `--nv-page-max` with `--nv-page-gutter`; the full-width navbar and corporate footer fall back to `--nv-page-max` too.

### Patch Changes

- @novalumo/design-tokens@0.15.0

## 0.14.1

### Patch Changes

- Full-width navbars and the corporate footer take their side padding from `--nv-page-gutter`, so they can line up with the page container. Corporate footer column titles are no longer uppercased.
- Updated dependencies
  - @novalumo/design-tokens@0.14.1

## 0.14.0

### Minor Changes

- Add components for app screens: ItemList and Item (rows with a thumbnail, meta and actions), Empty (empty state), TagInput (free-form tags with suggestions) and Sidebar (app navigation column). Menu items take an icon and can be choices (`checked`, role="menuitemradio"). Pressed icon-only buttons fill their icon. Cards get eight note colours (red, orange, yellow, green, teal, blue, purple, pink) for colours people pick themselves, and core gets 18 more icons.

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.14.0

## 0.13.0

### Minor Changes

- Add a `corporate` variant to `Navbar` (a taller full-width band whose current link is marked by bold text and a rule on the bottom edge) and to `Footer` (a full-bleed band aligned to the page width with small spaced column titles).

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.13.0

## 0.12.0

### Minor Changes

- Add section building blocks for corporate pages: `Band` (a rounded block of colour, with a dark `ink` tone), `Split` (text and media side by side), `Media` (a framed image with a ratio and the dot decoration), `eyebrow` and `tone` on `SectionHeader`, and `divided` on `FeatureGrid`.

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.12.0

## 0.11.0

### Patch Changes

- @novalumo/design-tokens@0.11.0

## 0.10.0

### Minor Changes

- コーポレートサイトや製品の紹介ページ向けに、ヒーロー（Hero）・CTA の帯（Cta）・特長（Feature・FeatureGrid）・フォームの組み方（Form・FormRow・FormActions）を足す。Astro の Button が `type="submit"` などの type を出さず、常に `type="button"` になっていたのを直す。SNS のアイコンに LINE（`line`）と LinkedIn（`linkedin`）を足す。

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.10.0

## 0.9.1

### Patch Changes

- 余白のずれを直す: ボタンのアイコン側の余白、狭い画面でナビの右に寄らないボタン類、説明を足した一覧の矢印の位置、選択中のチップの左右、アラートと開閉の下の余白、開閉の題の高さ
- @novalumo/design-tokens@0.9.1

## 0.9.0

### Minor Changes

- 140360e: ページの見出し（PageHeader）・セクションの見出し（SectionHeader）・項目と内容の一覧（DescriptionList・DescriptionItem）を足す。一覧は置いた場所の幅（コンテナクエリ）で横並びと縦積みを切り替える。

### Patch Changes

- Updated dependencies [140360e]
  - @novalumo/design-tokens@0.9.0

## 0.8.0

### Minor Changes

- c0c5425: 本文（Prose・`nv-prose`）と目次（Toc・`nv-toc`）を足す。本文は CMS が出す素の HTML（見出し・リスト・引用・コード・表・画像・埋め込み）を組み、目次はスクロールに合わせていまの見出しに aria-current="location" を付ける（core の bindToc）。目次には開け閉めできる形（collapsible）もある。

### Patch Changes

- Updated dependencies [c0c5425]
  - @novalumo/design-tokens@0.8.0

## 0.7.0

### Minor Changes

- 74b43ec: カレンダー（`Calendar`、月の表から日を選ぶ）を足した。core に `calendarHTML`・`bindCalendar` と日付の計算（`calendarWeeks`・`calendarKeyTarget` など）。
- 0675ca7: コマンドパレット（`CommandPalette`）を足す。core に `commandHTML`・`bindCommand`（絞り込み・上下・Enter・hotkey）。ui-web からも `commandHTML` を使える。
- 4c8168b: タイムライン（Timeline・TimelineItem）を足す。点を縦の線でつなぎ、日時・見出し・本文を並べる。
- b72044f: ツールバー（`Toolbar`・`ToolbarSeparator`）を足す。core に `bindToolbar`（Tab で入るのは 1 つ、中は左右・Home・End で移る）。
- b4a0900: ツリー（`Tree`）を足す。core に `treeHTML`・`bindTree`・`setTreeValue`。ui-web からも `treeHTML` を使える。

### Patch Changes

- Updated dependencies [74b43ec]
- Updated dependencies [0675ca7]
- Updated dependencies [4c8168b]
- Updated dependencies [b72044f]
- Updated dependencies [b4a0900]
  - @novalumo/design-tokens@0.7.0

## 0.6.0

### Minor Changes

- 06cb62e: コンボボックス（`Combobox`、入力して候補から選ぶ）を足した。core に `bindCombobox`。
- e317491: パスワード（表示の切り替え付き）・数値（増減ボタン付き）・ワンタイムコードの入力欄を足し、ファイルの入力欄に見た目を付けた。アイコンに `minus`・`eye`・`eye-off` を足した。
- 84de188: セグメント（`Segmented`・`Segment`）を足した。短い選択肢から 1 つだけ選ぶ並びで、中身はネイティブのラジオ。

### Patch Changes

- Updated dependencies [06cb62e]
- Updated dependencies [e317491]
- Updated dependencies [84de188]
  - @novalumo/design-tokens@0.6.0

## 0.5.0

### Minor Changes

- 4557135: Angular 21・22 の部品 `@novalumo/ui-angular` を追加。ネイティブの要素に付ける形（`<button nvButton>`・`<input nvInput>`）で、ほかのフレームワークと同じ HTML を出す。状態は `model()`（`[(checked)]`・`[(value)]`・`[(open)]`）で受け渡し、`routerLink` や `ngModel` もそのまま要素に付けられる。
- d4e7092: ポップオーバー（`Popover`）を追加し、メニューをボタンで開けるようにした（`id` と `popover="auto"`、開くボタンに `popovertarget`）。メニューは上下・Home・End キーで項目を移り、開くと最初の項目にフォーカスし、選ぶと閉じる。ダイアログに `alert`（`role="alertdialog"`）を追加。core の `bind*` は同じ要素に 2 回付けないようにした。
- b92030f: Solid 2 の部品 `@novalumo/ui-solid` を追加。名前と引数は React の部品と同じで、ほかのフレームワークと同じ HTML を出す。
- 4f0be72: フレームワークなしのページ向けに `@novalumo/ui-web` を追加。ドキュメントの nv- の HTML を書いて読み込むだけで、スイッチ・タブ・ダイアログ・ドロワー・スライダー・ドロップダウン・ツールチップ・カルーセルが動く。core に `enhance` を足し、Astro の部品も同じ仕組みに揃えた（ページ遷移のあとの付け直しは MutationObserver で行う）。

### Patch Changes

- Updated dependencies [4557135]
- Updated dependencies [d4e7092]
- Updated dependencies [b92030f]
- Updated dependencies [4f0be72]
  - @novalumo/design-tokens@0.5.0

## 0.4.0

### Minor Changes

- 第 3 弾の部品: アイコン付きのナビ IconNav / IconNavLink（画面下のバーと左のレール）、カルーセル Carousel / CarouselItem（自動送りなし）、日付・時刻の入力欄の調整。アイコンに home・user・bell・calendar を追加。

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.4.0

## 0.3.0

### Minor Changes

- Material Design 3 にあって足りなかった部品を追加した: `Chip` / `ChipGroup`（絞り込み）、`Progress`（線、値なしで流れる帯）、`Spinner`、`Slider`、`Tooltip`（Esc で隠せる）、`Divider`、`Fab`、`SearchField`。バッジは `.nv-badged` の中に `Count` か `Dot` を置く。アイコンに `search` を追加

### Patch Changes

- Updated dependencies
  - @novalumo/design-tokens@0.3.0

## 0.2.0

### Minor Changes

- 6355305: ナビのメニュー・フッターの部品を追加し、カードとナビの形を増やした。
  
  - カード: 画像と面の端のすき間を 8px から 12px にし、角丸を内外でそろえた。面なしの `tone="plain"` を追加
  - ナビ: `variant`（`floating` `bar` `plain`）と `center`、`NavbarBrand`・`NavbarActions` を追加
  - ナビのメニュー: `NavbarDropdown`（`mega` でメガメニュー）、`Drawer`（`end` `start` `bottom` `full` = 全画面メニュー）、`LinkGroup` / `LinkGroupItem`、`SocialLinks` / `SocialLink`（Simple Icons の 14 サービス）
  - フッター: `Footer`（`columns` `simple` `centered`、面は なし・`muted`・`ink`）・`FooterBrand`・`FooterNav`
  - アイコン: `menu` `close` `chevron`

### Patch Changes

- Updated dependencies [6355305]
  - @novalumo/design-tokens@0.2.0

## 0.1.1

### Patch Changes

- ブログ（blog.novalumo.com）に入れて見つかった使いにくい点を直した。
  
  - 欧文・和文の書体を CSS 変数 `--nv-font-latin` / `--nv-font-ja` で差し替えられるようにした（Astro の fonts API や next/font のようにフォント名にハッシュが付く読み込み方のため）
  - `Pagination` に `prevNext`（両端の「前へ」「次へ」。端のページでは押せなくする）と `prevLabel` / `nextLabel` を足した。行き先は `@novalumo/ui-core` の `paginationSteps`
  - `Tag` に `href` を足した（タグの一覧へのリンク。下線で押せることを示す）
  - 題がリンクのカードは、カーソルを載せると題に下線を出す（矢印のないカードでも押せることが分かるように）
- Updated dependencies
  - @novalumo/design-tokens@0.1.1
