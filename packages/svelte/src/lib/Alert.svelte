<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { alertClass, alertIcon, alertRole, cx, type AlertVariant } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  /** Alert: the result of an action, or a caution. The variant is conveyed by colour, icon and heading. Leave title out when one sentence (children) says it all */
  let { variant = 'info', title, role, class: className, children, ...rest }: Omit<HTMLAttributes<HTMLDivElement>, 'title'> & { variant?: AlertVariant; title?: string } = $props();
</script>

<div class={cx(alertClass(variant), className as string)} role={role ?? alertRole(variant)} {...rest}><Icon name={alertIcon[variant]} />{#if title != null}<p class="nv-alert__title">{title}</p>{/if}{#if children}<span>{@render children()}</span>{/if}</div>
