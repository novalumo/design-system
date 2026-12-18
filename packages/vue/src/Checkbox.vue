<script setup lang="ts">
/** チェックボックス。v-model で真偽値を受け渡す。その他の属性は input に付く */
defineOptions({ inheritAttrs: false });
defineProps<{ label: string }>();
const checked = defineModel<boolean>({ default: false });
</script>

<template>
  <label class="nv-check"><input v-model="checked" type="checkbox" v-bind="$attrs" /><span>{{ label }}</span></label>
</template>
