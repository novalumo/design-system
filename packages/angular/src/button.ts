import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  ViewEncapsulation,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { buttonClass, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
import { NvArrow } from './icon.ts';

/** Button. `<button nvButton>`, or `<a nvButton href>` for a link */
@Component({
  selector: 'button[nvButton], a[nvButton]',
  imports: [NvArrow, NgTemplateOutlet],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.type]': 'buttonType()' },
  template: `<ng-template #content><ng-content /></ng-template>@if (note() != null) {<span class="nv-button__text"><ng-container [ngTemplateOutlet]="content" /><small>{{ note() }}</small></span>} @else {<ng-container [ngTemplateOutlet]="content" />}@if (arrow()) {<span nvArrow></span>}`,
})
export class NvButton {
  readonly variant = input<ButtonVariant>();
  readonly size = input<ControlSize>();
  readonly block = input(false, { transform: booleanAttribute });
  /** Adds a trailing round arrow (only for “go forward” actions such as next screen or submit) */
  readonly arrow = input(false, { transform: booleanAttribute });
  /** Round icon-only button. Always give it an aria-label */
  readonly iconOnly = input(false, { transform: booleanAttribute });
  /** A short second line under the text */
  readonly note = input<string>();
  /** type of the <button>. Defaults to button (so it doesn't submit a form by itself) */
  readonly type = input<'button' | 'submit' | 'reset'>();
  private readonly isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'button';
  protected readonly cls = computed(() =>
    buttonClass({ variant: this.variant(), size: this.size(), block: this.block(), iconOnly: this.iconOnly() }),
  );
  protected readonly buttonType = computed(() => (this.isButton ? (this.type() ?? 'button') : null));
}
