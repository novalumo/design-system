<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { alertClass, alertIcon, alertRole, cx, type AlertVariant } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** アラート: 操作の結果や注意。種類は色・アイコン・見出しで伝える */
  let { variant = 'info', title, role, class: className, children, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { variant?: AlertVariant; title: string } = $props();
</script>

<div class={cx(alertClass(variant), className as string)} role={role ?? alertRole(variant)} {...rest}><Icon name={alertIcon[variant]} /><p class="nv-alert__title">{title}</p>{#if children}<span>{@render children()}</span>{/if}</div>
