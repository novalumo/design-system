/** ラベル・補足・エラーと入力欄をつなぐ id と aria 属性 */
export declare const fieldIds: (controlId: string, hint?: string, error?: string) => {
    controlId: string;
    hintId: string | undefined;
    errorId: string | undefined;
    describedBy: string | undefined;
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
