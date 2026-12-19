/**
 * 部品のクラス名。各フレームワークの部品はここから組み立てるので、どこで使っても同じ見た目になる。
 * クラスの意味は @novalumo/ui-css を参照
 */
import { cx } from './cx.ts';
import type {
  AlertVariant,
  ArrowVariant,
  AvatarTone,
  ButtonVariant,
  CardTone,
  CtaTone,
  ControlSize,
  DotTone,
  DrawerPlacement,
  FeatureTone,
  FooterTone,
  FooterVariant,
  HeroAlign,
  NavbarVariant,
} from './types.ts';

export const buttonClass = (o: { variant?: ButtonVariant; size?: ControlSize; block?: boolean; iconOnly?: boolean } = {}): string =>
  cx(
    'nv-button',
    o.variant && o.variant !== 'primary' && `nv-button--${o.variant}`,
    o.size && o.size !== 'md' && `nv-button--${o.size}`,
    o.block && 'nv-button--block',
    o.iconOnly && 'nv-button--icon',
  );

export const arrowClass = (variant: ArrowVariant = ''): string => cx('nv-arrow', variant && `nv-arrow--${variant}`);

export const dotClass = (tone: DotTone = ''): string => cx('nv-dot', tone && `nv-dot--${tone}`);

export const countClass = (brand = false): string => cx('nv-count', brand && 'nv-count--brand');

export const avatarClass = (tone: AvatarTone = ''): string => cx('nv-avatar', tone && `nv-avatar--${tone}`);

export const cardClass = (tone: CardTone = ''): string => cx('nv-card', tone && `nv-card--${tone}`);

export const alertClass = (variant: AlertVariant = 'info'): string => cx('nv-alert', variant !== 'info' && `nv-alert--${variant}`);

/** アラートの種類ごとの既定の role。結果は status、失敗は alert（すぐ読み上げる）、注意と案内は note */
export const alertRole = (variant: AlertVariant = 'info'): 'status' | 'alert' | 'note' =>
  variant === 'danger' ? 'alert' : variant === 'success' ? 'status' : 'note';

/** ナビ。glass を省くと floating と bar はすりガラス、plain は面なし */
export const navbarClass = (o: { variant?: NavbarVariant; center?: boolean; glass?: boolean } = {}): string => {
  const variant = o.variant ?? 'floating';
  return cx(
    'nv-navbar',
    variant !== 'floating' && `nv-navbar--${variant}`,
    o.center && 'nv-navbar--center',
    (o.glass ?? variant !== 'plain') && 'nv-glass',
  );
};

/** ドロワー（横・下から出る面と全画面メニュー）。全画面は不透明な面にするのですりガラスにしない */
export const drawerClass = (placement: DrawerPlacement = 'end', glass = true): string =>
  cx('nv-drawer', `nv-drawer--${placement}`, glass && placement !== 'full' && 'nv-glass');

export const footerClass = (variant: FooterVariant = 'columns', tone: FooterTone = ''): string =>
  cx('nv-footer', variant !== 'columns' && `nv-footer--${variant}`, tone && `nv-footer--${tone}`);

/** 濃いフッターは中の部品を暗い地向けにする */
export const footerTheme = (tone: FooterTone = ''): 'dark' | undefined => (tone === 'ink' ? 'dark' : undefined);

export const heroClass = (o: { align?: HeroAlign; decor?: boolean } = {}): string =>
  cx('nv-hero', o.align === 'center' && 'nv-hero--center', o.decor && 'nv-hero--decor');

export const ctaClass = (tone: CtaTone = ''): string => cx('nv-cta', tone && `nv-cta--${tone}`);

export const featureIconClass = (tone: FeatureTone = ''): string => cx('nv-feature__icon', tone && `nv-feature__icon--${tone}`);
