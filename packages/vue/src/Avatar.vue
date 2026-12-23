<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { avatarClass, nameInitial, type AvatarTone } from '@novalumo/ui-core';

/** Round avatar. Without an image, or when it can't be read, shows the slot or the first letter of name */
const props = withDefaults(
  defineProps<{
    tone?: AvatarTone;
    size?: number;
    src?: string;
    name?: string;
    /** Passed to the image. Google's pictures need no-referrer */
    referrerpolicy?: ReferrerPolicy;
  }>(),
  { tone: '' },
);
const style = computed(() => (props.size ? { '--_size': `${props.size}px` } : undefined));
const failed = ref<string>();
const img = ref<HTMLImageElement>();
const shown = computed(() => (props.src && failed.value !== props.src ? props.src : undefined));
// The image may have failed before hydration, when nobody was listening
onMounted(() => {
  if (img.value?.complete && img.value.naturalWidth === 0) failed.value = props.src;
});
</script>

<template>
  <span :class="avatarClass(tone)" :style="style" :role="!shown && name ? 'img' : undefined" :aria-label="shown ? undefined : name"
    ><img v-if="shown" ref="img" :src="shown" :alt="name ?? ''" :referrerpolicy="referrerpolicy" @error="failed = src" /><slot v-else>{{
      nameInitial(name)
    }}</slot></span
  >
</template>
