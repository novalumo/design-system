'use client';

import type { FormHTMLAttributes, HTMLAttributes, ReactNode } from 'react';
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

export type HeroProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  /** Heading. To emphasise part of it, include a <span className="nv-gradient-mark"> */
  title: ReactNode;
  /** Label above the heading (a dot plus words) */
  eyebrow?: ReactNode;
  /** Colour of the label's dot */
  tone?: DotTone;
  /** Lead text under the heading */
  lead?: ReactNode;
  align?: HeroAlign;
  /** Adds the circle-and-dot decoration */
  decor?: boolean;
  /** The image (in a .nv-hero__media child) fills the hero edge to edge; add data-theme="dark" */
  cover?: boolean;
};

/** Hero: label, h1 and lead. children are the buttons that follow, side by side */
export function Hero({
  title,
  eyebrow,
  tone = 'mint',
  lead,
  align = 'start',
  decor = false,
  cover = false,
  className,
  children,
  ...rest
}: HeroProps) {
  return (
    <section className={cx(heroClass({ align, decor, cover }), className)} {...rest}>
      <div className="nv-hero__text">
        {eyebrow != null && (
          <span className="nv-tag">
            <span className={dotClass(tone)} aria-hidden="true" />
            {eyebrow}
          </span>
        )}
        <h1 className="nv-heading nv-hero__title">{title}</h1>
        {lead != null && <p className="nv-hero__lead">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export type CtaProps = Omit<HTMLAttributes<HTMLElement>, 'title'> & {
  title: ReactNode;
  /** Lead text under the heading */
  lead?: ReactNode;
  /** Heading level. Defaults to 2 */
  level?: 2 | 3;
  /** Band background. Defaults to the brand gradient */
  tone?: CtaTone;
};

/** CTA band: heading and lead. children are buttons on the right (below when narrow) */
export function Cta({ title, lead, level = 2, tone = '', className, children, ...rest }: CtaProps) {
  const H = level === 3 ? 'h3' : 'h2';
  return (
    <section className={cx(ctaClass(tone), className)} {...rest}>
      <div className="nv-cta__text">
        <H className="nv-heading nv-cta__title">{title}</H>
        {lead != null && <p className="nv-cta__lead">{lead}</p>}
      </div>
      {children}
    </section>
  );
}

export type FeatureProps = Omit<HTMLAttributes<HTMLDivElement>, 'title'> & {
  title: ReactNode;
  icon?: IconName;
  /** Element to use instead of the icon */
  iconNode?: ReactNode;
  /** Colour of the icon circle. Defaults to the brand gradient */
  tone?: FeatureTone;
  /** Heading level. Defaults to 3 */
  level?: 2 | 3 | 4;
};

/** Feature: a round icon, heading and description (children) */
export function Feature({ title, icon = 'check', iconNode, tone = '', level = 3, className, children, ...rest }: FeatureProps) {
  const H = level === 2 ? 'h2' : level === 4 ? 'h4' : 'h3';
  return (
    <div className={cx('nv-feature', className)} {...rest}>
      <span className={featureIconClass(tone)}>{iconNode ?? <Icon name={icon} />}</span>
      <H className="nv-heading nv-feature__title">{title}</H>
      <div className="nv-feature__text">{children}</div>
    </div>
  );
}

/** Lists features. The number of columns follows the container width */
export type FeatureGridProps = HTMLAttributes<HTMLDivElement> & {
  /** Separate the features with hairlines */
  divided?: boolean;
};

export function FeatureGrid({ divided = false, className, ...rest }: FeatureGridProps) {
  return <div className={cx(featureGridClass(divided), className)} {...rest} />;
}

export type BandProps = HTMLAttributes<HTMLElement> & {
  /** muted (default), brand tint or ink (dark; the components inside switch to their dark look) */
  tone?: BandTone;
  /** Run edge to edge with the content aligned to the page width (place it outside the page container) */
  bleed?: boolean;
};

/** Band: a rounded block of colour that sets a section apart */
export function Band({ tone = 'muted', bleed = false, className, ...rest }: BandProps) {
  return <section className={cx(bandClass(tone, bleed), className)} data-theme={tone === 'ink' ? 'dark' : undefined} {...rest} />;
}

export type SplitProps = HTMLAttributes<HTMLDivElement> & {
  /** Put the second child on the left */
  reverse?: boolean;
};

/** Split: two children side by side (text and Media), stacked when narrow */
export function Split({ reverse = false, className, children, ...rest }: SplitProps) {
  return (
    <div className={cx(splitClass(reverse), className)} {...rest}>
      <div className="nv-split__inner">{children}</div>
    </div>
  );
}

export type MediaProps = HTMLAttributes<HTMLDivElement> & {
  /** Shape: wide 16:9 (default), photo 4:3, square or circle */
  ratio?: MediaRatio;
  /** Add the small dot on the edge */
  decor?: boolean;
};

/** Media: a frame for an image or video (put the img inside) */
export function Media({ ratio = 'wide', decor = false, className, ...rest }: MediaProps) {
  return <div className={cx(mediaClass({ ratio, decor }), className)} {...rest} />;
}

/** Form: stacks inputs. FormRow puts them side by side; FormActions holds the submit button */
export function Form({ className, ...rest }: FormHTMLAttributes<HTMLFormElement>) {
  return <form className={cx('nv-form', className)} {...rest} />;
}

/** Puts inputs side by side in one form row (when the container is 32rem or wider) */
export function FormRow({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-form__row', className)} {...rest} />;
}

/** The form's submit button and so on */
export function FormActions({ className, ...rest }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cx('nv-form__actions', className)} {...rest} />;
}
