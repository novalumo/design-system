import { Dynamic, type JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { cx, dotClass, type DotTone } from '@novalumo/ui-core';

export type PageHeaderProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  title: JSX.Element;
  /** Label above the heading (a dot plus words) */
  eyebrow?: JSX.Element;
  /** Colour of the label's dot */
  tone?: DotTone;
  /** Lead text under the heading */
  lead?: JSX.Element;
};

/** Page header: label, h1 and lead. children follow the lead (a search field and so on) */
export function PageHeader(props: PageHeaderProps) {
  const rest = omit(props, 'title', 'eyebrow', 'tone', 'lead', 'class', 'children');
  return (
    <header class={cx('nv-page-header', props.class as string)} {...rest}>
      {props.eyebrow != null && (
        <span class="nv-tag">
          <span class={dotClass(props.tone ?? 'mint')} aria-hidden="true" />
          {props.eyebrow}
        </span>
      )}
      <h1 class="nv-heading nv-page-header__title">{props.title}</h1>
      {props.lead != null && <p class="nv-page-header__lead">{props.lead}</p>}
      {props.children}
    </header>
  );
}

export type SectionHeaderProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: JSX.Element;
  /** Heading level. Defaults to 2 */
  level?: 2 | 3;
  /** Lead text under the heading */
  lead?: JSX.Element;
  /** Label above the heading (a dot plus words) */
  eyebrow?: JSX.Element;
  /** Colour of the label's dot */
  tone?: DotTone;
};

/** Section header: label, heading and lead. children are actions on the right (a “See all” Button and so on) */
export function SectionHeader(props: SectionHeaderProps) {
  const rest = omit(props, 'title', 'level', 'lead', 'eyebrow', 'tone', 'class', 'children');
  return (
    <div class={cx('nv-section-header', props.class as string)} {...rest}>
      <div class="nv-section-header__text">
        {props.eyebrow != null && (
          <span class="nv-tag">
            <span class={dotClass(props.tone ?? 'mint')} aria-hidden="true" />
            {props.eyebrow}
          </span>
        )}
        <Dynamic component={props.level === 3 ? 'h3' : 'h2'} class="nv-heading nv-section-header__title">
          {props.title}
        </Dynamic>
        {props.lead != null && <p class="nv-section-header__lead">{props.lead}</p>}
      </div>
      {props.children}
    </div>
  );
}

/** Description list (company profiles, job postings and so on). Holds DescriptionItems, side by side in a wide container */
export function DescriptionList(props: JSX.HTMLAttributes<HTMLDListElement>) {
  const rest = omit(props, 'class');
  return <dl class={cx('nv-dl', props.class as string)} {...rest} />;
}

export type DescriptionItemProps = JSX.HTMLAttributes<HTMLDivElement> & { term: JSX.Element };

/** One row: term is the term, children the description */
export function DescriptionItem(props: DescriptionItemProps) {
  const rest = omit(props, 'term', 'class', 'children');
  return (
    <div class={cx('nv-dl__row', props.class as string)} {...rest}>
      <dt class="nv-dl__term">{props.term}</dt>
      <dd class="nv-dl__desc">{props.children}</dd>
    </div>
  );
}
