<script setup lang="ts">
import { socialLabels, socialPaths, type SocialNetwork } from '@novalumo/ui-core';

/** Social icon link. Without label, the service name is announced */
defineProps<{ network: SocialNetwork; href: string; label?: string }>();
</script>

<template>
  <li>
    <a class="nv-social__link" :href="href" :aria-label="label ?? socialLabels[network]">
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path :d="socialPaths[network]" fill="currentColor" /></svg>
    </a>
  </li>
</template>
