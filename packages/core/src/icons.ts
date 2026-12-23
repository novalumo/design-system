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
  'arrow-left': 'M19 12H5M11 6l-6 6 6 6',
  heart: 'M12 19.5s-7.5-4.5-7.5-10A4.25 4.25 0 0 1 12 7a4.25 4.25 0 0 1 7.5 2.5c0 5.5-7.5 10-7.5 10Z',
  star: 'M12 4.5l2.3 4.7 5.2.75-3.75 3.65.9 5.15L12 16.3l-4.65 2.45.9-5.15L4.5 9.95l5.2-.75z',
  bookmark: 'M6.5 4.5h11v15L12 15.5l-5.5 4z',
  pin: 'M9 4.5h6M10 4.5v5.5l-3 4h10l-3-4V4.5M12 14v5.5',
  archive: 'M4.5 5h15v4h-15zM6 9v10h12V9M10 13h4',
  trash: 'M4.5 7h15M9.5 7V4.5h5V7M6.5 7l1 12.5h9l1-12.5',
  edit: 'M15 5.5l3.5 3.5L9 18.5H5.5V15z',
  tag: 'M4.5 4.5h7l8 8-7 7-8-8zM8.5 8.5v.01',
  file: 'M6 4h8l4 4v12H6zM13.5 4v4.5H18',
  grip: 'M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01',
  more: 'M5.5 12v.01M12 12v.01M18.5 12v.01',
  sort: 'M8 5v14M4.5 8.5 8 5l3.5 3.5M16 19V5M12.5 15.5 16 19l3.5-3.5',
  sliders: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
  download: 'M12 4.5v10M7.5 10l4.5 4.5 4.5-4.5M5 19.5h14',
  external: 'M13.5 4.5h6v6M19.5 4.5 11 13M10 5H5v14h14v-5',
  logout: 'M10 4.5H5v15h5M14 8l4 4-4 4M18 12H9.5',
  'map-pin': 'M12 20.5s-6.5-5.5-6.5-10.5a6.5 6.5 0 0 1 13 0c0 5-6.5 10.5-6.5 10.5ZM12 12a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  gear: 'M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 3.8V7M12 17v3.2M3.8 12H7M17 12h3.2M6.2 6.2l2.3 2.3M15.5 15.5l2.3 2.3M6.2 17.8l2.3-2.3M15.5 8.5l2.3-2.3',
  flame: 'M12 3.5c.5 3.5 6 5.5 6 11a6 6 0 0 1-12 0c0-2.5 1.2-4 2.5-5 .2 1.5.8 2.5 2 3 .8-2.5.2-5.5 1.5-9Z',
  snowflake: 'M12 3.5v17M4.6 7.75l14.8 8.5M19.4 7.75l-14.8 8.5M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5',
  bulb: 'M9 17v-1.5a6 6 0 1 1 6 0V17zM10 20.5h4',
  lock: 'M5.5 11h13v8.5h-13zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  folder: 'M4 18.5v-13h5.5l2 2.5H20v10.5z',
  'list-check': 'm4 6.5 1.5 1.5L8.5 5M4 16.5 5.5 18l3-3M12.5 7H20M12.5 17H20',
  globe: 'M12 20.5a8.5 8.5 0 1 0 0-17 8.5 8.5 0 0 0 0 17ZM3.5 12h17M12 3.5c5 5 5 12 0 17M12 3.5c-5 5-5 12 0 17',
  puzzle: 'M4.5 8H9V7a2.5 2.5 0 0 1 5 0v1h4.5v4h-1a2.5 2.5 0 0 0 0 5h1v3h-14z',
  building: 'M5.5 20V4.5h8V20M13.5 9.5h5V20M3.5 20h17M9.5 8.5v.01M9.5 12.5v.01M9.5 16.5v.01',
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
