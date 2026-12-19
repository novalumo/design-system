import { useEffect, useRef, type AnchorHTMLAttributes, type CSSProperties, type HTMLAttributes, type ReactNode } from 'react';
import { bindCarousel, cx, type IconName, type IconNavVariant } from '@novalumo/ui-core';
import { Icon } from './icon.tsx';
import { useMessages } from './locale.tsx';

export type IconNavProps = HTMLAttributes<HTMLElement> & {
  label?: string;
  variant?: IconNavVariant;
  glass?: boolean;
  /** rail の上に置くもの（FAB など） */
  lead?: ReactNode;
};

/** アイコン付きのナビ。variant: bottom（画面下に浮くバー）・rail（画面左の縦の列）。中に IconNavLink を 3〜5 個 */
export function IconNav({ label, variant = 'bottom', glass, lead, className, children, ...rest }: IconNavProps) {
  const t = useMessages();
  label ??= t.main;
  const isGlass = glass ?? variant === 'bottom';
  return (
    <nav aria-label={label} className={cx('nv-iconnav', `nv-iconnav--${variant}`, isGlass && 'nv-glass', className)} {...rest}>
      {lead}
      <ul>{children}</ul>
    </nav>
  );
}

export type IconNavLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  icon?: IconName;
  /** アイコンの代わりに置く要素 */
  iconNode?: ReactNode;
  current?: boolean;
};

/** IconNav の 1 項目。ことばは短く */
export function IconNavLink({ icon = 'home', iconNode, current = false, className, children, ...rest }: IconNavLinkProps) {
  return (
    <li>
      <a className={cx('nv-iconnav__link', className)} aria-current={current ? 'page' : undefined} {...rest}>
        {iconNode ?? <Icon name={icon} />}
        <span>{children}</span>
      </a>
    </li>
  );
}

export type CarouselProps = HTMLAttributes<HTMLElement> & { label: string; per?: number; prevLabel?: string; nextLabel?: string };

/** カルーセル。中に CarouselItem を並べる。自動では送らない（ボタン・横スクロール・左右キー） */
export function Carousel({ label, per = 3, prevLabel, nextLabel, className, style, children, ...rest }: CarouselProps) {
  const t = useMessages();
  prevLabel ??= t.prev;
  nextLabel ??= t.next;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => (ref.current ? bindCarousel(ref.current) : undefined), []);
  return (
    <section
      ref={ref}
      className={cx('nv-carousel', className)}
      aria-roledescription={t.carousel}
      aria-label={label}
      style={{ '--_per': per, ...style } as CSSProperties}
      {...rest}
    >
      <div className="nv-carousel__controls">
        <button type="button" className="nv-carousel__prev" aria-label={prevLabel}>
          <Icon name="arrow" />
        </button>
        <button type="button" className="nv-carousel__next" aria-label={nextLabel}>
          <Icon name="arrow" />
        </button>
      </div>
      {/* 横にスクロールする帯をキーボードで動かせるようにする（WCAG 2.1.1） */}
      {/* oxlint-disable-next-line jsx-a11y/no-noninteractive-tabindex */}
      <div className="nv-carousel__track" tabIndex={0}>
        {children}
      </div>
    </section>
  );
}

export type CarouselItemProps = HTMLAttributes<HTMLDivElement>;

/** カルーセルの 1 枚 */
export function CarouselItem({ className, ...rest }: CarouselItemProps) {
  return <div className={cx('nv-carousel__item', className)} {...rest} />;
}
