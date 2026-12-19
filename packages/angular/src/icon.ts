import { ChangeDetectionStrategy, Component, ViewEncapsulation, computed, input } from '@angular/core';
import { arrowClass, iconPaths, type ArrowVariant, type IconName } from '@novalumo/ui-core';

/** Line icon (decorative; meaning comes from adjacent text or aria-label). `<svg nvIcon="check"></svg>` */
@Component({
  selector: 'svg[nvIcon]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { viewBox: '0 0 24 24', 'aria-hidden': 'true', focusable: 'false' },
  template: `<svg:path [attr.d]="d()" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" />`,
})
export class NvIcon {
  readonly nvIcon = input.required<IconName>();
  protected readonly d = computed(() => iconPaths[this.nvIcon()]);
}

/** Round arrow, only for “go forward” actions. `<span nvArrow></span>`, `<span nvArrow="ink"></span>` */
@Component({
  selector: 'span[nvArrow]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<svg nvIcon="arrow"></svg>`,
})
export class NvArrow {
  readonly nvArrow = input<ArrowVariant | ''>('');
  protected readonly cls = computed(() => arrowClass(this.nvArrow() || ''));
}
