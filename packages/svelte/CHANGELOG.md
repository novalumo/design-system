# @novalumo/ui-svelte

## 0.4.0

### Minor Changes

- 第 3 弾の部品: アイコン付きのナビ IconNav / IconNavLink（画面下のバーと左のレール）、カルーセル Carousel / CarouselItem（自動送りなし）、日付・時刻の入力欄の調整。アイコンに home・user・bell・calendar を追加。

### Patch Changes

- Updated dependencies
  - @novalumo/ui-css@0.4.0
  - @novalumo/ui-core@0.4.0

## 0.3.0

### Minor Changes

- Material Design 3 にあって足りなかった部品を追加した: `Chip` / `ChipGroup`（絞り込み）、`Progress`（線、値なしで流れる帯）、`Spinner`、`Slider`、`Tooltip`（Esc で隠せる）、`Divider`、`Fab`、`SearchField`。バッジは `.nv-badged` の中に `Count` か `Dot` を置く。アイコンに `search` を追加

### Patch Changes

- Updated dependencies
  - @novalumo/ui-css@0.3.0
  - @novalumo/ui-core@0.3.0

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
  - @novalumo/ui-css@0.2.0
  - @novalumo/ui-core@0.2.0

## 0.1.1

### Patch Changes

- ブログ（blog.novalumo.com）に入れて見つかった使いにくい点を直した。
  
  - 欧文・和文の書体を CSS 変数 `--nv-font-latin` / `--nv-font-ja` で差し替えられるようにした（Astro の fonts API や next/font のようにフォント名にハッシュが付く読み込み方のため）
  - `Pagination` に `prevNext`（両端の「前へ」「次へ」。端のページでは押せなくする）と `prevLabel` / `nextLabel` を足した。行き先は `@novalumo/ui-core` の `paginationSteps`
  - `Tag` に `href` を足した（タグの一覧へのリンク。下線で押せることを示す）
  - 題がリンクのカードは、カーソルを載せると題に下線を出す（矢印のないカードでも押せることが分かるように）
- Updated dependencies
  - @novalumo/ui-core@0.1.1
  - @novalumo/ui-css@0.1.1
