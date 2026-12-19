<script lang="ts">
  import type { HTMLDetailsAttributes } from 'svelte/elements';
  import { bindDropdown, cx } from '@novalumo/ui-core';
  import Icon from './Icon.svelte';

  type Props = HTMLDetailsAttributes & { label: string; mega?: boolean };
  /** Navbar dropdown (placed inside NavbarLinks). Opens with <details>; an outside click or Esc closes it. mega makes it a mega menu */
  let { label, mega = false, class: className, children, ...rest }: Props = $props();
  let el: HTMLDetailsElement | undefined = $state();
  $effect(() => (el ? bindDropdown(el) : undefined));
</script>

<li class="nv-navbar__item"><details bind:this={el} class={cx('nv-dropdown', mega && 'nv-dropdown--mega', className as string)} {...rest}><summary class="nv-navbar__link">{label}<Icon name="chevron" /></summary><div class="nv-dropdown__panel nv-glass">{@render children?.()}</div></details></li>
