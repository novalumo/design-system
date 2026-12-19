import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { arrowClass, cx, iconPaths, type ArrowVariant, type IconName } from '@novalumo/ui-core';

export type IconProps = Omit<JSX.SvgSVGAttributes<SVGSVGElement>, 'children'> & { name: IconName };

// Solid の型に focusable がない。IE と古い Edge で SVG にフォーカスが入らないようにする属性
const FOCUSABLE = { focusable: 'false' } as JSX.SvgSVGAttributes<SVGSVGElement>;

/** 線のアイコン（飾り。意味は隣の文字か aria-label で伝える） */
export function Icon(props: IconProps) {
  const rest = omit(props, 'name');
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" {...FOCUSABLE} {...rest}>
      <path d={iconPaths[props.name]} fill="none" stroke="currentColor" stroke-width={3} stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  );
}

export type ArrowProps = { variant?: ArrowVariant; class?: string };

/** 丸い矢印。「進む」操作にだけ付ける */
export function Arrow(props: ArrowProps) {
  return (
    <span class={cx(arrowClass(props.variant ?? ''), props.class)}>
      <Icon name="arrow" />
    </span>
  );
}
