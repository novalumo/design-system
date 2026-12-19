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
import { buttonClass, type ButtonVariant, type ControlSize } from '@novalumo/ui-core';
import { NvArrow } from './icon.ts';

/** ボタン。`<button nvButton>`、リンクなら `<a nvButton href>` */
@Component({
  selector: 'button[nvButton], a[nvButton]',
  imports: [NvArrow],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.type]': 'buttonType()' },
  template: `<ng-content />@if (arrow()) {<span nvArrow></span>}`,
})
export class NvButton {
  readonly variant = input<ButtonVariant>();
  readonly size = input<ControlSize>();
  readonly block = input(false, { transform: booleanAttribute });
  /** 末尾に丸い矢印を付ける（次の画面へ・送信へなど「進む」操作だけ） */
  readonly arrow = input(false, { transform: booleanAttribute });
  /** アイコンだけの丸いボタン。aria-label を必ず付ける */
  readonly iconOnly = input(false, { transform: booleanAttribute });
  /** <button> の type。既定は button（フォームの中で勝手に送信しない） */
  readonly type = input<'button' | 'submit' | 'reset'>();
  private readonly isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'button';
  protected readonly cls = computed(() =>
    buttonClass({ variant: this.variant(), size: this.size(), block: this.block(), iconOnly: this.iconOnly() }),
  );
  protected readonly buttonType = computed(() => (this.isButton ? (this.type() ?? 'button') : null));
}
