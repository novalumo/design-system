import {
  ChangeDetectionStrategy,
  Component,
  Directive,
  ViewEncapsulation,
  ElementRef,
  booleanAttribute,
  computed,
  inject,
  input,
  output,
} from '@angular/core';
import { itemClass, itemListClass, sidebarClass, type IconName, type ItemListVariant } from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

/** Item list: rows of things a person keeps (bookmarks, files), does (tasks) or ranks (`<ol nvItemList>` numbers the rows). Holds `<li nvItem>`. For links to pages, use NvList */
@Directive({ selector: 'ul[nvItemList], ol[nvItemList]', host: { '[class]': 'cls()' } })
export class NvItemList {
  /** rows (the default) or cards, each row on its own surface */
  readonly variant = input<ItemListVariant>();
  private readonly ordered = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'ol';
  protected readonly cls = computed(() => itemListClass({ variant: this.variant(), ordered: this.ordered }));
}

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
 * nvItemMedia goes on the left, nvItemActions on the right, and other content under the title and meta.
 * link makes the whole row open it, and pressable with (press) makes it a button
 */
@Component({
  selector: 'li[nvItem]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class]': 'cls()', '[attr.aria-current]': 'current() ? "true" : null' },
  template: `@if (done()) {<span class="nv-item__media"><svg nvIcon="check"></svg></span>} @else {<ng-content select="[nvItemMedia]" />}<div class="nv-item__body"><p class="nv-item__title">@if (link() != null) {<a class="nv-item__link" [attr.href]="link()">{{ heading() }}@if (done()) {<span class="nv-visually-hidden">{{ doneLabel() }}</span>}</a>} @else if (pressable()) {<button type="button" class="nv-item__link" [disabled]="disabled()" (click)="press.emit()">{{ heading() }}@if (done()) {<span class="nv-visually-hidden">{{ doneLabel() }}</span>}</button>} @else {{{ heading() }}@if (done()) {<span class="nv-visually-hidden">{{ doneLabel() }}</span>}}</p>@if (meta() != null) {<p class="nv-meta">{{ meta() }}</p>}<ng-content /></div>@if (value() != null) {<span class="nv-item__value">{{ value() }}</span>}<ng-content select="[nvItemActions]" />`,
})
export class NvItem {
  readonly heading = input.required<string>();
  /** Makes the whole row open this link (the actions stay pressable) */
  readonly link = input<string>();
  /** Makes the whole row a button that emits press */
  readonly pressable = input(false, { transform: booleanAttribute });
  /** With pressable, the row can't be pressed */
  readonly disabled = input(false, { transform: booleanAttribute });
  readonly press = output<void>();
  /** Finished: a check takes the place of nvItemMedia */
  readonly done = input(false, { transform: booleanAttribute });
  /** Text after the title that tells screen readers it is finished */
  readonly doneLabel = input(injectMessages().done);
  /** The reader's own row, or the one being shown (aria-current) */
  readonly current = input(false, { transform: booleanAttribute });
  /** The figure on the right (points, a count) */
  readonly value = input<string | number>();
  /** Source, date and so on, under the title */
  readonly meta = input<string>();
  protected readonly cls = computed(() => itemClass(this.done()));
}

/** A thumbnail or icon on the left of an NvItem (an <img> or <svg nvIcon>) */
@Directive({ selector: 'span[nvItemMedia]', host: { class: 'nv-item__media' } })
export class NvItemMedia {}

/** Buttons on the right of an NvItem (icon-only buttons, a drag handle) */
@Directive({ selector: 'div[nvItemActions]', host: { class: 'nv-item__actions' } })
export class NvItemActions {}

/** Empty state: an icon, one line on why it is empty, and what to do next (content: a sentence and a button). `<div nvEmpty heading="No bookmarks yet" icon="bookmark">…</div>`. `<span nvEmptyIcon>` inside replaces the icon */
@Component({
  selector: 'div[nvEmpty]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-empty' },
  template: `<ng-content select="[nvEmptyIcon]">@if (icon(); as name) {<span class="nv-empty__icon" aria-hidden="true"><svg [nvIcon]="name"></svg></span>}</ng-content><p class="nv-empty__title">{{ heading() }}</p><div class="nv-empty__body"><ng-content /></div>`,
})
export class NvEmpty {
  readonly heading = input.required<string>();
  readonly icon = input<IconName>();
}

/** In place of an NvEmpty's icon */
@Directive({ selector: 'span[nvEmptyIcon]', host: { class: 'nv-empty__icon', 'aria-hidden': 'true' } })
export class NvEmptyIcon {}

/**
 * App sidebar: the main navigation column of an app on wide screens (on phones, use fixed or NvIconNav variant="bottom").
 * `<nav nvSidebar><a nvSidebarBrand href="/">App</a><div nvSidebarSection label="Library"><li><a nvSidebarLink href="/" icon="bookmark" current>All</a></li></div><div nvSidebarFooter>…</div></nav>`
 */
@Directive({ selector: 'nav[nvSidebar]', host: { '[class]': 'cls()', '[attr.aria-label]': 'label()' } })
export class NvSidebar {
  readonly label = input(injectMessages().main);
  /** Stays at the left edge of the screen; on narrow screens it becomes a band at the top */
  readonly fixed = input(false, { transform: booleanAttribute });
  protected readonly cls = computed(() => sidebarClass(this.fixed()));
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
