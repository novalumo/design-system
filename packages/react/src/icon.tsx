import type { SVGProps } from 'react';
import { arrowClass, iconPaths, type ArrowVariant, type IconName } from '@novalumo/ui-core';

export type IconProps = Omit<SVGProps<SVGSVGElement>, 'children'> & { name: IconName };

/** 線のアイコン（飾り。意味は隣の文字か aria-label で伝える） */
export function Icon({ name, ...rest }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" {...rest}>
      <path d={iconPaths[name]} fill="none" stroke="currentColor" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export type ArrowProps = { variant?: ArrowVariant; className?: string };

/** 丸い矢印。「進む」操作にだけ付ける */
export function Arrow({ variant = '', className }: ArrowProps) {
  return (
    <span className={[arrowClass(variant), className].filter(Boolean).join(' ')}>
      <Icon name="arrow" />
    </span>
  );
}
