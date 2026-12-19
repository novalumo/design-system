import { Directive, booleanAttribute, input, model } from '@angular/core';

/**
 * スイッチ（押すとすぐ反映される設定）。`<button nvSwitch [(checked)]="on" aria-label="通知"></button>`。
 * 名前は aria-label か aria-labelledby で付ける
 */
@Directive({
  selector: 'button[nvSwitch]',
  host: {
    type: 'button',
    role: 'switch',
    class: 'nv-switch',
    '[attr.aria-checked]': 'checked() ? "true" : "false"',
    '(click)': 'toggle($event)',
  },
})
export class NvSwitch {
  readonly checked = model(false);
  readonly disabled = input(false, { transform: booleanAttribute });

  protected toggle(e: Event): void {
    if (this.disabled() || e.defaultPrevented) return;
    this.checked.set(!this.checked());
  }
}
