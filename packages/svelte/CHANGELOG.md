# @novalumo/ui-svelte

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
