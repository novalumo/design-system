# @novalumo/ui-svelte

Svelte 5 components for the Novalumo design system. Components have no look of their own; they only add the `nv-` classes of `@novalumo/ui-css` and ARIA attributes, so every framework gets the same HTML and the same look.

```sh
npm install @novalumo/ui-svelte @novalumo/ui-css tailwindcss
```

Load the CSS once for the whole site (on top of Tailwind CSS v4).

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

```svelte
<script lang="ts">
  import { Button, Input, Switch } from '@novalumo/ui-svelte';
  let email = $state('');
  let on = $state(true);
</script>
<Input bind:value={email} label="Email" type="email" required />
<Switch bind:checked={on} aria-label="Notifications" />
<Button type="submit" arrow>Send</Button>
```

Default labels are English. Wrap the app in `<LocaleProvider locale="ja">` for Japanese.

Docs: https://designsystem.novalumo.com · Component samples (Storybook): https://designsystem.storybook.novalumo.dev

License: MIT
