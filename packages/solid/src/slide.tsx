import { Dynamic, type JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import {
  cx,
  slideClass,
  slideColumnsClass,
  slideLevel,
  slidePageText,
  type SlideColumnsRatio,
  type SlideLayout,
  type SlideTone,
} from '@novalumo/ui-core';
import { useMessages } from './locale.tsx';

export type SlideProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  /** Title. To emphasise part of it, include a <span class="nv-gradient-mark"> */
  title?: JSX.Element;
  /** Label above the title (a dot plus words) */
  eyebrow?: JSX.Element;
  /** Lead text under the title */
  lead?: JSX.Element;
  /** Arrangement. Defaults to content (title over the body) */
  layout?: SlideLayout;
  /** Background. Defaults to canvas */
  tone?: SlideTone;
  /** Adds the circle-and-dot decoration */
  decor?: boolean;
  /** Title level. Defaults to 1 on the cover and 2 elsewhere */
  level?: 1 | 2 | 3;
};

/** Slide: a 16:9 frame with a label, title and lead, then the body (children) */
export function Slide(props: SlideProps) {
  const rest = omit(props, 'title', 'eyebrow', 'lead', 'layout', 'tone', 'decor', 'level', 'class', 'children');
  return (
    <section class={cx(slideClass({ layout: props.layout, tone: props.tone, decor: props.decor }), props.class as string)} {...rest}>
      {(props.title != null || props.eyebrow != null || props.lead != null) && (
        <header class="nv-slide__head">
          {props.eyebrow != null && (
            <span class="nv-tag">
              <span class="nv-dot nv-dot--mint" aria-hidden="true" />
              {props.eyebrow}
            </span>
          )}
          {props.title != null && (
            <Dynamic component={`h${props.level ?? slideLevel(props.layout)}`} class="nv-heading nv-slide__title">
              {props.title}
            </Dynamic>
          )}
          {props.lead != null && <p class="nv-slide__lead">{props.lead}</p>}
        </header>
      )}
      <div class="nv-slide__body">{props.children}</div>
    </section>
  );
}

export type SlideColumnsProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Widths of the two columns. Defaults to 1:1 */
  ratio?: SlideColumnsRatio;
};

/** Two columns on a slide. Each child is a column */
export function SlideColumns(props: SlideColumnsProps) {
  const rest = omit(props, 'ratio', 'class');
  return <div class={cx(slideColumnsClass(props.ratio), props.class as string)} {...rest} />;
}

export type SlideFooterProps = JSX.HTMLAttributes<HTMLElement> & {
  /** The deck's name */
  label?: JSX.Element;
  /** Current slide number */
  page?: number;
  /** Number of slides */
  total?: number;
  /** What screen readers hear for the number. Defaults to “Slide 3 of 12” */
  pageLabel?: (page: number, total?: number) => string;
};

/** Slide footer: children (a logo and so on), the deck's name and the slide number along the bottom edge */
export function SlideFooter(props: SlideFooterProps) {
  const t = useMessages();
  const rest = omit(props, 'label', 'page', 'total', 'pageLabel', 'class', 'children');
  return (
    <footer class={cx('nv-slide__footer', props.class as string)} {...rest}>
      {props.children}
      {props.label != null && <span>{props.label}</span>}
      {props.page != null && (
        <span class="nv-slide__page">
          <span aria-hidden="true">{slidePageText(props.page, props.total)}</span>
          <span class="nv-visually-hidden">{(props.pageLabel ?? t.slide)(props.page, props.total)}</span>
        </span>
      )}
    </footer>
  );
}
