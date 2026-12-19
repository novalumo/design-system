import { ChangeDetectionStrategy, Component, ViewEncapsulation, booleanAttribute, computed, input, numberAttribute } from '@angular/core';
import { avatarClass, clampPercent, countClass, dotClass, type AvatarTone, type DotTone } from '@novalumo/ui-core';
import { injectMessages } from './locale.ts';

/** 点。色は必ず隣の文字と一緒に使う。`<span nvDot="mint"></span>` */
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

/** タグ: 点 + ことば。`<span nvTag tone="mint">`、リンクなら `<a nvTag href>` */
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

/** 件数や NEW の小さな塗り。分類には使わない */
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

/** 丸いアバター。画像（src）がなければ中の頭文字を出し、avatarName を読み上げる */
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
  /** 直径（px） */
  readonly size = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)),
  });
  readonly src = input<string>();
  /** 画像の代替テキスト、または頭文字だけのときの名前 */
  readonly avatarName = input<string>();
  protected readonly cls = computed(() => avatarClass(this.tone()));
  protected readonly sizePx = computed(() => (this.size() ? `${this.size()}px` : null));
  protected readonly labelled = computed(() => !this.src() && !!this.avatarName());
}

/** アバターを重ねて並べる */
@Component({
  selector: 'span[nvAvatarGroup]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-avatars' },
  template: '<ng-content />',
})
export class NvAvatarGroup {}

/** 進み具合の輪。中の文字を省くと「72%」 */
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
  /** 読み上げ用の説明。省略すると「72 パーセント」 */
  readonly label = input<string>();
  protected readonly v = computed(() => clampPercent(this.value()));
  private readonly t = injectMessages();
  protected readonly ariaLabel = computed(() => this.label() ?? this.t.percent(this.v()));
}

/** 大きな数字と単位、下にラベル */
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
