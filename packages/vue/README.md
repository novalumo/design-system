# @novalumo/ui-vue

Vue 3.5 components for the Novalumo design system. Components have no look of their own; they only add the `nv-` classes of `@novalumo/ui-css` and ARIA attributes, so every framework gets the same HTML and the same look.

```sh
npm install @novalumo/ui-vue @novalumo/ui-css tailwindcss
```

Load the CSS once for the whole site (on top of Tailwind CSS v4).

```css
@import 'tailwindcss';
@import '@novalumo/ui-css';
```

```vue
<script setup lang="ts">
import { ref } from 'vue';
import { Button, Input, Switch } from '@novalumo/ui-vue';
const email = ref('');
const on = ref(true);
</script>
<template>
  <Input v-model="email" label="Email" type="email" required />
  <Switch v-model="on" aria-label="Notifications" />
  <Button type="submit" arrow>Send</Button>
</template>
```

Default labels are English. Use `app.provide(NV_LOCALE, 'ja')` for Japanese.

Docs: https://designsystem.novalumo.com · Component samples (Storybook): https://designsystem.storybook.novalumo.dev

License: MIT
