# Changesets

公開する 7 パッケージ（`@novalumo/*`）は同じ版で出す（`config.json` の `fixed`）。

1. 変更を入れる PR で `pnpm changeset` を実行し、変更の種類（patch / minor / major）と説明を書いたファイルをこのフォルダに足す
2. 出すときは `pnpm changeset version` で版と CHANGELOG を更新し、その PR を main に入れる
3. main に入ると `.github/workflows/release.yml` が、まだ npm にない版を公開する
