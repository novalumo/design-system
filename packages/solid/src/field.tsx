import type { JSX } from '@solidjs/web';
import { createEffect, createUniqueId, For, omit, onSettled, untrack } from 'solid-js';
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
import { withVars } from './util.ts';
import { useMessages } from './locale.tsx';

type FieldOwn = {
  /** Label. Never use a placeholder in place of a label */
  label: JSX.Element;
  /** Hint */
  hint?: JSX.Element;
  /** Error text. Passing it sets aria-invalid */
  error?: JSX.Element;
  /** Text of the “required” mark */
  requiredLabel?: JSX.Element;
  /** Class for the outer .nv-field */
  fieldClass?: string;
};

const OWN = ['label', 'hint', 'error', 'requiredLabel', 'fieldClass', 'id', 'class', 'required'] as const;

/** The ids and aria attributes linking the label, hint and error to the input */
function useField(props: Partial<FieldOwn> & { id?: unknown }) {
  const auto = `nv${createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const controlId = () => (typeof props.id === 'string' ? props.id : auto);
  const hintId = () => (props.hint != null ? `${controlId()}-hint` : undefined);
  const errorId = () => (props.error != null ? `${controlId()}-error` : undefined);
  const describedBy = () => [errorId(), hintId()].filter(Boolean).join(' ') || undefined;
  return { controlId, hintId, errorId, describedBy };
}

function FieldFrame(props: Partial<FieldOwn> & { f: ReturnType<typeof useField>; required?: unknown; children: JSX.Element }) {
  const t = useMessages();
  return (
    <div class={cx('nv-field', props.fieldClass)}>
      {props.label != null && (
        <label class="nv-field__label" for={props.f.controlId()}>
          {props.label}
          {props.required && <span class="nv-field__required">{props.requiredLabel ?? t.required}</span>}
        </label>
      )}
      {props.children}
      {props.error != null && (
        <span class="nv-field__error" id={props.f.errorId()}>
          <Icon name="bang" />
          {props.error}
        </span>
      )}
      {props.hint != null && (
        <span class="nv-field__hint" id={props.f.hintId()}>
          {props.hint}
        </span>
      )}
    </div>
  );
}

export type InputProps = JSX.InputHTMLAttributes<HTMLInputElement> & FieldOwn;

/** Single-line input (with label) */
export function Input(props: InputProps) {
  const rest = omit(props, ...OWN);
  const f = useField(props);
  return (
    <FieldFrame {...props} f={f}>
      <input
        id={f.controlId()}
        class={cx('nv-input', props.class as string)}
        required={props.required}
        aria-invalid={props.error != null ? 'true' : undefined}
        aria-describedby={f.describedBy()}
        {...rest}
      />
    </FieldFrame>
  );
}

export type TextareaProps = JSX.TextareaHTMLAttributes<HTMLTextAreaElement> & FieldOwn;

/** Multi-line input (with label) */
export function Textarea(props: TextareaProps) {
  const rest = omit(props, ...OWN);
  const f = useField(props);
  return (
    <FieldFrame {...props} f={f}>
      <textarea
        id={f.controlId()}
        class={cx('nv-input', props.class as string)}
        required={props.required}
        aria-invalid={props.error != null ? 'true' : undefined}
        aria-describedby={f.describedBy()}
        {...rest}
      />
    </FieldFrame>
  );
}

export type SelectOption = { value: string; label: string; disabled?: boolean };
export type SelectProps = JSX.SelectHTMLAttributes<HTMLSelectElement> & FieldOwn & { options?: SelectOption[] };

/** Select (with label). Pass options, or <option> children */
export function Select(props: SelectProps) {
  const rest = omit(props, ...OWN, 'options', 'children');
  const f = useField(props);
  return (
    <FieldFrame {...props} f={f}>
      <select
        id={f.controlId()}
        class={cx('nv-input', props.class as string)}
        required={props.required}
        aria-invalid={props.error != null ? 'true' : undefined}
        aria-describedby={f.describedBy()}
        {...rest}
      >
        <For each={props.options ?? []}>
          {(o) => (
            <option value={o.value} disabled={o.disabled}>
              {o.label}
            </option>
          )}
        </For>
        {props.children}
      </select>
    </FieldFrame>
  );
}

export type CheckProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: JSX.Element };

/** Checkbox */
export function Checkbox(props: CheckProps) {
  const rest = omit(props, 'label', 'class');
  return (
    <label class={cx('nv-check', props.class as string)}>
      <input type="checkbox" {...rest} />
      <span>{props.label}</span>
    </label>
  );
}

/** Radio. Group by the same name and name the group with <fieldset> and <legend> */
export function Radio(props: CheckProps) {
  const rest = omit(props, 'label', 'class');
  return (
    <label class={cx('nv-check', props.class as string)}>
      <input type="radio" {...rest} />
      <span>{props.label}</span>
    </label>
  );
}

export type ChoiceProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type' | 'title'> & {
  title: JSX.Element;
  description?: JSX.Element;
  /** Defaults to radio */
  type?: 'radio' | 'checkbox';
  icon?: IconName;
  /** Element to use instead of the icon (an emoji and so on). Decorative */
  iconNode?: JSX.Element;
};

/** Choice card: a radio (or checkbox) with a description */
export function Choice(props: ChoiceProps) {
  const rest = omit(props, 'title', 'description', 'type', 'icon', 'iconNode', 'class');
  return (
    <label class={cx('nv-choice', props.class as string)}>
      <input class="nv-visually-hidden" type={props.type ?? 'radio'} {...rest} />
      {(props.iconNode != null || props.icon) && (
        <span class="nv-choice__icon" aria-hidden="true">
          {props.iconNode ?? <Icon name={props.icon!} />}
        </span>
      )}
      <strong>{props.title}</strong>
      {props.description != null && <span>{props.description}</span>}
    </label>
  );
}

export type PasswordInputProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> & FieldOwn & { showLabel?: string };

/** Password input with a visibility toggle (named by showLabel, state in aria-pressed) */
export function PasswordInput(props: PasswordInputProps) {
  const t = useMessages();
  const rest = omit(props, ...OWN, 'showLabel');
  const f = useField(props);
  let el: HTMLDivElement | undefined;
  onSettled(() => (el ? bindPassword(el) : undefined));
  return (
    <FieldFrame {...props} f={f}>
      <div ref={(d) => (el = d)} class="nv-password">
        <input
          id={f.controlId()}
          class={cx('nv-input', props.class as string)}
          type="password"
          required={props.required}
          aria-invalid={props.error != null ? 'true' : undefined}
          aria-describedby={f.describedBy()}
          {...rest}
        />
        <button
          type="button"
          class="nv-password__toggle"
          aria-label={props.showLabel ?? t.showPassword}
          aria-pressed="false"
          aria-controls={f.controlId()}
        >
          <Icon name="eye" />
          <Icon name="eye-off" />
        </button>
      </div>
    </FieldFrame>
  );
}

export type NumberInputProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> &
  FieldOwn & { decrementLabel?: string; incrementLabel?: string };

/** Number input with step buttons at both ends (skipped by Tab; the keyboard uses Up and Down) */
export function NumberInput(props: NumberInputProps) {
  const t = useMessages();
  const rest = omit(props, ...OWN, 'decrementLabel', 'incrementLabel');
  const f = useField(props);
  let el: HTMLDivElement | undefined;
  onSettled(() => (el ? bindNumber(el) : undefined));
  return (
    <FieldFrame {...props} f={f}>
      <div ref={(d) => (el = d)} class="nv-number">
        <button
          type="button"
          class="nv-number__dec"
          tabindex={-1}
          aria-label={props.decrementLabel ?? t.decrement}
          aria-controls={f.controlId()}
        >
          <Icon name="minus" />
        </button>
        <input
          id={f.controlId()}
          class={cx('nv-input', props.class as string)}
          type="number"
          required={props.required}
          aria-invalid={props.error != null ? 'true' : undefined}
          aria-describedby={f.describedBy()}
          {...rest}
        />
        <button
          type="button"
          class="nv-number__inc"
          tabindex={-1}
          aria-label={props.incrementLabel ?? t.increment}
          aria-controls={f.controlId()}
        >
          <Icon name="plus" />
        </button>
      </div>
    </FieldFrame>
  );
}

export type OtpInputProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type' | 'maxlength'> & FieldOwn & { length?: number };

/** One-time code input. It is a single input, so pasting and SMS autofill just work */
export function OtpInput(props: OtpInputProps) {
  const rest = omit(props, ...OWN, 'length', 'style');
  const f = useField(props);
  const len = () => props.length ?? 6;
  return (
    <FieldFrame {...props} f={f}>
      <input
        id={f.controlId()}
        class={cx('nv-input nv-otp', props.class as string)}
        inputmode="numeric"
        autocomplete="one-time-code"
        maxlength={len()}
        pattern="[0-9]*"
        required={props.required}
        aria-invalid={props.error != null ? 'true' : undefined}
        aria-describedby={f.describedBy()}
        style={withVars({ '--_len': len() }, props.style)}
        {...rest}
      />
    </FieldFrame>
  );
}

export type ComboboxProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value'> &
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
export function Combobox(props: ComboboxProps) {
  const t = useMessages();
  const rest = omit(props, ...OWN, 'options', 'value', 'onValueChange', 'listLabel');
  const f = useField(props);
  let el: HTMLDivElement | undefined;
  onSettled(() => {
    if (!el) return;
    const root = el;
    const off = bindCombobox(root);
    const onChange = (e: Event) => props.onValueChange?.((e as CustomEvent<{ value: string }>).detail.value);
    root.addEventListener('nv-change', onChange);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
    };
  });
  const listId = () => `${f.controlId()}-list`;
  return (
    <FieldFrame {...props} f={f}>
      <div ref={(d) => (el = d)} class="nv-combobox">
        <input
          id={f.controlId()}
          class={cx('nv-input', props.class as string)}
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls={listId()}
          autocomplete="off"
          required={props.required}
          aria-invalid={props.error != null ? 'true' : undefined}
          aria-describedby={f.describedBy()}
          value={props.options.find((o) => o.value === props.value)?.label}
          {...rest}
        />
        <div id={listId()} role="listbox" class="nv-combobox__list" aria-label={props.listLabel ?? t.suggestions} hidden>
          <For each={props.options}>
            {(o, i) => (
              <div
                id={`${f.controlId()}-opt-${i()}`}
                role="option"
                class="nv-combobox__option"
                data-value={o.value}
                aria-selected={o.value === props.value ? 'true' : 'false'}
                aria-disabled={o.disabled ? 'true' : undefined}
              >
                {o.label}
              </div>
            )}
          </For>
        </div>
      </div>
    </FieldFrame>
  );
}

export type TagInputProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'value' | 'name' | 'max'> &
  Omit<FieldOwn, 'label'> & {
    /** Label. Without it, pass aria-label or aria-labelledby */
    label?: JSX.Element;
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
export function TagInput(props: TagInputProps) {
  const t = useMessages();
  const rest = omit(
    props,
    ...OWN,
    'value',
    'onValueChange',
    'suggestions',
    'name',
    'suggestionsLabel',
    'removeLabel',
    'addLabel',
    'max',
    'normalize',
    'addOnBlur',
    'onPendingChange',
  );
  const f = useField(props);
  const labels = () => ({ remove: props.removeLabel ?? t.removeTag, add: props.addLabel ?? t.addTag });
  const suggestions = () => props.suggestions ?? [];
  // The first render draws the lists; later changes are synced by the effect so the input keeps focus
  const first = untrack(() => normalizeTags(props.value ?? []));
  const listHTML = untrack(() => tagListHTML(first, labels(), props.name));
  const sugHTML = untrack(() => tagSuggestionsHTML(first, suggestions(), labels(), props.max));
  let el: HTMLDivElement | undefined;
  createEffect(
    () => [props.value, joinTags(suggestions()), props.name, labels().remove, labels().add, props.max] as const,
    ([value]) => {
      if (el) setTagInputValue(el, value ?? splitTags(el.getAttribute('data-nv-value')));
    },
  );
  onSettled(() => {
    if (!el) return;
    const root = el;
    const off = bindTagInput(root);
    setTagNormalizer(root, (tags) => props.normalize?.(tags) ?? tags);
    const onChange = (e: Event) => props.onValueChange?.((e as CustomEvent<{ value: string[] }>).detail.value);
    const onPending = (e: Event) => props.onPendingChange?.((e as CustomEvent<{ value: string }>).detail.value);
    root.addEventListener('nv-change', onChange);
    root.addEventListener('nv-pending', onPending);
    return () => {
      off();
      root.removeEventListener('nv-change', onChange);
      root.removeEventListener('nv-pending', onPending);
    };
  });
  return (
    <FieldFrame {...props} required={props.required} f={f}>
      <div
        ref={(d) => (el = d)}
        class="nv-taginput"
        data-nv-value={joinTags(props.value ? normalizeTags(props.value) : first)}
        data-nv-suggestions={joinTags(suggestions())}
        data-nv-name={props.name}
        data-nv-remove={labels().remove}
        data-nv-add={labels().add}
        data-nv-max={props.max}
        data-nv-blur={props.addOnBlur ? '' : undefined}
      >
        <ul class="nv-taginput__list" innerHTML={listHTML} />
        <input
          id={f.controlId()}
          class={cx('nv-input', props.class as string)}
          autocomplete="off"
          aria-invalid={props.error != null ? 'true' : undefined}
          aria-describedby={f.describedBy()}
          {...rest}
        />
        <div class="nv-taginput__suggestions" role="group" aria-label={props.suggestionsLabel ?? t.suggestions} innerHTML={sugHTML} />
      </div>
    </FieldFrame>
  );
}
