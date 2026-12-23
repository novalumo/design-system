'use client';

import {
  useEffect,
  useId,
  useRef,
  useState,
  type CSSProperties,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import {
  bindCombobox,
  bindNumber,
  bindPassword,
  bindTagInput,
  cx,
  joinTags,
  normalizeTags,
  setTagInputValue,
  setTagNormalizer,
  splitTags,
  tagListHTML,
  tagSuggestionsHTML,
  type IconName,
  type TagNormalizer,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

type FieldOwn = {
  /** Label. Never use a placeholder in place of a label */
  label: ReactNode;
  /** Hint */
  hint?: ReactNode;
  /** Error text. Passing it sets aria-invalid */
  error?: ReactNode;
  /** Text of the “required” mark */
  requiredLabel?: ReactNode;
  /** Class for the outer .nv-field */
  fieldClassName?: string;
};

/** The ids and aria attributes linking the label, hint and error to the input */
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
  label?: ReactNode;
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
      {props.label != null && (
        <label className="nv-field__label" htmlFor={props.controlId}>
          {props.label}
          {props.required && <span className="nv-field__required">{props.requiredLabel}</span>}
        </label>
      )}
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

/** Single-line input (with label) */
export function Input({ label, hint, error, requiredLabel, fieldClassName, id, className, required, ...rest }: InputProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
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

/** Multi-line input (with label) */
export function Textarea({ label, hint, error, requiredLabel, fieldClassName, id, className, required, ...rest }: TextareaProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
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

/** Select (with label). Pass options, or <option> children */
export function Select({
  label,
  hint,
  error,
  requiredLabel,
  fieldClassName,
  id,
  className,
  required,
  options,
  children,
  ...rest
}: SelectProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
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

/** Checkbox */
export function Checkbox({ label, className, ...rest }: CheckProps) {
  return (
    <label className={cx('nv-check', className)}>
      <input type="checkbox" {...rest} />
      <span>{label}</span>
    </label>
  );
}

/** Radio. Group by the same name and name the group with <fieldset> and <legend> */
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
  /** Defaults to radio */
  type?: 'radio' | 'checkbox';
  icon?: IconName;
  /** Element to use instead of the icon (an emoji and so on). Decorative */
  iconNode?: ReactNode;
};

/** Choice card: a radio (or checkbox) with a description */
export function Choice({ title, description, type = 'radio', icon, iconNode, className, ...rest }: ChoiceProps) {
  return (
    <label className={cx('nv-choice', className)}>
      <input className="nv-visually-hidden" type={type} {...rest} />
      {(iconNode != null || icon) && (
        <span className="nv-choice__icon" aria-hidden="true">
          {iconNode ?? <Icon name={icon!} />}
        </span>
      )}
      <strong>{title}</strong>
      {description != null && <span>{description}</span>}
    </label>
  );
}

export type PasswordInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & FieldOwn & { showLabel?: string };

/** Password input with a visibility toggle (named by showLabel, state in aria-pressed) */
export function PasswordInput({
  label,
  hint,
  error,
  requiredLabel,
  fieldClassName,
  id,
  className,
  required,
  showLabel,
  ...rest
}: PasswordInputProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
  showLabel ??= t.showPassword;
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

/** Number input with step buttons at both ends (skipped by Tab; the keyboard uses Up and Down) */
export function NumberInput({
  label,
  hint,
  error,
  requiredLabel,
  fieldClassName,
  id,
  className,
  required,
  decrementLabel,
  incrementLabel,
  ...rest
}: NumberInputProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
  decrementLabel ??= t.decrement;
  incrementLabel ??= t.increment;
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

/** One-time code input. It is a single input, so pasting and SMS autofill just work */
export function OtpInput({
  label,
  hint,
  error,
  requiredLabel,
  fieldClassName,
  id,
  className,
  required,
  length = 6,
  style,
  ...rest
}: OtpInputProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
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

export type ComboboxProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue'> &
  FieldOwn & {
    options: SelectOption[];
    /** value of the chosen suggestion. The input shows the suggestion's text */
    value?: string;
    /** When a suggestion is chosen */
    onValueChange?: (value: string) => void;
    /** Accessible name of the suggestion list */
    listLabel?: string;
  };

/** Combobox: type and pick a suggestion. Only suggestions containing the typed text show; Up, Down and Enter choose */
export function Combobox({
  label,
  hint,
  error,
  requiredLabel,
  fieldClassName,
  id,
  className,
  required,
  options,
  value,
  onValueChange,
  listLabel,
  ...rest
}: ComboboxProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
  listLabel ??= t.suggestions;
  const f = useField(id, hint, error);
  const ref = useRef<HTMLDivElement>(null);
  const handler = useRef(onValueChange);
  useEffect(() => {
    handler.current = onValueChange;
  });
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const off = bindCombobox(el);
    const onChange = (e: Event) => handler.current?.((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('nv-change', onChange);
    return () => {
      off();
      el.removeEventListener('nv-change', onChange);
    };
  }, []);
  const selected = options.find((o) => o.value === value);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <div ref={ref} className="nv-combobox">
        <input
          id={f.controlId}
          className={cx('nv-input', className)}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls={`${f.controlId}-list`}
          autoComplete="off"
          required={required}
          aria-invalid={error != null ? true : undefined}
          aria-describedby={f.describedBy}
          defaultValue={selected?.label}
          {...rest}
        />
        <div id={`${f.controlId}-list`} role="listbox" className="nv-combobox__list" aria-label={listLabel} hidden>
          {options.map((o, i) => (
            <div
              key={o.value}
              id={`${f.controlId}-opt-${i}`}
              role="option"
              className="nv-combobox__option"
              data-value={o.value}
              aria-selected={o.value === value}
              aria-disabled={o.disabled ? true : undefined}
            >
              {o.label}
            </div>
          ))}
        </div>
      </div>
    </FieldFrame>
  );
}

export type TagInputProps = Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'defaultValue' | 'name' | 'max'> &
  Omit<FieldOwn, 'label'> & {
    /** Label. Without it, pass aria-label or aria-labelledby */
    label?: ReactNode;
    /** The chosen tags */
    value?: string[];
    /** When a tag is added or removed */
    onValueChange?: (value: string[]) => void;
    /** Tags offered as one-press buttons under the input */
    suggestions?: string[];
    /** Sends one form value per tag under this name */
    name?: string;
    /** Accessible name of the suggestions */
    suggestionsLabel?: string;
    /** Name of a tag's remove button. {tag} is replaced with the tag */
    removeLabel?: string;
    /** Name of a suggestion's add button. {tag} is replaced with the tag */
    addLabel?: string;
    /** The most tags it takes */
    max?: number;
    /** Turns the tags so far plus what was typed into the new list, for rules of your own (split on spaces, lower-case) */
    normalize?: TagNormalizer;
    /** Also adds what was typed when focus leaves the field */
    addOnBlur?: boolean;
    /** The text typed but not added yet, on every change */
    onPendingChange?: (text: string) => void;
  };

/**
 * Tag input: Enter or a comma adds what was typed, Backspace in an empty input removes the last tag, × removes and suggestions add.
 * core draws the tags and suggestions, and a changed value is synced without redrawing the input
 */
export function TagInput({
  label,
  hint,
  error,
  requiredLabel,
  fieldClassName,
  id,
  className,
  required,
  value,
  onValueChange,
  suggestions = [],
  name,
  suggestionsLabel,
  removeLabel,
  addLabel,
  max,
  normalize,
  addOnBlur = false,
  onPendingChange,
  ...rest
}: TagInputProps) {
  const t = useMessages();
  requiredLabel ??= t.required;
  suggestionsLabel ??= t.suggestions;
  const labels = { remove: removeLabel ?? t.removeTag, add: addLabel ?? t.addTag };
  const f = useField(id, hint, error);
  const ref = useRef<HTMLDivElement>(null);
  const handler = useRef({ onValueChange, onPendingChange });
  useEffect(() => {
    handler.current = { onValueChange, onPendingChange };
    if (ref.current) setTagNormalizer(ref.current, normalize);
  });
  // The first render draws the lists; later changes are synced by the effects below so the input keeps focus
  const [first] = useState(() => normalizeTags(value ?? []));
  const [html] = useState(() => ({ list: tagListHTML(first, labels, name), sug: tagSuggestionsHTML(first, suggestions, labels, max) }));
  const sugKey = joinTags(suggestions);
  // setTagInputValue reads the suggestions, name and labels from the data attributes React has just written, so they are dependencies
  useEffect(() => {
    const el = ref.current;
    if (el) setTagInputValue(el, value ?? splitTags(el.getAttribute('data-nv-value')));
    // oxlint-disable-next-line react/exhaustive-effect-dependencies
  }, [value, sugKey, name, max, labels.remove, labels.add]);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const off = bindTagInput(el);
    const onChange = (e: Event) => handler.current.onValueChange?.((e as CustomEvent<{ value: string[] }>).detail.value);
    const onPending = (e: Event) => handler.current.onPendingChange?.((e as CustomEvent<{ value: string }>).detail.value);
    el.addEventListener('nv-change', onChange);
    el.addEventListener('nv-pending', onPending);
    return () => {
      off();
      el.removeEventListener('nv-change', onChange);
      el.removeEventListener('nv-pending', onPending);
    };
  }, []);
  return (
    <FieldFrame {...f} label={label} required={required} requiredLabel={requiredLabel} hint={hint} error={error} className={fieldClassName}>
      <div
        ref={ref}
        className="nv-taginput"
        data-nv-value={joinTags(value ? normalizeTags(value) : first)}
        data-nv-suggestions={sugKey}
        data-nv-name={name}
        data-nv-remove={labels.remove}
        data-nv-add={labels.add}
        data-nv-max={max}
        data-nv-blur={addOnBlur ? '' : undefined}
      >
        <ul className="nv-taginput__list" dangerouslySetInnerHTML={{ __html: html.list }} />
        <input
          id={f.controlId}
          className={cx('nv-input', className)}
          autoComplete="off"
          aria-invalid={error != null ? true : undefined}
          aria-describedby={f.describedBy}
          {...rest}
        />
        <div
          className="nv-taginput__suggestions"
          role="group"
          aria-label={suggestionsLabel}
          dangerouslySetInnerHTML={{ __html: html.sug }}
        />
      </div>
    </FieldFrame>
  );
}
