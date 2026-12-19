<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** フォームの 1 行に入力欄を横に並べる（置いた場所が 32rem 以上のとき） */
  let { class: className, children, ...rest }: HTMLAttributes<HTMLDivElement> = $props();
</script>

<div class={cx('nv-form__row', className as string)} {...rest}>{@render children?.()}</div>
