import { Directive, booleanAttribute, input, model } from '@angular/core';

/**
 * Switch (a setting that applies immediately). `<button nvSwitch [(checked)]="on" aria-label="Notifications"></button>`.
 * Name it with aria-label or aria-labelledby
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
