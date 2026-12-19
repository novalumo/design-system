/**
 * Icon paths: a 24px grid, stroke width 3, round caps (matching the logo's monoline).
 * Each framework's Icon component draws them as <svg viewBox="0 0 24 24"><path d=… /></svg>
 */
export const iconPaths = {
  arrow: 'M5 12h14M13 6l6 6-6 6',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  bang: 'M12 5v9M12 18.5v.01',
  info: 'M12 11v8M12 5.5v.01',
  plus: 'M12 5v14M5 12h14',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  chevron: 'm6 9.5 6 6 6-6',
  search: 'M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4.5-4.5',
  home: 'M4.5 11 12 4.5l7.5 6.5v8.5h-5v-5h-5v5h-5z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM5 20a7 7 0 0 1 14 0',
  bell: 'M6.5 16.5V11a5.5 5.5 0 0 1 11 0v5.5l1.5 1.5h-14zM10 21h4',
  calendar: 'M5 6.5h14V19H5zM5 11h14M9 4v4M15 4v4',
  minus: 'M5 12h14',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  'eye-off': 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM4 4l16 16',
} as const;

export type IconName = keyof typeof iconPaths;

export const iconSvgAttrs = {
  viewBox: '0 0 24 24',
  'aria-hidden': 'true',
} as const;

export const iconPathAttrs = {
  fill: 'none',
  stroke: 'currentColor',
  'stroke-width': '3',
  'stroke-linecap': 'round',
  'stroke-linejoin': 'round',
} as const;

/** Icon per alert variant */
export const alertIcon = { info: 'info', success: 'check', warning: 'info', danger: 'bang' } as const satisfies Record<string, IconName>;
