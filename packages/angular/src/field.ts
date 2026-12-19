import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  Renderer2,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  inject,
  input,
  signal,
  type AfterViewInit,
} from '@angular/core';
import { NvIcon } from './icon.ts';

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
  readonly requiredLabel = input('必須');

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
