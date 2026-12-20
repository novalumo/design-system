/**
 * Component class names. Every framework builds its components from these, so they look the same everywhere.
 * See @novalumo/ui-css for what the classes mean
 */
import { cx } from './cx.ts';
import type {
  AlertVariant,
  ArrowVariant,
  AvatarTone,
  BandTone,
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
  MediaRatio,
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

/** Default role per alert variant: status for results, alert for failures (announced right away), note for warnings and info */
export const alertRole = (variant: AlertVariant = 'info'): 'status' | 'alert' | 'note' =>
  variant === 'danger' ? 'alert' : variant === 'success' ? 'status' : 'note';

/** Navbar. Without glass, floating and bar are frosted and plain has no surface */
export const navbarClass = (o: { variant?: NavbarVariant; center?: boolean; glass?: boolean } = {}): string => {
  const variant = o.variant ?? 'floating';
  return cx(
    'nv-navbar',
    variant !== 'floating' && `nv-navbar--${variant}`,
    o.center && 'nv-navbar--center',
    (o.glass ?? variant !== 'plain') && 'nv-glass',
  );
};

/** Drawer (a panel from the side or bottom, or a full-screen menu). Full screen is an opaque surface, so no frosted glass */
export const drawerClass = (placement: DrawerPlacement = 'end', glass = true): string =>
  cx('nv-drawer', `nv-drawer--${placement}`, glass && placement !== 'full' && 'nv-glass');

export const footerClass = (variant: FooterVariant = 'columns', tone: FooterTone = ''): string =>
  cx('nv-footer', variant !== 'columns' && `nv-footer--${variant}`, tone && `nv-footer--${tone}`);

/** A dark footer switches the components inside to their dark-background versions */
export const footerTheme = (tone: FooterTone = ''): 'dark' | undefined => (tone === 'ink' ? 'dark' : undefined);

export const heroClass = (o: { align?: HeroAlign; decor?: boolean; cover?: boolean } = {}): string =>
  cx('nv-hero', o.align === 'center' && 'nv-hero--center', o.decor && 'nv-hero--decor', o.cover && 'nv-hero--cover');

export const ctaClass = (tone: CtaTone = ''): string => cx('nv-cta', tone && `nv-cta--${tone}`);

export const featureIconClass = (tone: FeatureTone = ''): string => cx('nv-feature__icon', tone && `nv-feature__icon--${tone}`);

export const featureGridClass = (divided = false): string => cx('nv-feature-grid', divided && 'nv-feature-grid--divided');

export const bandClass = (tone: BandTone = 'muted', bleed = false): string =>
  cx('nv-band', tone !== 'muted' && `nv-band--${tone}`, bleed && 'nv-band--bleed');

export const splitClass = (reverse = false): string => cx('nv-split', reverse && 'nv-split--reverse');

export const mediaClass = (o: { ratio?: MediaRatio; decor?: boolean } = {}): string =>
  cx('nv-media', o.ratio && o.ratio !== 'wide' && `nv-media--${o.ratio}`, o.decor && 'nv-media--decor');
