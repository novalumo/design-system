# 部品を足す・直す

## 足す順番

1. **CSS**: `packages/css/src/` の該当するファイル（なければ新しいファイルを作り `index.css` で読み込む）に `nv-` クラスを書く
2. **core**: クラス名を組み立てる関数・型・アイコン・動き（`bind*`）を足し、`pnpm --filter @novalumo/ui-core build`
3. **Astro と HTML**: `packages/astro/src/<Name>.astro` を作り、`src/index.ts` から出す。動きがあれば core の `enhance.ts` に足す（Astro と `@novalumo/ui-web` の両方に効く）。`packages/web/test` に操作のテストを足す
4. **React**: `packages/react/src/` の該当するファイルに足す（新しいファイルなら `index.ts` から出す）
5. **Vue**: `packages/vue/src/<Name>.vue` を作り、`index.ts` から出す
6. **Svelte**: `packages/svelte/src/lib/<Name>.svelte` を作り、`index.ts` から出す
7. **Solid**: `packages/solid/src/` の該当するファイルに足す（React と同じ名前・同じ引数）
8. **Angular**: `packages/angular/src/` の該当するファイルに、ネイティブの要素に付ける `nvXxx` を足し、`src/all.ts` の `NV_COMPONENTS` にも足す
9. **見本**: `test/parity/cases.ts` に HTML を足し、すべての fixtures に同じ組み立て方を足す
10. **ドキュメント**: `apps/site/src/content/docs/docs/components/` の MDX に見本と説明を足す
11. **記録**: `pnpm changeset` で変更を記録する（すべてのパッケージで同じ種類）

型（`types.ts` の新しい型）は 各フレームワークの index の `export type { … }` にも足します。

## 名前と引数

- 部品の名前は すべてのフレームワークで同じにします。子の部品は親の名前を前に付けます（`Navbar` → `NavbarLink`）。
- 名前が要る部品は `label` を必須にします。アイコンだけのボタンは `aria-label` を必ず付けます。
- 見た目の種類は `variant`、色の種類は `tone`、大きさは `size` にします。
- アイコンは `icon`（core のアイコン名）で受け、差し替えは Astro と Vue では slot、React と Solid では `iconNode`、Svelte では `iconSnippet`、Angular では中に置いた `<svg>` で受けます。

## 確かめること

- `pnpm test` と `pnpm typecheck` が通る
- ドキュメントのプレビューで、ライト・ダーク・幅 390px の見た目を撮って見る
- キーボードだけで操作できる。フォーカスの輪が見える
- 文字の位置（1 行のラベルの上下）と行間を画素で確かめる
- `pnpm build` のあと `docs/mock/index.html` をコミットする
