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
'@novalumo/ui-angular': minor
---

本文（Prose・`nv-prose`）と目次（Toc・`nv-toc`）を足す。本文は CMS が出す素の HTML（見出し・リスト・引用・コード・表・画像・埋め込み）を組み、目次はスクロールに合わせていまの見出しに aria-current="location" を付ける（core の bindToc）。目次には開け閉めできる形（collapsible）もある。
