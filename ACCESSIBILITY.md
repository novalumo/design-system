# アクセシビリティ

Novalumo Design System は WCAG 2.2 AA を最低限の基準にしています。

- 色の組み合わせはテストで検証しています（`packages/tokens/test/contrast.test.ts`）。
- 操作部品は最小 32px で、キーボードで使えます。フォーカスは 2px の輪で示します。
- 状態は色だけでなく、形・印・ことばでも示します。
- 名前が要る部品（スイッチ・タブ・アイコンだけのボタンなど）は、名前を必須の引数にしています。
- 動きは `prefers-reduced-motion` で止まり、すりガラスは `prefers-reduced-transparency` で不透明になります。

部品ごとの使い方と注意は[ドキュメントのアクセシビリティ](https://designsystem.novalumo.com/docs/accessibility/)と各部品のページにあります。

## 問題の報告

キーボード・スクリーンリーダー・拡大表示などで使えない部品があれば、[issue](https://github.com/novalumo/design-system/issues) で知らせてください。部品・フレームワーク・ブラウザ・支援技術と、期待した動きを書いてもらえると助かります。
