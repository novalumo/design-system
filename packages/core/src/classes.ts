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
  ItemListVariant,
  MediaRatio,
  NavbarVariant,
  ProgressSize,
  ProgressTone,
  SlideColumnsRatio,
  SlideLayout,
  SlideTone,
  ToastPlacement,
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

/** The coloured circle that holds a tag's icon, in place of the dot */
export const tagIconClass = (tone: DotTone = ''): string => cx('nv-tag__icon', tone && `nv-tag__icon--${tone}`);

export const countClass = (brand = false): string => cx('nv-count', brand && 'nv-count--brand');

export const avatarClass = (tone: AvatarTone = ''): string => cx('nv-avatar', tone && `nv-avatar--${tone}`);

export const cardClass = (tone: CardTone = ''): string => cx('nv-card', tone && `nv-card--${tone}`);

export const alertClass = (variant: AlertVariant = 'info'): string => cx('nv-alert', variant !== 'info' && `nv-alert--${variant}`);

/** Default role per alert variant: status for results, alert for failures (announced right away), note for warnings and info */
export const alertRole = (variant: AlertVariant = 'info'): 'status' | 'alert' | 'note' =>
  variant === 'danger' ? 'alert' : variant === 'success' ? 'status' : 'note';

export const progressClass = (o: { tone?: ProgressTone; size?: ProgressSize; indeterminate?: boolean } = {}): string =>
  cx(
    'nv-progress',
    o.tone && `nv-progress--${o.tone}`,
    o.size && o.size !== 'md' && `nv-progress--${o.size}`,
    o.indeterminate && 'nv-progress--indeterminate',
  );

export const toastClass = (o: { variant?: AlertVariant; titled?: boolean; glass?: boolean } = {}): string =>
  cx('nv-toast', o.variant && `nv-toast--${o.variant}`, o.titled && 'nv-toast--titled', (o.glass ?? true) && 'nv-glass');

export const toastGroupClass = (placement: ToastPlacement = 'bottom'): string =>
  cx('nv-toasts', placement !== 'bottom' && `nv-toasts--${placement}`);

/** Dialog. Full screen is an opaque surface, so no frosted glass */
export const dialogClass = (o: { glass?: boolean; full?: boolean } = {}): string =>
  cx('nv-dialog', o.full && 'nv-dialog--full', (o.glass ?? true) && !o.full && 'nv-glass');

export const statClass = (inline = false): string => cx('nv-stat', inline && 'nv-stat--inline');

export const itemListClass = (o: { variant?: ItemListVariant; ordered?: boolean } = {}): string =>
  cx('nv-items', o.variant === 'cards' && 'nv-items--cards', o.ordered && 'nv-items--ranked');

export const itemClass = (done = false): string => cx('nv-item', done && 'nv-item--done');

export const sidebarClass = (fixed = false): string => cx('nv-sidebar', fixed && 'nv-sidebar--fixed');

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

export const slideClass = (o: { layout?: SlideLayout; tone?: SlideTone; decor?: boolean } = {}): string =>
  cx(
    'nv-slide',
    o.layout && o.layout !== 'content' && `nv-slide--${o.layout}`,
    o.tone && `nv-slide--${o.tone}`,
    o.decor && 'nv-slide--decor',
  );

/** The cover is the deck's single h1; other slides use h2 */
export const slideLevel = (layout: SlideLayout = 'content'): 1 | 2 => (layout === 'cover' ? 1 : 2);

export const slideColumnsClass = (ratio: SlideColumnsRatio = '1:1'): string =>
  cx('nv-slide__columns', ratio !== '1:1' && `nv-slide__columns--${ratio.replace(':', '-')}`);

/** The visible slide number: “3 / 12”, or “3” without a total */
export const slidePageText = (page: number, total?: number): string => (total == null ? String(page) : `${page} / ${total}`);
