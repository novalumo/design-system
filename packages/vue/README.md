# @novalumo/ui-vue

Novalumo デザインシステムの Vue 3.5 部品（39 個）。部品は見た目を持たず、`@novalumo/ui-css` の `nv-` クラスと ARIA 属性を付けるだけなので、どのフレームワークでも同じ HTML・同じ見た目になります。

```sh
npm install @novalumo/ui-vue @novalumo/ui-css tailwindcss
```

CSS はサイト全体で 1 回だけ読み込みます（Tailwind CSS v4 の上に載せます）。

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
  <Input v-model="email" label="メールアドレス" type="email" required />
  <Switch v-model="on" aria-label="通知" />
  <Button type="submit" arrow>送信</Button>
</template>
```

ドキュメント: https://designsystem.novalumo.com ／ 部品の見本（Storybook）: https://designsystem.storybook.novalumo.dev

ライセンス: MIT
