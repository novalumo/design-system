import { computed, useId, type Ref } from 'vue';

/** ラベル・補足・エラーと入力欄をつなぐ id と aria 属性 */
export const useField = (props: { id?: string; hint?: string; error?: string }) => {
  const auto = useId();
  const controlId = computed(() => props.id ?? `nv-${auto}`);
  const hintId = computed(() => (props.hint ? `${controlId.value}-hint` : undefined));
  const errorId = computed(() => (props.error ? `${controlId.value}-error` : undefined));
  const describedBy = computed(() => [errorId.value, hintId.value].filter(Boolean).join(' ') || undefined);
  return { controlId, hintId, errorId, describedBy } satisfies Record<string, Ref<string | undefined>>;
};
