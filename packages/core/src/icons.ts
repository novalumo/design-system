/**
 * アイコンの線。24px の格子・太さ 3・丸い端（ロゴのモノラインに合わせる）。
 * 各フレームワークの Icon 部品は <svg viewBox="0 0 24 24"><path d=… /></svg> として描く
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

/** アラートの種類ごとのアイコン */
export const alertIcon = { info: 'info', success: 'check', warning: 'info', danger: 'bang' } as const satisfies Record<string, IconName>;
