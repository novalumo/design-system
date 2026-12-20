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
  effect,
  viewChild,
  inject,
  input,
  model,
  signal,
  type AfterViewInit,
} from '@angular/core';
import {
  bindCombobox,
  bindNumber,
  bindPassword,
  bindTagInput,
  joinTags,
  normalizeTags,
  tagListHTML,
  tagSuggestionsHTML,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

let nextId = 0;

/**
 * Frame for a label, hint and error. Holds one `<input nvInput>` (or textarea or select).
 * Reads the input's id and required and wires up the label's for, the “required” mark, aria-describedby and aria-invalid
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
  /** Label. Never use a placeholder in place of a label */
  readonly label = input.required<string>();
  /** Hint */
  readonly hint = input<string>();
  /** Error text. Passing it sets aria-invalid on the input */
  readonly error = input<string>();
  /** Text of the “required” mark */
  readonly requiredLabel = input(injectMessages().required);

  readonly control = signal<NvInput | null>(null);
  private readonly autoId = `nv-field-${++nextId}`;
  readonly controlId = computed(() => this.control()?.id() || this.autoId);
  readonly hintId = computed(() => (this.hint() != null ? `${this.controlId()}-hint` : null));
  readonly errorId = computed(() => (this.error() != null ? `${this.controlId()}-error` : null));
  readonly describedBy = computed(() => [this.errorId(), this.hintId()].filter(Boolean).join(' ') || null);
}

/** Input. `<input nvInput>`, `<textarea nvInput>`, `<select nvInput>`. Inside NvField it is linked to the label */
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

/** Checkbox or radio. `<label nvCheck><input type="checkbox">words</label>` */
@Component({
  selector: 'label[nvCheck]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-check' },
  template: `<ng-content select="input" /><span><ng-content /></span>`,
})
export class NvCheck {}

/** Choice card: a radio (or checkbox) with a description. `<label nvChoice heading="Monthly"><input type="radio"></label>` */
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

  // Hide the radio dot and show selection with the card's border. Added right after render so it is there in server rendering too
  ngAfterViewInit(): void {
    const control = this.host.nativeElement.querySelector('input');
    if (control) this.renderer.addClass(control, 'nv-visually-hidden');
  }
}

/** Segmented: a row of short single-choice options. `<div nvSegmented label="View"><label nvSegment><input type="radio" name="view" value="list">List</label></div>` */
@Directive({
  selector: 'div[nvSegmented]',
  host: { role: 'radiogroup', class: 'nv-segmented', '[attr.aria-label]': 'label()' },
})
export class NvSegmented {
  readonly label = input.required<string>();
}

/** One segment. Hides the native radio inside and shows the selection with a surface */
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

/** Binds behaviour to the element and unbinds it when the component goes away (in the browser only) */
const bindOnRender = (bind: (el: HTMLElement) => () => void) => {
  const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const destroyRef = inject(DestroyRef);
  afterNextRender(() => destroyRef.onDestroy(bind(el)));
};

/** Frame for a password input. `<div nvField label="Password"><div nvPassword><input nvInput type="password"></div></div>`. Adds a visibility toggle */
@Component({
  selector: 'div[nvPassword]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-password' },
  template: `<ng-content /><button type="button" class="nv-password__toggle" [attr.aria-label]="showLabel()" aria-pressed="false" [attr.aria-controls]="field?.controlId() ?? null"><svg nvIcon="eye"></svg><svg nvIcon="eye-off"></svg></button>`,
})
export class NvPassword {
  /** Name of the toggle. The state is conveyed by aria-pressed, so the name stays the same */
  readonly showLabel = input(injectMessages().showPassword);
  protected readonly field = inject(NvField, { optional: true });

  constructor() {
    bindOnRender(bindPassword);
  }
}

/** Frame for a number input. `<div nvField label="Quantity"><div nvNumber><input nvInput type="number"></div></div>`. Step buttons at both ends (skipped by Tab) */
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

/** One-time code input. `<input nvInput nvOtp="6">` (the value is the digit count, 6 by default). It is a single input, so pasting and SMS autofill just work */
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
 * Combobox: type and pick a suggestion. `<div nvField label="City"><div nvCombobox [options]="cities" [(value)]="city"><input nvInput></div></div>`.
 * Only suggestions containing the typed text show; Up, Down and Enter choose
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
  /** value of the chosen suggestion. The input shows the suggestion's text */
  readonly value = model<string>();
  /** Accessible name of the suggestion list */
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

  // The input is written by the user, so the linking attributes are added right after render (also in server rendering)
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

/**
 * Tag input: Enter or a comma adds what was typed, Backspace in an empty input removes the last tag, × removes and suggestions add.
 * `<div nvField label="Tags"><div nvTagInput [(value)]="tags" [suggestions]="['design']" inputName="tags"><input nvInput></div></div>`.
 * core draws the tags and suggestions; inputName sends one form value per tag
 */
@Component({
  selector: 'div[nvTagInput]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'nv-taginput',
    '[attr.data-nv-value]': 'joined()',
    '[attr.data-nv-suggestions]': 'suggestionsJoined()',
    '[attr.data-nv-name]': 'inputName() ?? null',
    '[attr.data-nv-remove]': 'removeLabel()',
    '[attr.data-nv-add]': 'addLabel()',
    '(nv-change)': 'value.set($any($event).detail.value)',
  },
  template: `<ul class="nv-taginput__list" #list></ul><ng-content /><div class="nv-taginput__suggestions" role="group" [attr.aria-label]="suggestionsLabel()" #sug></div>`,
})
export class NvTagInput implements AfterViewInit {
  /** The chosen tags */
  readonly value = model<string[]>([]);
  /** Tags offered as one-press buttons under the input */
  readonly suggestions = input<string[]>([]);
  /** Sends one form value per tag under this name */
  readonly inputName = input<string>();
  readonly suggestionsLabel = input(injectMessages().suggestions);
  /** Name of a tag's remove button. {tag} is replaced with the tag */
  readonly removeLabel = input(injectMessages().removeTag);
  /** Name of a suggestion's add button. {tag} is replaced with the tag */
  readonly addLabel = input(injectMessages().addTag);
  private readonly tags = computed(() => normalizeTags(this.value() ?? []));
  protected readonly joined = computed(() => joinTags(this.tags()));
  protected readonly suggestionsJoined = computed(() => joinTags(this.suggestions()));
  private readonly list = viewChild.required<ElementRef<HTMLElement>>('list');
  private readonly sug = viewChild.required<ElementRef<HTMLElement>>('sug');
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly renderer = inject(Renderer2);

  constructor() {
    // The template's [innerHTML] sanitizer drops attributes, so Renderer sets it. Redrawing the lists leaves the input (and its focus) alone
    effect(() => {
      const labels = { remove: this.removeLabel(), add: this.addLabel() };
      this.renderer.setProperty(this.list().nativeElement, 'innerHTML', tagListHTML(this.tags(), labels, this.inputName()));
      this.renderer.setProperty(this.sug().nativeElement, 'innerHTML', tagSuggestionsHTML(this.tags(), this.suggestions(), labels));
    });
    bindOnRender(bindTagInput);
  }

  ngAfterViewInit(): void {
    const control = this.host.nativeElement.querySelector('input:not([type="hidden"])');
    if (control) this.renderer.setAttribute(control, 'autocomplete', 'off');
  }
}
