import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  input,
  numberAttribute,
} from '@angular/core';
import { bindCarousel, type IconName, type IconNavVariant } from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

/** Icon navigation. `<nav nvIconNav variant="bottom">` with 3–5 `<li><a nvIconNavLink></a></li>`. Content above the rail (a FAB and so on) gets nvIconNavLead */
@Component({
  selector: 'nav[nvIconNav]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.aria-label]': 'label()', '[class]': 'cls()' },
  template: `<ng-content select="[nvIconNavLead]" /><ul><ng-content /></ul>`,
})
export class NvIconNav {
  readonly label = input(injectMessages().main);
  readonly variant = input<IconNavVariant>('bottom');
  readonly glass = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
  protected readonly cls = computed(() =>
    ['nv-iconnav', `nv-iconnav--${this.variant()}`, (this.glass() ?? this.variant() === 'bottom') && 'nv-glass'].filter(Boolean).join(' '),
  );
}

/** One NvIconNav item. Keep the words short. Put an <svg> inside to replace the icon */
@Component({
  selector: 'a[nvIconNavLink]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-iconnav__link', '[attr.aria-current]': 'current() ? "page" : null' },
  template: `<ng-content select="svg"><svg [nvIcon]="icon()"></svg></ng-content><span><ng-content /></span>`,
})
export class NvIconNavLink {
  readonly icon = input<IconName>('home');
  readonly current = input(false, { transform: booleanAttribute });
}

/** Carousel. `<div nvCarouselItem>` elements inside `<section nvCarousel label="Featured" [per]="2">`. Never advances on its own */
@Component({
  selector: 'section[nvCarousel]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'nv-carousel',
    '[attr.aria-roledescription]': 'roledescription',
    '[attr.aria-label]': 'label()',
    '[style.--_per]': 'per()',
  },
  // Give the horizontally scrolling strip tabindex="0" so the keyboard can move it (WCAG 2.1.1)
  template: `<div class="nv-carousel__controls"><button type="button" class="nv-carousel__prev" [attr.aria-label]="prevLabel()"><svg nvIcon="arrow"></svg></button ><button type="button" class="nv-carousel__next" [attr.aria-label]="nextLabel()"><svg nvIcon="arrow"></svg></button></div><div class="nv-carousel__track" tabindex="0"><ng-content /></div>`,
})
export class NvCarousel {
  readonly label = input.required<string>();
  readonly per = input(3, { transform: numberAttribute });
  protected readonly roledescription = injectMessages().carousel;
  readonly prevLabel = input(injectMessages().prev);
  readonly nextLabel = input(injectMessages().next);

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindCarousel(el)));
  }
}

/** One carousel item */
@Directive({ selector: 'div[nvCarouselItem]', host: { class: 'nv-carousel__item' } })
export class NvCarouselItem {}
