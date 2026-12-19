<script setup lang="ts">
import { dotClass, type DotTone } from '@novalumo/ui-core';

/** Page header: label (dot plus words), h1 and lead. The slot follows the lead (a search field and so on) */
withDefaults(defineProps<{ title: string; eyebrow?: string; tone?: DotTone; lead?: string }>(), { tone: 'mint' });
</script>

<template>
  <header class="nv-page-header">
    <span v-if="eyebrow != null" class="nv-tag"><span :class="dotClass(tone)" aria-hidden="true" />{{ eyebrow }}</span>
    <h1 class="nv-heading nv-page-header__title">{{ title }}</h1>
    <p v-if="lead != null" class="nv-page-header__lead">{{ lead }}</p>
    <slot />
  </header>
</template>
