---
'@novalumo/design-tokens': minor
'@novalumo/ui-css': minor
'@novalumo/ui-core': minor
'@novalumo/ui-astro': minor
'@novalumo/ui-react': minor
'@novalumo/ui-vue': minor
'@novalumo/ui-svelte': minor
---

ナビのメニュー・フッターの部品を追加し、カードとナビの形を増やした。

- カード: 画像と面の端のすき間を 8px から 12px にし、角丸を内外でそろえた。面なしの `tone="plain"` を追加
- ナビ: `variant`（`floating` `bar` `plain`）と `center`、`NavbarBrand`・`NavbarActions` を追加
- ナビのメニュー: `NavbarDropdown`（`mega` でメガメニュー）、`Drawer`（`end` `start` `bottom` `full` = 全画面メニュー）、`LinkGroup` / `LinkGroupItem`、`SocialLinks` / `SocialLink`（Simple Icons の 14 サービス）
- フッター: `Footer`（`columns` `simple` `centered`、面は なし・`muted`・`ink`）・`FooterBrand`・`FooterNav`
- アイコン: `menu` `close` `chevron`
