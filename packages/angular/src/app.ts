import { ChangeDetectionStrategy, Component, Directive, ViewEncapsulation, booleanAttribute, input } from '@angular/core';
import type { IconName } from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

/** Item list: rows of things a person keeps (bookmarks, files). Holds `<li nvItem>`. For links to pages, use NvList */
@Directive({ selector: 'ul[nvItemList]', host: { class: 'nv-items' } })
export class NvItemList {}

/**
 * Data table: `<div nvTable label="Invoices"><table>…</table></div>`. The div is a named, focusable region that scrolls
 * a wide table sideways. Put nv-table__num on number cells
 */
@Directive({
  selector: 'div[nvTable]',
  host: { class: 'nv-table', role: 'region', tabindex: '0', '[attr.aria-label]': 'label()' },
})
export class NvTable {
  readonly label = input.required<string>();
}

/**
 * One row of an item list. `<li nvItem heading="Title" link="/b/1" meta="example.com"><span nvItemMedia><img …></span><span>tags</span><div nvItemActions>…</div></li>`.
 * nvItemMedia goes on the left, nvItemActions on the right, and other content under the title and meta. link makes the whole row open it
 */
@Component({
  selector: 'li[nvItem]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-item' },
  template: `<ng-content select="[nvItemMedia]" /><div class="nv-item__body"><p class="nv-item__title">@if (link() != null) {<a class="nv-item__link" [attr.href]="link()">{{ heading() }}</a>} @else {{{ heading() }}}</p>@if (meta() != null) {<p class="nv-meta">{{ meta() }}</p>}<ng-content /></div><ng-content select="[nvItemActions]" />`,
})
export class NvItem {
  readonly heading = input.required<string>();
  /** Makes the whole row open this link (the actions stay pressable) */
  readonly link = input<string>();
  /** Source, date and so on, under the title */
  readonly meta = input<string>();
}

/** A thumbnail or icon on the left of an NvItem (an <img> or <svg nvIcon>) */
@Directive({ selector: 'span[nvItemMedia]', host: { class: 'nv-item__media' } })
export class NvItemMedia {}

/** Buttons on the right of an NvItem (icon-only buttons, a drag handle) */
@Directive({ selector: 'div[nvItemActions]', host: { class: 'nv-item__actions' } })
export class NvItemActions {}

/** Empty state: an icon, one line on why it is empty, and what to do next (content: a sentence and a button). `<div nvEmpty heading="No bookmarks yet" icon="bookmark">…</div>` */
@Component({
  selector: 'div[nvEmpty]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-empty' },
  template: `@if (icon(); as name) {<span class="nv-empty__icon"><svg [nvIcon]="name"></svg></span>}<p class="nv-empty__title">{{ heading() }}</p><div class="nv-empty__body"><ng-content /></div>`,
})
export class NvEmpty {
  readonly heading = input.required<string>();
  readonly icon = input<IconName>();
}

/**
 * App sidebar: the main navigation column of an app on wide screens (on phones, use NvIconNav variant="bottom").
 * `<nav nvSidebar><a nvSidebarBrand href="/">App</a><div nvSidebarSection label="Library"><li><a nvSidebarLink href="/" icon="bookmark" current>All</a></li></div><div nvSidebarFooter>…</div></nav>`
 */
@Directive({ selector: 'nav[nvSidebar]', host: { class: 'nv-sidebar', '[attr.aria-label]': 'label()' } })
export class NvSidebar {
  readonly label = input(injectMessages().main);
}

/** The app's logo and name at the top of the sidebar */
@Directive({ selector: 'a[nvSidebarBrand]', host: { class: 'nv-sidebar__brand' } })
export class NvSidebarBrand {}

/** A group of `<li><a nvSidebarLink></a></li>`. label is a small heading above them */
@Component({
  selector: 'div[nvSidebarSection]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-sidebar__section' },
  template: `@if (label() != null) {<p class="nv-sidebar__label">{{ label() }}</p>}<ul class="nv-sidebar__links"><ng-content /></ul>`,
})
export class NvSidebarSection {
  readonly label = input<string>();
}

/** A sidebar link. current marks the current page (aria-current="page"). Put an <svg> inside to replace the icon */
@Component({
  selector: 'a[nvSidebarLink]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-sidebar__link', '[attr.aria-current]': 'current() ? "page" : null' },
  template: `<ng-content select="svg">@if (icon(); as name) {<svg [nvIcon]="name"></svg>}</ng-content><ng-content />`,
})
export class NvSidebarLink {
  readonly icon = input<IconName>();
  readonly current = input(false, { transform: booleanAttribute });
}

/** Pinned to the bottom of the sidebar (the account menu and so on) */
@Directive({ selector: 'div[nvSidebarFooter]', host: { class: 'nv-sidebar__footer' } })
export class NvSidebarFooter {}
