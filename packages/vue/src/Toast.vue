<script setup lang="ts">
import Icon from './Icon.vue';

/** Toast. Put role="status" on its container (role="alert" when urgent) */
withDefaults(defineProps<{ glass?: boolean; icon?: boolean; role?: 'status' | 'alert' }>(), { glass: true, icon: true, role: 'status' });
</script>

<template>
  <div :role="role" :class="['nv-toast', glass && 'nv-glass']"><Icon v-if="icon" name="check" /><slot /></div>
</template>
