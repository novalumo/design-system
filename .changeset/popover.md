---
'@novalumo/design-tokens': minor
'@novalumo/ui-css': minor
'@novalumo/ui-core': minor
'@novalumo/ui-astro': minor
'@novalumo/ui-react': minor
'@novalumo/ui-vue': minor
'@novalumo/ui-svelte': minor
'@novalumo/ui-solid': minor
'@novalumo/ui-angular': minor
'@novalumo/ui-web': minor
---

ポップオーバー（`Popover`）を追加し、メニューをボタンで開けるようにした（`id` と `popover="auto"`、開くボタンに `popovertarget`）。メニューは上下・Home・End キーで項目を移り、開くと最初の項目にフォーカスし、選ぶと閉じる。ダイアログに `alert`（`role="alertdialog"`）を追加。core の `bind*` は同じ要素に 2 回付けないようにした。
