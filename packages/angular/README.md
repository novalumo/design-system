# @novalumo/ui-angular

Angular 21 and 22 components for the Novalumo design system. They are directives on native elements and output the same HTML as the other frameworks.

```sh
pnpm add @novalumo/ui-angular @novalumo/ui-css
```

```html
<div nvField label="Email"><input nvInput type="email" required [(ngModel)]="email" /></div>
<button nvSwitch aria-label="Notifications" [(checked)]="on"></button>
<button nvButton type="submit" arrow>Save</button>
```

Default labels follow `LOCALE_ID`, or `provideNvLocale('ja')`. See the [docs](https://designsystem.novalumo.com/docs/frameworks/angular/).
