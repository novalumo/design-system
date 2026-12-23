<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { avatarClass, cx, nameInitial, type AvatarTone } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLSpanElement> & {
    tone?: AvatarTone;
    /** Diameter (px) */
    size?: number;
    src?: string;
    /** Alt text for the image, or the name when only initials are shown */
    name?: string;
    /** Passed to the image. Google's pictures need no-referrer */
    referrerpolicy?: ReferrerPolicy;
  };
  /** Round avatar. Without an image, or when it can't be read, shows children or the first letter of name */
  let { tone = '', size, src, name, referrerpolicy, class: className, style, children, ...rest }: Props = $props();
  const s = $derived([size ? `--_size: ${size}px` : '', style ?? ''].filter(Boolean).join('; ') || undefined);
  let failed: string | undefined = $state();
  let img: HTMLImageElement | undefined = $state();
  // The image may have failed before hydration, when nobody was listening
  $effect(() => {
    if (img?.complete && img.naturalWidth === 0) failed = src;
  });
  const shown = $derived(src && failed !== src ? src : undefined);
  const labelled = $derived(!shown && name ? { role: 'img' as const, 'aria-label': name } : {});
</script>

<span class={cx(avatarClass(tone), className as string)} style={s} {...labelled} {...rest}>{#if shown}<img bind:this={img} src={shown} alt={name ?? ''} {referrerpolicy} onerror={() => (failed = src)} />{:else if children}{@render children()}{:else}{nameInitial(name)}{/if}</span>
