<script setup lang="ts">
import Icon from './Icon.vue';

/** トースト。置き場所に role="status"（急ぎは role="alert"） */
withDefaults(defineProps<{ glass?: boolean; icon?: boolean; role?: 'status' | 'alert' }>(), { glass: true, icon: true, role: 'status' });
</script>

<template>
  <div :role="role" :class="['nv-toast', glass && 'nv-glass']"><Icon v-if="icon" name="check" /><slot /></div>
</template>
