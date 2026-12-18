<script lang="ts">
  import type { HTMLAttributes } from 'svelte/elements';
  import { avatarClass, cx, type AvatarTone } from '@novalumo/ui-core';

  type Props = HTMLAttributes<HTMLSpanElement> & {
    tone?: AvatarTone;
    /** 直径（px） */
    size?: number;
    src?: string;
    /** 画像の代替テキスト、または頭文字だけのときの名前 */
    name?: string;
  };
  /** 丸いアバター。画像がなければ頭文字を出す */
  let { tone = '', size, src, name, class: className, style, children, ...rest }: Props = $props();
  const s = $derived([size ? `--_size: ${size}px` : '', style ?? ''].filter(Boolean).join('; ') || undefined);
  const labelled = $derived(!src && name ? { role: 'img' as const, 'aria-label': name } : {});
</script>

<span class={cx(avatarClass(tone), className as string)} style={s} {...labelled} {...rest}>{#if src}<img {src} alt={name ?? ''} />{:else}{@render children?.()}{/if}</span>
