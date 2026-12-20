export type ButtonVariant = 'primary' | 'tint' | 'outline' | 'ghost' | 'danger';
export type ControlSize = 'sm' | 'md' | 'lg';
/** Colour surface. '' is a white surface, plain has none (image and text only) */
export type CardTone = '' | 'mint' | 'sky' | 'peach' | 'muted' | 'outline' | 'ink' | 'plain' | NoteColor;
/** Colours a person picks for their own notes or labels. Never use them for states (use Alert for those) */
export type NoteColor = 'red' | 'orange' | 'yellow' | 'green' | 'teal' | 'blue' | 'purple' | 'pink';
/** Dot colour. '' is sky (the default) */
export type DotTone = '' | 'mint' | 'success' | 'warning' | 'danger' | 'muted';
export type AlertVariant = 'info' | 'success' | 'warning' | 'danger';
export type ArrowVariant = '' | 'ink' | 'plain';
export type AvatarTone = '' | 'ink' | 'peach';
export type StepState = 'done' | 'current' | 'upcoming';
/** Navbar shape: floating is a floating pill, bar a full-width band, plain no surface (over a hero and so on) */
export type NavbarVariant = 'floating' | 'bar' | 'plain' | 'corporate';
/** Where a drawer comes from. full is a full-screen menu */
export type DrawerPlacement = 'end' | 'start' | 'bottom' | 'full';
/** Footer layout: columns is brand plus columns, simple a single row, centered centred */
export type FooterVariant = 'columns' | 'simple' | 'centered' | 'corporate';
/** Footer surface: '' none (a thin line on top), muted a pale surface, ink a dark surface (with dark-background colours inside) */
export type FooterTone = '' | 'muted' | 'ink';
/** Icon navigation: bottom is a bar at the bottom (phones), rail a vertical column on the left (tablets and desktops) */
export type IconNavVariant = 'bottom' | 'rail';
/** Hero alignment */
export type HeroAlign = 'start' | 'center';
/** Background of the CTA band. '' is the brand gradient */
export type CtaTone = '' | 'mint' | 'sky' | 'peach' | 'muted';
/** Colour of a feature's icon circle. '' is the brand gradient */
export type FeatureTone = '' | 'mint' | 'sky' | 'peach';

/** Colour of a band: muted (default), brand tint or ink (dark) */
export type BandTone = 'muted' | 'brand' | 'ink';

/** Shape of a media frame */
export type MediaRatio = 'wide' | 'photo' | 'square' | 'circle';
/** Slide layout: content is a title over the body, cover the first slide, section a chapter divider, statement one message in the centre */
export type SlideLayout = 'content' | 'cover' | 'section' | 'statement';
/** Slide background. '' is canvas, brand the brand gradient (with ink text) */
export type SlideTone = '' | 'mint' | 'sky' | 'peach' | 'muted' | 'brand';
/** Widths of the two slide columns */
export type SlideColumnsRatio = '1:1' | '2:1' | '1:2';
