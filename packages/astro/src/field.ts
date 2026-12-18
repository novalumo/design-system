import { uid } from '@novalumo/ui-core';

/** ラベル・補足・エラーと入力欄をつなぐ id と aria 属性 */
export const fieldIds = (id: string | undefined | null, hint?: string, error?: string) => {
  const controlId = id ?? uid('nv-field');
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return { controlId, hintId, errorId, describedBy };
};

export type FieldOwn = {
  /** ラベル。入力例（placeholder）をラベルの代わりにしない */
  label: string;
  /** 補足 */
  hint?: string;
  /** エラーの文言。渡すと aria-invalid になる */
  error?: string;
  /** 「必須」の印の文言 */
  requiredLabel?: string;
  /** 外側の .nv-field に付けるクラス */
  fieldClass?: string;
};
