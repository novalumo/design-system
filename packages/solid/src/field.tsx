import type { JSX } from '@solidjs/web';
import { createUniqueId, For, omit, onSettled } from 'solid-js';
import { bindCombobox, bindNumber, bindPassword, cx } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { withVars } from './util.ts';
import { useMessages } from './locale.tsx';

type FieldOwn = {
  /** ラベル。入力例（placeholder）をラベルの代わりにしない */
  label: JSX.Element;
  /** 補足 */
  hint?: JSX.Element;
  /** エラーの文言。渡すと aria-invalid になる */
  error?: JSX.Element;
  /** 「必須」の印の文言 */
  requiredLabel?: JSX.Element;
  /** 外側の .nv-field に付けるクラス */
  fieldClass?: string;
};

const OWN = ['label', 'hint', 'error', 'requiredLabel', 'fieldClass', 'id', 'class', 'required'] as const;

/** ラベル・補足・エラーと、入力欄をつなぐ id と aria 属性 */
function useField(props: FieldOwn & { id?: unknown }) {
  const auto = `nv${createUniqueId().replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const controlId = () => (typeof props.id === 'string' ? props.id : auto);
  const hintId = () => (props.hint != null ? `${controlId()}-hint` : undefined);
  const errorId = () => (props.error != null ? `${controlId()}-error` : undefined);
  const describedBy = () => [errorId(), hintId()].filter(Boolean).join(' ') || undefined;
  return { controlId, hintId, errorId, describedBy };
}

function FieldFrame(props: FieldOwn & { f: ReturnType<typeof useField>; required?: unknown; children: JSX.Element }) {
  const t = useMessages();
  return (
    <div class={cx('nv-field', props.fieldClass)}>
      <label class="nv-field__label" for={props.f.controlId()}>
        {props.label}
        {props.required && <span class="nv-field__required">{props.requiredLabel ?? t.required}</span>}
      </label>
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

/** 1 行の入力欄（ラベル付き） */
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

/** 複数行の入力欄（ラベル付き） */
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

/** 選択欄（ラベル付き）。options か <option> の子要素で選択肢を渡す */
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

/** チェックボックス */
export function Checkbox(props: CheckProps) {
  const rest = omit(props, 'label', 'class');
  return (
    <label class={cx('nv-check', props.class as string)}>
      <input type="checkbox" {...rest} />
      <span>{props.label}</span>
    </label>
  );
}

/** ラジオ。同じ name で束ね、まとまりは <fieldset> と <legend> で名前を付ける */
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
  /** 既定は radio */
  type?: 'radio' | 'checkbox';
};

/** 選択カード: 説明を添えて選ばせるラジオ（またはチェックボックス） */
export function Choice(props: ChoiceProps) {
  const rest = omit(props, 'title', 'description', 'type', 'class');
  return (
    <label class={cx('nv-choice', props.class as string)}>
      <input class="nv-visually-hidden" type={props.type ?? 'radio'} {...rest} />
      <strong>{props.title}</strong>
      {props.description != null && <span>{props.description}</span>}
    </label>
  );
}

export type PasswordInputProps = Omit<JSX.InputHTMLAttributes<HTMLInputElement>, 'type'> & FieldOwn & { showLabel?: string };

/** パスワードの入力欄。表示を切り替えるボタン付き（ボタンの名前は showLabel、状態は aria-pressed） */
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

/** 数値の入力欄。両端に増減ボタン（Tab では止まらない。キーボードでは上下キーで増減する） */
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

/** ワンタイムコードの入力欄。1 つの入力欄なので、貼り付けと SMS の自動入力がそのまま効く */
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
    /** 選んでいる候補の value。入力欄には候補の文字が入る */
    value?: string;
    /** 候補を選んだとき */
    onValueChange?: (value: string) => void;
    /** 候補の一覧の読み上げ名 */
    listLabel?: string;
  };

/** コンボボックス: 入力して候補から選ぶ。打った文字を含む候補だけが出て、上下キーと Enter で選べる */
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
