<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** フォームの送信ボタンなど */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-form__actions', className as string)} {...rest}>{@render children?.()}</div>
