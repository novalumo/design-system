/** ラベル・補足・エラーと入力欄をつなぐ id と aria 属性 */
export const fieldIds = (controlId, hint, error) => {
    const hintId = hint ? `${controlId}-hint` : undefined;
    const errorId = error ? `${controlId}-error` : undefined;
    const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
    return { controlId, hintId, errorId, describedBy };
};
