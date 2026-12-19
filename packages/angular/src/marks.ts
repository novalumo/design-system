import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute } from '@angular/core';
import { avatarClass, clampPercent, countClass, dotClass, type AvatarTone, type DotTone } from '@novalumo/ui-core';
import { injectMessages } from './locale.ts';

/** Dot. Colour always goes with adjacent text. `<span nvDot="mint"></span>` */
@Component({
  selector: 'span[nvDot]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', 'aria-hidden': 'true' },
  template: '',
})
export class NvDot {
  readonly nvDot = input<DotTone | ''>('');
  protected readonly cls = computed(() => dotClass(this.nvDot() || ''));
}

/** Tag: a dot plus words. `<span nvTag tone="mint">`, or `<a nvTag href>` for a link */
@Component({
  selector: 'span[nvTag], a[nvTag]',
  imports: [NvDot],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-tag' },
  template: `<span [nvDot]="tone()"></span><ng-content />`,
})
export class NvTag {
  readonly tone = input<DotTone>('');
}

/** A small fill for a count or NEW. Not for categories */
@Component({
  selector: 'span[nvCount]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: '<ng-content />',
})
export class NvCount {
  readonly brand = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => countClass(this.brand()));
}

/** Round avatar. Without an image (src) it shows the initials inside and announces avatarName */
@Component({
  selector: 'span[nvAvatar]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class]': 'cls()',
    '[style.--_size]': 'sizePx()',
    '[attr.role]': 'labelled() ? "img" : null',
    '[attr.aria-label]': 'labelled() ? avatarName() : null',
  },
  template: `@if (src()) {<img [src]="src()" [alt]="avatarName() ?? ''" />} @else {<ng-content />}`,
})
export class NvAvatar {
  readonly tone = input<AvatarTone>('');
  /** Diameter (px) */
  readonly size = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)),
  });
  readonly src = input<string>();
  /** Alt text for the image, or the name when only initials are shown */
  readonly avatarName = input<string>();
  protected readonly cls = computed(() => avatarClass(this.tone()));
  protected readonly sizePx = computed(() => (this.size() ? `${this.size()}px` : null));
  protected readonly labelled = computed(() => !this.src() && !!this.avatarName());
}

/** Overlapping stack of avatars */
@Component({
  selector: 'span[nvAvatarGroup]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-avatars' },
  template: '<ng-content />',
})
export class NvAvatarGroup {}

/** Progress ring. Without inner text, shows “72%” */
@Component({
  selector: 'span[nvRing]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-ring', role: 'img', '[style.--value]': 'v()', '[attr.aria-label]': 'ariaLabel()' },
  template: `<ng-content>{{ v() }}%</ng-content>`,
})
export class NvRing {
  /** 0〜100 */
  readonly value = input.required({ transform: numberAttribute });
  /** Accessible description. Defaults to “72 percent” */
  readonly label = input<string>();
  protected readonly v = computed(() => clampPercent(this.value()));
  private readonly t = injectMessages();
  protected readonly ariaLabel = computed(() => this.label() ?? this.t.percent(this.v()));
}

/** A large number and unit, with a label below */
@Component({
  selector: 'div[nvStat]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-stat' },
  template: `<span class="nv-stat__value" >{{ value() }}@if (unit() != null) {<small>{{ unit() }}</small>}</span ><span class="nv-stat__label">{{ label() }}</span>`,
})
export class NvStat {
  readonly value = input.required<string | number>();
  readonly unit = input<string>();
  readonly label = input.required<string>();
}
