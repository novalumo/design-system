# @novalumo/ui-solid

## 0.6.0

### Minor Changes

- 06cb62e: コンボボックス（`Combobox`、入力して候補から選ぶ）を足した。core に `bindCombobox`。
- e317491: パスワード（表示の切り替え付き）・数値（増減ボタン付き）・ワンタイムコードの入力欄を足し、ファイルの入力欄に見た目を付けた。アイコンに `minus`・`eye`・`eye-off` を足した。
- 84de188: セグメント（`Segmented`・`Segment`）を足した。短い選択肢から 1 つだけ選ぶ並びで、中身はネイティブのラジオ。

### Patch Changes

- Updated dependencies [06cb62e]
- Updated dependencies [e317491]
- Updated dependencies [84de188]
  - @novalumo/ui-core@0.6.0
  - @novalumo/ui-css@0.6.0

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
  - @novalumo/ui-css@0.5.0
  - @novalumo/ui-core@0.5.0
