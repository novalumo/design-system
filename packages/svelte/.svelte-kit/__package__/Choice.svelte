<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';
  import { cx } from '@novalumo/ui-core';

  type Props = Omit<HTMLInputAttributes, 'type' | 'title'> & {
    title: string;
    description?: string;
    /** 既定は radio */
    type?: 'radio' | 'checkbox';
  };
  /** 選択カード: 説明を添えて選ばせるラジオ（またはチェックボックス） */
  let { title, description, type = 'radio', class: className, ...rest }: Props = $props();
</script>

<label class={cx('nv-choice', className as string)}><input class="nv-visually-hidden" {type} {...rest} /><strong>{title}</strong>{#if description}<span>{description}</span>{/if}</label>
