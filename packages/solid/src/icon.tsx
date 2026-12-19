import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { arrowClass, cx, iconPaths, type ArrowVariant, type IconName } from '@novalumo/ui-core';

export type IconProps = Omit<JSX.SvgSVGAttributes<SVGSVGElement>, 'children'> & { name: IconName };

// Solid's types lack focusable, the attribute that keeps IE and old Edge from focusing an SVG
const FOCUSABLE = { focusable: 'false' } as JSX.SvgSVGAttributes<SVGSVGElement>;

/** Line icon (decorative; meaning comes from adjacent text or aria-label) */
export function Icon(props: IconProps) {
  const rest = omit(props, 'name');
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...FOCUSABLE} {...rest}>
      <path d={iconPaths[props.name]} fill="none" stroke="currentColor" stroke-width={3} stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

export type ArrowProps = { variant?: ArrowVariant; class?: string };

/** Round arrow, only for “go forward” actions */
export function Arrow(props: ArrowProps) {
  return (
    <span class={cx(arrowClass(props.variant ?? ''), props.class)}>
      <Icon name="arrow" />
    </span>
  );
}
