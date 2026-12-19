import {
  useEffect,
  useId,
  useRef,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import { bindNumber, bindPassword, cx } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';

type FieldOwn = {
  /** ラベル。入力例（placeholder）をラベルの代わりにしない */
  label: ReactNode;
  /** 補足 */
  hint?: ReactNode;
  /** エラーの文言。渡すと aria-invalid になる */
  error?: ReactNode;
  /** 「必須」の印の文言 */
  requiredLabel?: ReactNode;
  /** 外側の .nv-field に付けるクラス */
  fieldClassName?: string;
};

/** ラベル・補足・エラーと、入力欄をつなぐ id と aria 属性 */
function useField(id: string | undefined, hint: ReactNode, error: ReactNode) {
  const auto = useId();
  const controlId = id ?? `nv${auto.replace(/:/g, '')}`;
  const hintId = hint != null ? `${controlId}-hint` : undefined;
  const errorId = error != null ? `${controlId}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(' ') || undefined;
  return { controlId, hintId, errorId, describedBy };
}

function FieldFrame(props: {
  controlId: string;
  label: ReactNode;
  required?: boolean;
  requiredLabel: ReactNode;
  hint?: ReactNode;
  hintId?: string;
  error?: ReactNode;
  errorId?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={cx('nv-field', props.className)}>
      <label className="nv-field__label" htmlFor={props.controlId}>
        {props.label}
        {props.required && <span className="nv-field__required">{props.requiredLabel}</span>}
      </label>
      {props.children}
      {props.error != null && (
        <span className="nv-field__error" id={props.errorId}>
          <Icon name="bang" />
          {props.error}
        </span>
      )}
      {props.hint != null && (
        <span className="nv-field__hint" id={props.hintId}>
          {props.hint}
        </span>
      )}
    </div>
  );
}

export type InputProps = InputHTMLAttributes<HTMLInputElement> & FieldOwn;

/** 1 行の入力欄（ラベル付き） */
export function Input({ label, hint, error, requiredLabel = '必須', fieldClassName, id, className, required, ...rest }: InputProps) {
  const f = useField(id, hint, error);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <input
        id={f.controlId}
        className={cx('nv-input', className)}
        required={required}
        aria-invalid={error != null ? true : undefined}
        aria-describedby={f.describedBy}
        {...rest}
      />
    </FieldFrame>
  );
}

export type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & FieldOwn;

/** 複数行の入力欄（ラベル付き） */
export function Textarea({ label, hint, error, requiredLabel = '必須', fieldClassName, id, className, required, ...rest }: TextareaProps) {
  const f = useField(id, hint, error);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <textarea
        id={f.controlId}
        className={cx('nv-input', className)}
        required={required}
        aria-invalid={error != null ? true : undefined}
        aria-describedby={f.describedBy}
        {...rest}
      />
    </FieldFrame>
  );
}

export type SelectOption = { value: string; label: string; disabled?: boolean };
export type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & FieldOwn & { options?: SelectOption[] };

/** 選択欄（ラベル付き）。options か <option> の子要素で選択肢を渡す */
export function Select({
  label,
  hint,
  error,
  requiredLabel = '必須',
  fieldClassName,
  id,
  className,
  required,
  options,
  children,
  ...rest
}: SelectProps) {
  const f = useField(id, hint, error);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <select
        id={f.controlId}
        className={cx('nv-input', className)}
        required={required}
        aria-invalid={error != null ? true : undefined}
        aria-describedby={f.describedBy}
        {...rest}
      >
        {options?.map((o) => (
          <option key={o.value} value={o.value} disabled={o.disabled}>
            {o.label}
          </option>
        ))}
        {children}
      </select>
    </FieldFrame>
  );
}

export type CheckProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode };

/** チェックボックス */
export function Checkbox({ label, className, ...rest }: CheckProps) {
  return (
    <label className={cx('nv-check', className)}>
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
}

/** ラジオ。同じ name で束ね、まとまりは <fieldset> と <legend> で名前を付ける */
export function Radio({ label, className, ...rest }: CheckProps) {
  return (
    <label className={cx('nv-check', className)}>
      <input type="radio" {...rest} />
      <span>{label}</span>
    </label>
  );
}

export type ChoiceProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'title'> & {
  title: ReactNode;
  description?: ReactNode;
  /** 既定は radio */
  type?: 'radio' | 'checkbox';
};

/** 選択カード: 説明を添えて選ばせるラジオ（またはチェックボックス） */
export function Choice({ title, description, type = 'radio', className, ...rest }: ChoiceProps) {
  return (
    <label className={cx('nv-choice', className)}>
      <input className="nv-visually-hidden" type={type} {...rest} />
      <strong>{title}</strong>
      {description != null && <span>{description}</span>}
    </label>
  );
}

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & FieldOwn & { showLabel?: string };

/** パスワードの入力欄。表示を切り替えるボタン付き（ボタンの名前は showLabel、状態は aria-pressed） */
export function PasswordInput({
  label,
  hint,
  error,
  requiredLabel = '必須',
  fieldClassName,
  id,
  className,
  required,
  showLabel = 'パスワードを表示',
  ...rest
}: PasswordInputProps) {
  const f = useField(id, hint, error);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindPassword(ref.current) : undefined), []);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <div ref={ref} className="nv-password">
        <input
          id={f.controlId}
          className={cx('nv-input', className)}
          type="password"
          required={required}
          aria-invalid={error != null ? true : undefined}
          aria-describedby={f.describedBy}
          {...rest}
        />
        <button type="button" className="nv-password__toggle" aria-label={showLabel} aria-pressed="false" aria-controls={f.controlId}>
          <Icon name="eye" />
          <Icon name="eye-off" />
        </button>
      </div>
    </FieldFrame>
  );
}

export type NumberInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> &
  FieldOwn & { decrementLabel?: string; incrementLabel?: string };

/** 数値の入力欄。両端に増減ボタン（Tab では止まらない。キーボードでは上下キーで増減する） */
export function NumberInput({
  label,
  hint,
  error,
  requiredLabel = '必須',
  fieldClassName,
  id,
  className,
  required,
  decrementLabel = '減らす',
  incrementLabel = '増やす',
  ...rest
}: NumberInputProps) {
  const f = useField(id, hint, error);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => (ref.current ? bindNumber(ref.current) : undefined), []);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <div ref={ref} className="nv-number">
        <button type="button" className="nv-number__dec" tabIndex={-1} aria-label={decrementLabel} aria-controls={f.controlId}>
          <Icon name="minus" />
        </button>
        <input
          id={f.controlId}
          className={cx('nv-input', className)}
          type="number"
          required={required}
          aria-invalid={error != null ? true : undefined}
          aria-describedby={f.describedBy}
          {...rest}
        />
        <button type="button" className="nv-number__inc" tabIndex={-1} aria-label={incrementLabel} aria-controls={f.controlId}>
          <Icon name="plus" />
        </button>
      </div>
    </FieldFrame>
  );
}

export type OtpInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'maxLength'> & FieldOwn & { length?: number };

/** ワンタイムコードの入力欄。1 つの入力欄なので、貼り付けと SMS の自動入力がそのまま効く */
export function OtpInput({
  label,
  hint,
  error,
  requiredLabel = '必須',
  fieldClassName,
  id,
  className,
  required,
  length = 6,
  style,
  ...rest
}: OtpInputProps) {
  const f = useField(id, hint, error);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <input
        id={f.controlId}
        className={cx('nv-input nv-otp', className)}
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={length}
        pattern="[0-9]*"
        required={required}
        aria-invalid={error != null ? true : undefined}
        aria-describedby={f.describedBy}
        style={{ '--_len': length, ...style } as CSSProperties}
        {...rest}
      />
    </FieldFrame>
  );
}
