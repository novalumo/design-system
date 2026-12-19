import { useRef, useState, type AnchorHTMLAttributes, type HTMLAttributes, type KeyboardEvent, type ReactNode } from 'react';
import { cx, nextTabIndex, paginationItems, paginationSteps, stepAttrs, stepState } from '@novalumo/ui-core';
import { Arrow, Icon } from './icon.tsx';

export type NavbarProps = HTMLAttributes<HTMLElement> & {
  /** ナビの名前（aria-label）。既定は「メイン」 */
  label?: string;
  /** すりガラスにする（既定 true） */
  glass?: boolean;
};

/** 浮いた pill のナビ */
export function Navbar({ label = 'メイン', glass = true, className, ...rest }: NavbarProps) {
  return <nav aria-label={label} className={cx('nv-navbar', glass && 'nv-glass', className)} {...rest} />;
}

export function NavbarLinks({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('nv-navbar__links', className)} {...rest} />;
}

export type NavbarLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & { current?: boolean };

export function NavbarLink({ current, className, ...rest }: NavbarLinkProps) {
  return (
    <li>
      <a className={cx('nv-navbar__link', className)} aria-current={current ? 'page' : undefined} {...rest} />
    </li>
  );
}

export type TabItem = { value: string; label: ReactNode; disabled?: boolean; controls?: string };
export type TabsProps = Omit<HTMLAttributes<HTMLDivElement>, 'onChange'> & {
  items: TabItem[];
  /** タブの並びの名前 */
  label: string;
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

/** タブ（セグメント）。クリックと左右・Home・End キーで選ぶ */
export function Tabs({ items, label, value, defaultValue, onValueChange, className, ...rest }: TabsProps) {
  const [inner, setInner] = useState(defaultValue ?? items[0]?.value);
  const current = value ?? inner;
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const select = (i: number) => {
    const item = items[i];
    if (!item || item.disabled) return;
    if (value === undefined) setInner(item.value);
    onValueChange?.(item.value);
    refs.current[i]?.focus();
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = nextTabIndex(e.key, i, items.length);
    if (next === null) return;
    e.preventDefault();
    select(next);
  };
  return (
    <div role="tablist" aria-label={label} className={cx('nv-tabs', className)} {...rest}>
      {items.map((item, i) => {
        const selected = item.value === current;
        return (
          <button
            key={item.value}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="tab"
            className="nv-tab"
            aria-selected={selected}
            aria-controls={item.controls}
            tabIndex={selected ? 0 : -1}
            disabled={item.disabled}
            onClick={() => select(i)}
            onKeyDown={(e) => onKeyDown(e, i)}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

export type BreadcrumbItem = { label: ReactNode; href?: string };
export type BreadcrumbProps = HTMLAttributes<HTMLElement> & { items: BreadcrumbItem[]; label?: string };

/** パンくず。最後の項目がいまのページ */
export function Breadcrumb({ items, label = 'パンくず', className, ...rest }: BreadcrumbProps) {
  return (
    <nav aria-label={label} className={className} {...rest}>
      <ol className="nv-breadcrumb">
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={i} aria-current={last ? 'page' : undefined}>
              {item.href && !last ? (
                <a className="nv-link" href={item.href}>
                  {item.label}
                </a>
              ) : (
                item.label
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}

export type PaginationProps = HTMLAttributes<HTMLElement> & {
  current: number;
  total: number;
  /** ページ番号からリンク先を作る */
  href: (page: number) => string;
  label?: string;
  /** 読み上げ用の「n ページ」 */
  pageLabel?: (page: number) => string;
  /** 両端に「前へ」「次へ」の丸い矢印を出す。端のページでは薄くして押せなくする */
  prevNext?: boolean;
  prevLabel?: string;
  nextLabel?: string;
};

function PaginationStep({ kind, page, href, label }: { kind: 'prev' | 'next'; page: number | null; href: (page: number) => string; label: string }) {
  const cls = `nv-pagination__${kind}`;
  return page ? (
    <li>
      <a className={cls} href={href(page)} rel={kind} aria-label={label}>
        <Icon name="arrow" />
      </a>
    </li>
  ) : (
    <li aria-hidden="true">
      <span className={cls}>
        <Icon name="arrow" />
      </span>
    </li>
  );
}

/** ページ送り。間は「…」にまとめる */
export function Pagination({
  current,
  total,
  href,
  label = 'ページ送り',
  pageLabel = (p) => `${p} ページ`,
  prevNext = false,
  prevLabel = '前のページ',
  nextLabel = '次のページ',
  className,
  ...rest
}: PaginationProps) {
  const steps = paginationSteps(current, total);
  return (
    <nav aria-label={label} className={className} {...rest}>
      <ol className="nv-pagination">
        {prevNext && <PaginationStep kind="prev" page={steps.prev} href={href} label={prevLabel} />}
        {paginationItems(current, total).map((item) =>
          item.type === 'gap' ? (
            <li key={item.key}>
              <span aria-hidden="true">…</span>
            </li>
          ) : (
            <li key={item.page}>
              <a href={href(item.page)} aria-current={item.current ? 'page' : undefined} aria-label={pageLabel(item.page)}>
                {item.page}
              </a>
            </li>
          ),
        )}
        {prevNext && <PaginationStep kind="next" page={steps.next} href={href} label={nextLabel} />}
      </ol>
    </nav>
  );
}

export type StepItem = { title: ReactNode; description?: ReactNode };
export type StepsProps = HTMLAttributes<HTMLOListElement> & { items: StepItem[]; /** いまの手順（1 から） */ current: number };

/** 手順。済んだ手順は墨、いまの手順はグラデーションで塗る */
export function Steps({ items, current, className, ...rest }: StepsProps) {
  return (
    <ol className={cx('nv-steps', className)} {...rest}>
      {items.map((item, i) => (
        <li key={i} {...stepAttrs(stepState(i, current))}>
          <span>
            <strong>{item.title}</strong>
            {item.description != null && (
              <>
                <br />
                {item.description}
              </>
            )}
          </span>
        </li>
      ))}
    </ol>
  );
}

/** 一覧 */
export function List({ className, ...rest }: HTMLAttributes<HTMLUListElement>) {
  return <ul className={cx('nv-list', className)} {...rest} />;
}

export type ListItemProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'title'> & {
  href: string;
  title: ReactNode;
  /** 上に出す日付やタグ */
  meta?: ReactNode;
};

/** 一覧の行（行全体がリンク。右に丸い矢印） */
export function ListItem({ title, meta, className, ...rest }: ListItemProps) {
  return (
    <li>
      <a className={cx('nv-list__row', className)} {...rest}>
        {meta != null && <span className="nv-meta">{meta}</span>}
        <span className="nv-list__title">{title}</span>
        <Arrow />
      </a>
    </li>
  );
}

export type AccordionProps = Omit<HTMLAttributes<HTMLDetailsElement>, 'title'> & { summary: ReactNode; open?: boolean };

/** 開閉。<details> と <summary> だけで動く */
export function Accordion({ summary, className, children, ...rest }: AccordionProps) {
  return (
    <details className={cx('nv-accordion', className)} {...rest}>
      <summary>{summary}</summary>
      <div>{children}</div>
    </details>
  );
}
