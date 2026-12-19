/** The ids and aria attributes linking the label, hint and error to the input */
export const fieldIds = (controlId: string, hint?: string, error?: string) => {
  const hintId = hint ? `${controlId}-hint` : undefined;
  const errorId = error ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return { controlId, hintId, errorId, describedBy };
};

export type FieldOwn = {
  /** Label. Never use a placeholder in place of a label */
  label: string;
  /** Hint */
  hint?: string;
  /** Error text. Passing it sets aria-invalid */
  error?: string;
  /** Text of the “required” mark */
  requiredLabel?: string;
  /** Class for the outer .nv-field */
  fieldClass?: string;
};
