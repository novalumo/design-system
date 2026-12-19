import type { JSX } from '@solidjs/web';
import { omit, onSettled } from 'solid-js';
import { bindCarousel, cx, type IconName, type IconNavVariant } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { withVars } from './util.ts';
import { useMessages } from './locale.tsx';

export type IconNavProps = JSX.HTMLAttributes<HTMLElement> & {
  label?: string;
  variant?: IconNavVariant;
  glass?: boolean;
  /** Content above the rail (a FAB and so on) */
  lead?: JSX.Element;
};

/** Icon navigation. variant: bottom (a bar floating at the bottom) or rail (a vertical column on the left). Holds 3–5 IconNavLinks */
export function IconNav(props: IconNavProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'variant', 'glass', 'lead', 'class', 'children');
  const variant = () => props.variant ?? 'bottom';
  return (
    <nav
      aria-label={props.label ?? t.main}
      class={cx('nv-iconnav', `nv-iconnav--${variant()}`, (props.glass ?? variant() === 'bottom') && 'nv-glass', props.class as string)}
      {...rest}
    >
      {props.lead}
      <ul>{props.children}</ul>
    </nav>
  );
}

export type IconNavLinkProps = JSX.AnchorHTMLAttributes<HTMLAnchorElement> & {
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: JSX.Element;
  current?: boolean;
};

/** One IconNav item. Keep the words short */
export function IconNavLink(props: IconNavLinkProps) {
  const rest = omit(props, 'icon', 'iconNode', 'current', 'class', 'children');
  return (
    <li>
      <a class={cx('nv-iconnav__link', props.class as string)} aria-current={props.current ? 'page' : undefined} {...rest}>
        {props.iconNode ?? <Icon name={props.icon ?? 'home'} />}
        <span>{props.children}</span>
      </a>
    </li>
  );
}

export type CarouselProps = JSX.HTMLAttributes<HTMLElement> & { label: string; per?: number; prevLabel?: string; nextLabel?: string };

/** Carousel. Holds CarouselItems. Never advances on its own (buttons, horizontal scrolling, left/right keys) */
export function Carousel(props: CarouselProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'per', 'prevLabel', 'nextLabel', 'class', 'style', 'children');
  let el: HTMLElement | undefined;
  onSettled(() => (el ? bindCarousel(el) : undefined));
  return (
    <section
      ref={(s) => (el = s)}
      class={cx('nv-carousel', props.class as string)}
      aria-roledescription={t.carousel}
      aria-label={props.label}
      style={withVars({ '--_per': props.per ?? 3 }, props.style)}
      {...rest}
    >
      <div class="nv-carousel__controls">
        <button type="button" class="nv-carousel__prev" aria-label={props.prevLabel ?? t.prev}>
          <Icon name="arrow" />
        </button>
        <button type="button" class="nv-carousel__next" aria-label={props.nextLabel ?? t.next}>
          <Icon name="arrow" />
        </button>
      </div>
      {/* Makes the horizontally scrolling strip operable from the keyboard (WCAG 2.1.1) */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div class="nv-carousel__track" tabindex={0}>
        {props.children}
      </div>
    </section>
  );
}

export type CarouselItemProps = JSX.HTMLAttributes<HTMLDivElement>;

/** One carousel item */
export function CarouselItem(props: CarouselItemProps) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-carousel__item', props.class as string)} {...rest} />;
}
