import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import {
  avatarClass,
  clampPercent,
  countClass,
  dotClass,
  nameInitial,
  statClass,
  tagIconClass,
  type AvatarTone,
  type DotTone,
  type IconName,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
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

/** Tag: a dot or an icon plus words. `<span nvTag tone="mint" icon="check">`, or `<a nvTag href>` for a link. `<span nvTagIcon>` inside replaces the icon */
@Component({
  selector: 'span[nvTag], a[nvTag]',
  imports: [NvDot, NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-tag' },
  template: `<ng-content select="[nvTagIcon]">@if (icon(); as name) {<span [class]="iconCls()" aria-hidden="true"><svg [nvIcon]="name"></svg></span>} @else {<span [nvDot]="tone()"></span>}</ng-content><ng-content />`,
})
export class NvTag {
  readonly tone = input<DotTone>('');
  /** Shown in a circle of the tone's colour, in place of the dot */
  readonly icon = input<IconName>();
  readonly iconCls = computed(() => tagIconClass(this.tone()));
}

/** In place of an NvTag's icon (an emoji and so on) */
@Directive({ selector: 'span[nvTagIcon]', host: { '[class]': 'tag.iconCls()', 'aria-hidden': 'true' } })
export class NvTagIcon {
  protected readonly tag = inject(NvTag);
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

/** Round avatar. Without an image (src), or when it can't be read, it shows the content or the first letter of avatarName, and announces avatarName */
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
  template: `@if (shown()) {<img [src]="shown()" [alt]="avatarName() ?? ''" [attr.referrerpolicy]="referrerPolicy() ?? null" (error)="failed.set(src())" />} @else {<ng-content>{{ initial() }}</ng-content>}`,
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
  /** Passed to the image. Google's pictures need no-referrer */
  readonly referrerPolicy = input<ReferrerPolicy>();
  protected readonly failed = signal<string | undefined>(undefined);
  protected readonly shown = computed(() => (this.src() && this.failed() !== this.src() ? this.src() : undefined));
  protected readonly initial = computed(() => nameInitial(this.avatarName()));
  protected readonly cls = computed(() => avatarClass(this.tone()));
  protected readonly sizePx = computed(() => (this.size() ? `${this.size()}px` : null));
  protected readonly labelled = computed(() => !this.shown() && !!this.avatarName());

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    // The image may have failed before hydration, when nobody was listening
    afterNextRender(() => {
      const img = el.querySelector('img');
      if (img?.complete && img.naturalWidth === 0) this.failed.set(this.src());
    });
  }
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

/** A large number and unit, with a label below. `<span nvStatIcon>` inside replaces the icon, and `<span nvStatNote>` is a note under the label (a comparison and so on) */
@Component({
  selector: 'div[nvStat]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()' },
  template: `<ng-content select="[nvStatIcon]">@if (icon(); as name) {<span class="nv-stat__icon" aria-hidden="true"><svg [nvIcon]="name"></svg></span>}</ng-content><span class="nv-stat__value" >{{ value() }}@if (unit() != null) {<small>{{ unit() }}</small>}</span ><span [class]="labelClass()">{{ label() }}</span><ng-content select="[nvStatNote]" />`,
})
export class NvStat {
  readonly value = input.required<string | number>();
  readonly unit = input<string>();
  readonly label = input.required<string>();
  readonly icon = input<IconName>();
  /** A pill with the icon and the number. The label is only for screen readers */
  readonly inline = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => statClass(this.inline()));
  protected readonly labelClass = computed(() => (this.inline() ? 'nv-visually-hidden' : 'nv-stat__label'));
}

/** In place of an NvStat's icon (an emoji and so on) */
@Directive({ selector: 'span[nvStatIcon]', host: { class: 'nv-stat__icon', 'aria-hidden': 'true' } })
export class NvStatIcon {}

/** A note under an NvStat's label (a comparison and so on) */
@Directive({ selector: 'span[nvStatNote]', host: { class: 'nv-stat__note' } })
export class NvStatNote {}
