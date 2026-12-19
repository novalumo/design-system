import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  Renderer2,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  DestroyRef,
  numberAttribute,
  computed,
  inject,
  input,
  model,
  signal,
  type AfterViewInit,
} from '@angular/core';
import { bindCombobox, bindNumber, bindPassword } from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

let nextId = 0;

/**
 * ラベル・補足・エラーの枠。中に `<input nvInput>`（textarea・select も）を 1 つ置く。
 * 入力欄の id と required を読み、ラベルの for と「必須」の印、aria-describedby と aria-invalid をつなぐ
 */
@Component({
  selector: 'div[nvField]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-field' },
  template: `<label class="nv-field__label" [attr.for]="controlId()" >{{ label() }}@if (control()?.required()) {<span class="nv-field__required">{{ requiredLabel() }}</span>}</label ><ng-content />@if (error() != null) {<span class="nv-field__error" [id]="errorId()"><svg nvIcon="bang"></svg>{{ error() }}</span>}@if ( hint() != null ) {<span class="nv-field__hint" [id]="hintId()">{{ hint() }}</span>}`,
})
export class NvField {
  /** ラベル。入力例（placeholder）をラベルの代わりにしない */
  readonly label = input.required<string>();
  /** 補足 */
  readonly hint = input<string>();
  /** エラーの文言。渡すと入力欄が aria-invalid になる */
  readonly error = input<string>();
  /** 「必須」の印の文言 */
  readonly requiredLabel = input(injectMessages().required);

  readonly control = signal<NvInput | null>(null);
  private readonly autoId = `nv-field-${++nextId}`;
  readonly controlId = computed(() => this.control()?.id() || this.autoId);
  readonly hintId = computed(() => (this.hint() != null ? `${this.controlId()}-hint` : null));
  readonly errorId = computed(() => (this.error() != null ? `${this.controlId()}-error` : null));
  readonly describedBy = computed(() => [this.errorId(), this.hintId()].filter(Boolean).join(' ') || null);
}

/** 入力欄。`<input nvInput>`・`<textarea nvInput>`・`<select nvInput>`。NvField の中ならラベルとつながる */
@Directive({
  selector: 'input[nvInput], textarea[nvInput], select[nvInput]',
  host: {
    class: 'nv-input',
    '[attr.id]': 'field ? field.controlId() : (id() ?? null)',
    '[attr.aria-invalid]': 'field?.error() != null ? "true" : null',
    '[attr.aria-describedby]': 'field?.describedBy() ?? null',
  },
})
export class NvInput {
  readonly id = input<string>();
  readonly required = input(false, { transform: booleanAttribute });
  protected readonly field = inject(NvField, { optional: true });

  constructor() {
    this.field?.control.set(this);
  }
}

/** チェックボックス・ラジオ。`<label nvCheck><input type="checkbox">ことば</label>` */
@Component({
  selector: 'label[nvCheck]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-check' },
  template: `<ng-content select="input" /><span><ng-content /></span>`,
})
export class NvCheck {}

/** 選択カード: 説明を添えて選ばせるラジオ（またはチェックボックス）。`<label nvChoice heading="月額"><input type="radio"></label>` */
@Component({
  selector: 'label[nvChoice]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-choice' },
  template: `<ng-content select="input" /><strong>{{ heading() }}</strong>@if (description() != null) {<span>{{ description() }}</span>}`,
})
export class NvChoice implements AfterViewInit {
  readonly heading = input.required<string>();
  readonly description = input<string>();
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);

  // 選択肢の丸は隠し、カード全体の枠で選んだことを示す。サーバーで描くときも付くよう、描いた直後に付ける
  ngAfterViewInit(): void {
    const control = this.host.nativeElement.querySelector('input');
    if (control) this.renderer.addClass(control, 'nv-visually-hidden');
  }
}

/** セグメント: 1 つだけ選ぶ短い選択肢の並び。`<div nvSegmented label="表示"><label nvSegment><input type="radio" name="view" value="list">一覧</label></div>` */
@Directive({
  selector: 'div[nvSegmented]',
  host: { role: 'radiogroup', class: 'nv-segmented', '[attr.aria-label]': 'label()' },
})
export class NvSegmented {
  readonly label = input.required<string>();
}

/** セグメントの 1 つ。中のネイティブのラジオを隠し、選んだものを面で示す */
@Component({
  selector: 'label[nvSegment]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-segmented__item' },
  template: `<ng-content select="input" /><span><ng-content /></span>`,
})
export class NvSegment implements AfterViewInit {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);

  ngAfterViewInit(): void {
    const control = this.host.nativeElement.querySelector('input');
    if (control) this.renderer.addClass(control, 'nv-visually-hidden');
  }
}

/** 要素に動きを付け、部品がなくなったら外す（ブラウザーでだけ） */
const bindOnRender = (bind: (el: HTMLElement) => () => void) => {
  const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => destroyRef.onDestroy(bind(el)));
};

/** パスワードの入力欄の枠。`<div nvField label="パスワード"><div nvPassword><input nvInput type="password"></div></div>`。表示を切り替えるボタンを足す */
@Component({
  selector: 'div[nvPassword]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-password' },
  template: `<ng-content /><button type="button" class="nv-password__toggle" [attr.aria-label]="showLabel()" aria-pressed="false" [attr.aria-controls]="field?.controlId() ?? null"><svg nvIcon="eye"></svg><svg nvIcon="eye-off"></svg></button>`,
})
export class NvPassword {
  /** 切り替えボタンの名前。状態は aria-pressed で伝えるので、名前は変えない */
  readonly showLabel = input(injectMessages().showPassword);
  protected readonly field = inject(NvField, { optional: true });

  constructor() {
    bindOnRender(bindPassword);
  }
}

/** 数値の入力欄の枠。`<div nvField label="数量"><div nvNumber><input nvInput type="number"></div></div>`。両端に増減ボタン（Tab では止まらない） */
@Component({
  selector: 'div[nvNumber]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-number' },
  template: `<button type="button" class="nv-number__dec" tabindex="-1" [attr.aria-label]="decrementLabel()" [attr.aria-controls]="field?.controlId() ?? null"><svg nvIcon="minus"></svg></button><ng-content /><button type="button" class="nv-number__inc" tabindex="-1" [attr.aria-label]="incrementLabel()" [attr.aria-controls]="field?.controlId() ?? null"><svg nvIcon="plus"></svg></button>`,
})
export class NvNumber {
  readonly decrementLabel = input(injectMessages().decrement);
  readonly incrementLabel = input(injectMessages().increment);
  protected readonly field = inject(NvField, { optional: true });

  constructor() {
    bindOnRender(bindNumber);
  }
}

/** ワンタイムコードの入力欄。`<input nvInput nvOtp="6">`（値は桁数、既定 6）。1 つの入力欄なので貼り付けと SMS の自動入力がそのまま効く */
@Directive({
  selector: 'input[nvOtp]',
  host: {
    class: 'nv-otp',
    inputmode: 'numeric',
    autocomplete: 'one-time-code',
    pattern: '[0-9]*',
    '[attr.maxlength]': 'nvOtp()',
    '[style.--_len]': 'nvOtp()',
  },
})
export class NvOtp {
  readonly nvOtp = input(6, { transform: (v: unknown) => numberAttribute(v, 6) });
}

export type NvComboboxOption = { value: string; label: string; disabled?: boolean };

/**
 * コンボボックス: 入力して候補から選ぶ。`<div nvField label="都市"><div nvCombobox [options]="cities" [(value)]="city"><input nvInput></div></div>`。
 * 打った文字を含む候補だけが出て、上下キーと Enter で選べる
 */
@Component({
  selector: 'div[nvCombobox]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-combobox', '(nv-change)': 'value.set($any($event).detail.value)' },
  template: `<ng-content /><div [id]="listId()" role="listbox" class="nv-combobox__list" [attr.aria-label]="listLabel()" hidden>@for (o of options(); track o.value; let i = $index) {<div [id]="baseId() + '-opt-' + i" role="option" class="nv-combobox__option" [attr.data-value]="o.value" [attr.aria-selected]="o.value === value() ? 'true' : 'false'" [attr.aria-disabled]="o.disabled ? 'true' : null">{{ o.label }}</div>}</div>`,
})
export class NvCombobox implements AfterViewInit {
  readonly options = input.required<NvComboboxOption[]>();
  /** 選んでいる候補の value。入力欄には候補の文字が入る */
  readonly value = model<string>();
  /** 候補の一覧の読み上げ名 */
  readonly listLabel = input(injectMessages().suggestions);
  private readonly field = inject(NvField, { optional: true });
  private readonly autoId = `nv-combobox-${++nextId}`;
  protected readonly baseId = computed(() => this.field?.controlId() ?? this.autoId);
  protected readonly listId = computed(() => `${this.baseId()}-list`);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);

  constructor() {
    bindOnRender(bindCombobox);
  }

  // 入力欄は利用側が書くので、つなぐ属性を描いた直後に付ける（サーバーで描くときも付く）
  ngAfterViewInit(): void {
    const control = this.host.nativeElement.querySelector('input');
    if (!control) return;
    const attrs: Record<string, string> = {
      role: 'combobox',
      'aria-autocomplete': 'list',
      'aria-expanded': 'false',
      'aria-controls': this.listId(),
      autocomplete: 'off',
    };
    for (const [k, v] of Object.entries(attrs)) this.renderer.setAttribute(control, k, v);
    const selected = this.options().find((o) => o.value === this.value());
    if (selected) this.renderer.setProperty(control, 'value', selected.label);
  }
}
