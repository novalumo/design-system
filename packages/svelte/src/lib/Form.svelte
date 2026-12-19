<script lang="ts">
  import type { HTMLFormAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  /** Form: stacks inputs. FormRow puts them side by side; FormActions holds the submit button */
  let { class: className, children, ...rest }: HTMLFormAttributes = $props();
</script>

<form class={cx('nv-form', className as string)} {...rest}>{@render children?.()}</form>
