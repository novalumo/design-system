<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { alertIcon, cx, toastClass, type AlertVariant } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
    glass?: boolean;
    icon?: boolean;
    /** Colour and icon by result. Without it, the ink check */
    variant?: AlertVariant;
    /** Heading above the text */
    title?: string;
  };
  /** Toast: a result that needs no answer. role is status, or alert for danger. Stack several in a ToastGroup */
  let { glass = true, icon = true, variant, title, role, class: className, children, ...rest }: Props = $props();
</script>

<div role={role ?? (variant === 'danger' ? 'alert' : 'status')} class={cx(toastClass({ variant, titled: title != null, glass }), className as string)} {...rest}>{#if icon}<Icon name={variant ? alertIcon[variant] : 'check'} />{/if}{#if title != null}<div class="nv-toast__text"><p class="nv-toast__title">{title}</p>{#if children}<span>{@render children()}</span>{/if}</div>{:else}{@render children?.()}{/if}</div>
