export type ButtonVariant = 'primary' | 'tint' | 'outline' | 'ghost' | 'danger';
export type ControlSize = 'sm' | 'md' | 'lg';
/** 色面。'' は白い面、plain は面なし（画像と文字だけ） */
export type CardTone = '' | 'mint' | 'sky' | 'peach' | 'muted' | 'outline' | 'ink' | 'plain';
/** 点の色。'' はスカイ（既定） */
export type DotTone = '' | 'mint' | 'success' | 'warning' | 'danger' | 'muted';
export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
export type ArrowVariant = '' | 'ink' | 'plain';
export type AvatarTone = '' | 'ink' | 'peach';
export type StepState = 'done' | 'current' | 'upcoming';
/** ナビの形。floating は浮いた pill、bar は画面幅の帯、plain は面なし（ヒーローの上など） */
export type NavbarVariant = 'floating' | 'bar' | 'plain';
/** ドロワーの出どころ。full は全画面メニュー */
export type DrawerPlacement = 'end' | 'start' | 'bottom' | 'full';
/** フッターの組み方。columns はブランド + 列、simple は 1 段、centered は中央ぞろえ */
export type FooterVariant = 'columns' | 'simple' | 'centered';
/** フッターの面。'' は面なし（上に細い線）、muted は淡い色面、ink は濃い面（中は暗い地向けの色） */
export type FooterTone = '' | 'muted' | 'ink';
/** アイコン付きのナビ。bottom は画面下のバー（スマホ）、rail は画面左の縦の列（タブレット・PC） */
export type IconNavVariant = 'bottom' | 'rail';
/** ヒーローの並び */
export type HeroAlign = 'start' | 'center';
/** CTA の帯の地。'' はブランドのグラデーション */
export type CtaTone = '' | 'mint' | 'sky' | 'peach' | 'muted';
/** 特長のアイコンの丸の色。'' はブランドのグラデーション */
export type FeatureTone = '' | 'mint' | 'sky' | 'peach';
