<script setup lang="ts">
import { computed } from 'vue';
import { avatarClass, type AvatarTone } from '@novalumo/ui-core';

/** Round avatar. Shows initials (slot) without an image */
const props = withDefaults(defineProps<{ tone?: AvatarTone; size?: number; src?: string; name?: string }>(), { tone: '' });
const style = computed(() => (props.size ? { '--_size': `${props.size}px` } : undefined));
</script>

<template>
  <span v-if="src" :class="avatarClass(tone)" :style="style"><img :src="src" :alt="name ?? ''" /></span>
  <span v-else :class="avatarClass(tone)" :style="style" :role="name ? 'img' : undefined" :aria-label="name"><slot /></span>
</template>
