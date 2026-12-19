<script lang="ts">
  import type { Snippet } from 'svelte';
  import { setLocale } from './locale.js';

  /** Sets the language of the default labels for every component inside (`en` or `ja`; other tags fall back to `en`) */
  let { locale, children }: { locale: string; children?: Snippet } = $props();
  // svelte-ignore state_referenced_locally
  setLocale(locale);
</script>

{@render children?.()}
