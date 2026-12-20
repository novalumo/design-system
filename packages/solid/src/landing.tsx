import { Dynamic, type JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import {
  bandClass,
  ctaClass,
  cx,
  dotClass,
  featureGridClass,
  featureIconClass,
  heroClass,
  mediaClass,
  splitClass,
  type BandTone,
  type CtaTone,
  type DotTone,
  type FeatureTone,
  type HeroAlign,
  type IconName,
  type MediaRatio,
} from '@novalumo/ui-core';
import { Icon } from './icon.tsx';

export type HeroProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  /** Heading. To emphasise part of it, include a <span class="nv-gradient-mark"> */
  title: JSX.Element;
  /** Label above the heading (a dot plus words) */
  eyebrow?: JSX.Element;
  /** Colour of the label's dot */
  tone?: DotTone;
  /** Lead text under the heading */
  lead?: JSX.Element;
  align?: HeroAlign;
  /** Adds the circle-and-dot decoration */
  decor?: boolean;
  /** The image (in a .nv-hero__media child) fills the hero edge to edge; add data-theme="dark" */
  cover?: boolean;
};

/** Hero: label, h1 and lead. children are the buttons that follow, side by side */
export function Hero(props: HeroProps) {
  const rest = omit(props, 'title', 'eyebrow', 'tone', 'lead', 'align', 'decor', 'cover', 'class', 'children');
  return (
    <section class={cx(heroClass({ align: props.align, decor: props.decor, cover: props.cover }), props.class as string)} {...rest}>
      <div class="nv-hero__text">
        {props.eyebrow != null && (
          <span class="nv-tag">
            <span class={dotClass(props.tone ?? 'mint')} aria-hidden="true" />
            {props.eyebrow}
          </span>
        )}
        <h1 class="nv-heading nv-hero__title">{props.title}</h1>
        {props.lead != null && <p class="nv-hero__lead">{props.lead}</p>}
      </div>
      {props.children}
    </section>
  );
}

export type CtaProps = Omit<JSX.HTMLAttributes<HTMLElement>, 'title'> & {
  title: JSX.Element;
  /** Lead text under the heading */
  lead?: JSX.Element;
  /** Heading level. Defaults to 2 */
  level?: 2 | 3;
  /** Band background. Defaults to the brand gradient */
  tone?: CtaTone;
};

/** CTA band: heading and lead. children are buttons on the right (below when narrow) */
export function Cta(props: CtaProps) {
  const rest = omit(props, 'title', 'lead', 'level', 'tone', 'class', 'children');
  return (
    <section class={cx(ctaClass(props.tone ?? ''), props.class as string)} {...rest}>
      <div class="nv-cta__text">
        <Dynamic component={props.level === 3 ? 'h3' : 'h2'} class="nv-heading nv-cta__title">
          {props.title}
        </Dynamic>
        {props.lead != null && <p class="nv-cta__lead">{props.lead}</p>}
      </div>
      {props.children}
    </section>
  );
}

export type FeatureProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: JSX.Element;
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: JSX.Element;
  /** Colour of the icon circle. Defaults to the brand gradient */
  tone?: FeatureTone;
  /** Heading level. Defaults to 3 */
  level?: 2 | 3 | 4;
};

/** Feature: a round icon, heading and description (children) */
export function Feature(props: FeatureProps) {
  const rest = omit(props, 'title', 'icon', 'iconNode', 'tone', 'level', 'class', 'children');
  return (
    <div class={cx('nv-feature', props.class as string)} {...rest}>
      <span class={featureIconClass(props.tone ?? '')}>{props.iconNode ?? <Icon name={props.icon ?? 'check'} />}</span>
      <Dynamic component={props.level === 2 ? 'h2' : props.level === 4 ? 'h4' : 'h3'} class="nv-heading nv-feature__title">
        {props.title}
      </Dynamic>
      <div class="nv-feature__text">{props.children}</div>
    </div>
  );
}

/** Lists features. The number of columns follows the container width */
export type FeatureGridProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Separate the features with hairlines */
  divided?: boolean;
};

export function FeatureGrid(props: FeatureGridProps) {
  const rest = omit(props, 'divided', 'class');
  return <div class={cx(featureGridClass(props.divided), props.class as string)} {...rest} />;
}

export type BandProps = JSX.HTMLAttributes<HTMLElement> & {
  /** muted (default), brand tint or ink (dark; the components inside switch to their dark look) */
  tone?: BandTone;
  /** Run edge to edge with the content aligned to the page width (place it outside the page container) */
  bleed?: boolean;
};

/** Band: a rounded block of colour that sets a section apart */
export function Band(props: BandProps) {
  const rest = omit(props, 'tone', 'bleed', 'class');
  return (
    <section
      class={cx(bandClass(props.tone, props.bleed), props.class as string)}
      data-theme={props.tone === 'ink' ? 'dark' : undefined}
      {...rest}
    />
  );
}

export type SplitProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Put the second child on the left */
  reverse?: boolean;
};

/** Split: two children side by side (text and Media), stacked when narrow */
export function Split(props: SplitProps) {
  const rest = omit(props, 'reverse', 'class', 'children');
  return (
    <div class={cx(splitClass(props.reverse), props.class as string)} {...rest}>
      <div class="nv-split__inner">{props.children}</div>
    </div>
  );
}

export type MediaProps = JSX.HTMLAttributes<HTMLDivElement> & {
  /** Shape: wide 16:9 (default), photo 4:3, square or circle */
  ratio?: MediaRatio;
  /** Add the small dot on the edge */
  decor?: boolean;
};

/** Media: a frame for an image or video (put the img inside) */
export function Media(props: MediaProps) {
  const rest = omit(props, 'ratio', 'decor', 'class');
  return <div class={cx(mediaClass({ ratio: props.ratio, decor: props.decor }), props.class as string)} {...rest} />;
}

/** Form: stacks inputs. FormRow puts them side by side; FormActions holds the submit button */
export function Form(props: JSX.FormHTMLAttributes<HTMLFormElement>) {
  const rest = omit(props, 'class');
  return <form class={cx('nv-form', props.class as string)} {...rest} />;
}

/** Puts inputs side by side in one form row (when the container is 32rem or wider) */
export function FormRow(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-form__row', props.class as string)} {...rest} />;
}

/** The form's submit button and so on */
export function FormActions(props: JSX.HTMLAttributes<HTMLDivElement>) {
  const rest = omit(props, 'class');
  return <div class={cx('nv-form__actions', props.class as string)} {...rest} />;
}
