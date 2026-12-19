# @novalumo/ui-react

React 19 components for the Novalumo design system. Components have no look of their own; they only add the `nv-` classes of `@novalumo/ui-css` and ARIA attributes, so every framework gets the same HTML and the same look.

```sh
npm install @novalumo/ui-react @novalumo/ui-css tailwindcss
```

Load the CSS once for the whole site (on top of Tailwind CSS v4).

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

```tsx
import { Button, Input, Switch } from '@novalumo/ui-react';

<Input label="Email" type="email" required />
<Switch aria-label="Notifications" checked={on} onCheckedChange={setOn} />
<Button type="submit" arrow>Send</Button>
```

Default labels are English. Wrap the app in `<LocaleProvider locale="ja">` for Japanese.

Docs: https://designsystem.novalumo.com · Component samples (Storybook): https://designsystem.storybook.novalumo.dev

License: MIT
