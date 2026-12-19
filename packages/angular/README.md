# @novalumo/ui-angular

Novalumo デザインシステムの Angular 21・22 の部品です。ネイティブの要素に付ける形で、ほかのフレームワークと同じ HTML を出します。

```sh
pnpm add @novalumo/ui-angular @novalumo/ui-css
```

```html
<div nvField label="メールアドレス"><input nvInput type="email" required [(ngModel)]="email" /></div>
<button nvSwitch aria-label="通知" [(checked)]="on"></button>
<button nvButton type="submit" arrow>保存する</button>
```

使い方は [ドキュメント](https://designsystem.novalumo.com/docs/frameworks/angular/) にあります。
