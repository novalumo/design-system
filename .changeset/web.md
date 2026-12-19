---
'@novalumo/design-tokens': minor
'@novalumo/ui-css': minor
'@novalumo/ui-core': minor
'@novalumo/ui-astro': minor
'@novalumo/ui-react': minor
'@novalumo/ui-vue': minor
'@novalumo/ui-svelte': minor
'@novalumo/ui-solid': minor
'@novalumo/ui-web': minor
---

フレームワークなしのページ向けに `@novalumo/ui-web` を追加。ドキュメントの nv- の HTML を書いて読み込むだけで、スイッチ・タブ・ダイアログ・ドロワー・スライダー・ドロップダウン・ツールチップ・カルーセルが動く。core に `enhance` を足し、Astro の部品も同じ仕組みに揃えた（ページ遷移のあとの付け直しは MutationObserver で行う）。
