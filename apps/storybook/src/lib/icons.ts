/**
 * Icons used in component samples: a 24px grid, stroke width 3, round caps (matching the logo's monoline)
 */
const line = (d: string): string =>
  `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

export const icon = {
  arrow: line('M5 12h14M13 6l6 6-6 6'),
  check: line('m5 12.5 4.5 4.5L19 7.5'),
  bang: line('M12 5v9M12 18.5v.01'),
  info: line('M12 11v8M12 5.5v.01'),
  plus: line('M12 5v14M5 12h14'),
  minus: line('M5 12h14'),
  eye: line('M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z'),
  eyeOff: line(
    'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12ZM12 14.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM4 4l16 16',
  ),
  heart: line('M12 19.5s-7.5-4.5-7.5-10A4.25 4.25 0 0 1 12 7a4.25 4.25 0 0 1 7.5 2.5c0 5.5-7.5 10-7.5 10Z'),
  archive: line('M4.5 5h15v4h-15zM6 9v10h12V9M10 13h4'),
  bookmark: line('M6.5 4.5h11v15L12 15.5l-5.5 4z'),
  file: line('M6 4h8l4 4v12H6zM13.5 4v4.5H18'),
  grip: line('M9 6v.01M15 6v.01M9 12v.01M15 12v.01M9 18v.01M15 18v.01'),
  search: line('M10.5 17.5a7 7 0 1 0 0-14 7 7 0 0 0 0 14ZM20 20l-4.5-4.5'),
  download: line('M12 4.5v10M7.5 10l4.5 4.5 4.5-4.5M5 19.5h14'),
  sliders: line('M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5'),
  logout: line('M10 4.5H5v15h5M14 8l4 4-4 4M18 12H9.5'),
} as const;

export type IconName = keyof typeof icon;

/** Round arrow for “go forward” on buttons, cards and list rows */
export const arrow = (variant: '' | 'ink' | 'plain' = ''): string =>
  `<span class="nv-arrow${variant ? ` nv-arrow--${variant}` : ''}">${icon.arrow}</span>`;

/** The brand gradient referenced by circle decorations (fill="url(#nv-brand)") */
export const svgDefs = `<svg id="nv-defs" width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="nv-brand" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--nv-brand-from)"/><stop offset="1" stop-color="var(--nv-brand-to)"/></linearGradient></defs></svg>`;
