<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** フォーム: 中に入力欄を縦に積む。FormRow で横に並べ、FormActions に送信ボタンを置く */
  let { class: className, children, ...rest }: HTMLFormAttributes = $props();
</script>

<form class={cx('nv-form', className as string)} {...rest}>{@render children?.()}</form>
