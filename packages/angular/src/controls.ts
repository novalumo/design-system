import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  ElementRef,
  HostAttributeToken,
  Renderer2,
  ViewEncapsulation,
  afterNextRender,
  booleanAttribute,
  computed,
  inject,
  effect,
  untracked,
  input,
  model,
  numberAttribute,
} from '@angular/core';
import {
  barChartHTML,
  bindCalendar,
  bindToolbar,
  bindTree,
  calendarHTML,
  setTreeValue,
  treeHTML,
  type TreeNode,
  bindTooltip,
  clampPercent,
  gaugeAttrs,
  gaugeClass,
  gaugeHTML,
  gaugePercent,
  heatmapHTML,
  progressClass,
  type BarItem,
  type GaugeTone,
  type HeatmapItem,
  type ProgressSize,
  type ProgressTone,
  sliderPercent,
  syncSlider,
  type IconName,
} from '@novalumo/ui-core';
import { NvIcon } from './icon.ts';
import { injectMessages } from './locale.ts';

/** Toolbar: a strip of action buttons. `<div nvToolbar label="Format"><button nvButton variant="ghost">…</button><div nvToolbarSeparator></div></div>`. Left, right, Home and End move inside */
@Directive({ selector: 'div[nvToolbar]', host: { role: 'toolbar', class: 'nv-toolbar', '[attr.aria-label]': 'label()' } })
export class NvToolbar {
  readonly label = input.required<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindToolbar(el)));
  }
}

/** Toolbar separator */
@Directive({ selector: 'div[nvToolbarSeparator]', host: { role: 'separator', 'aria-orientation': 'vertical', class: 'nv-toolbar__sep' } })
export class NvToolbarSeparator {}

/**
 * Tree: pick one item from a nested list. `<div nvTree label="Files" [items]="items" [(value)]="path"></div>`.
 * Up and Down move, Right opens, Left closes. Items with children only toggle. core draws the contents, and a changed value is synced without redrawing
 */
@Directive({
  selector: 'div[nvTree]',
  host: {
    role: 'tree',
    class: 'nv-tree',
    '[attr.aria-label]': 'label()',
    '[attr.data-nv-value]': 'value() ?? null',
    '(nv-change)': 'value.set($any($event).detail.value)',
  },
})
export class NvTree {
  readonly items = input.required<TreeNode[]>();
  readonly label = input.required<string>();
  /** value of the chosen item */
  readonly value = model<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // To keep expansion state, redraw only when items change. The template's [innerHTML] sanitizer drops attributes, so Renderer sets it
    effect(() => {
      const items = this.items();
      renderer.setProperty(el, 'innerHTML', treeHTML(items, untracked(this.value)));
    });
    effect(() => setTreeValue(el, this.value()));
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindTree(el)));
  }
}

/** Filter chip (a toggle button). selected sets aria-pressed */
@Directive({
  selector: 'button[nvChip]',
  host: { type: 'button', class: 'nv-chip', '[attr.aria-pressed]': 'selected() === undefined ? null : selected() ? "true" : "false"' },
})
export class NvChip {
  readonly selected = input<boolean | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : booleanAttribute(v)),
  });
}

/** A group of chips */
@Directive({ selector: 'div[nvChipGroup]', host: { role: 'group', class: 'nv-chips', '[attr.aria-label]': 'label()' } })
export class NvChipGroup {
  readonly label = input.required<string>();
}

/** Progress bar. Without value (0–100), a moving band */
@Directive({
  selector: 'div[nvProgress]',
  host: {
    role: 'progressbar',
    '[class]': 'cls()',
    '[attr.aria-label]': 'label()',
    '[attr.aria-valuemin]': 'v() === null ? null : 0',
    '[attr.aria-valuemax]': 'v() === null ? null : 100',
    '[attr.aria-valuenow]': 'v()',
    '[style.--value]': 'v()',
  },
})
export class NvProgress {
  readonly value = input<number | undefined, unknown>(undefined, {
    transform: (v: unknown) => (v == null ? undefined : numberAttribute(v)),
  });
  readonly label = input.required<string>();
  protected readonly v = computed(() => {
    const value = this.value();
    return value === undefined ? null : clampPercent(value);
  });
  /** State colour. Say the state in label or in text next to the bar too */
  readonly tone = input<ProgressTone>();
  readonly size = input<ProgressSize>();
  protected readonly cls = computed(() => progressClass({ tone: this.tone(), size: this.size(), indeterminate: this.v() === null }));
}

/** Draws HTML built by core into the element. The template's [innerHTML] sanitizer drops style and data- attributes, so Renderer sets it */
const drawHTML = (html: () => string) => {
  const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
  const renderer = inject(Renderer2);
  effect(() => renderer.setProperty(el, 'innerHTML', html()));
};

/** Heatmap: how much there was on each day, darker with more. `<div nvHeatmap label="December" [items]="days" [columns]="weekdays"></div>`. core draws the contents */
@Directive({
  selector: 'div[nvHeatmap]',
  host: { role: 'group', class: 'nv-heatmap', '[attr.aria-label]': 'label()', '[style.--_cols]': 'columns()?.length || 7' },
})
export class NvHeatmap {
  /** One square each, in reading order. level is 0–4 (heatmapLevel works it out from a goal) */
  readonly items = input.required<HeatmapItem[]>();
  readonly label = input.required<string>();
  /** Headings above the squares (weekdays). Their number sets the number of columns, 7 by default */
  readonly columns = input<string[]>();

  constructor() {
    drawHTML(() => heatmapHTML(this.items(), this.columns()));
  }
}

/** Bar chart for a few figures side by side, with every figure written above its bar. `<ul nvBarChart label="Sales" [items]="months"></ul>`. core draws the contents */
@Directive({ selector: 'ul[nvBarChart]', host: { class: 'nv-bars', '[attr.aria-label]': 'label()' } })
export class NvBarChart {
  readonly items = input.required<BarItem[]>();
  readonly label = input.required<string>();
  /** The value of a full bar. Without it, the largest value is */
  readonly max = input<number>();

  constructor() {
    drawHTML(() => barChartHTML(this.items(), this.max()));
  }
}

/** Gauge: a surface that fills up towards a limit (time spent, storage used). `<div nvGauge label="Sitting" [value]="42" [max]="60" text="42 min"></div>`. core draws the contents */
@Directive({
  selector: 'div[nvGauge]',
  host: {
    '[class]': 'cls()',
    '[style.--value]': 'percent()',
    '[attr.role]': 'attrs().role',
    '[attr.aria-label]': 'attrs()["aria-label"]',
    '[attr.aria-valuemin]': 'attrs()["aria-valuemin"]',
    '[attr.aria-valuemax]': 'attrs()["aria-valuemax"]',
    '[attr.aria-valuenow]': 'attrs()["aria-valuenow"]',
    '[attr.aria-valuetext]': 'attrs()["aria-valuetext"]',
  },
})
export class NvGauge {
  readonly value = input.required({ transform: numberAttribute });
  /** The limit. Defaults to 100 */
  readonly max = input(100, { transform: numberAttribute });
  readonly label = input.required<string>();
  /** The large figure. Defaults to the value */
  readonly text = input<string>();
  /** A small note after the figure (“/ 50:00”) */
  readonly note = input<string>();
  readonly tone = input<GaugeTone>();
  private readonly options = computed(() => ({
    value: this.value(),
    max: this.max(),
    label: this.label(),
    text: this.text(),
    note: this.note(),
  }));
  protected readonly attrs = computed(() => gaugeAttrs(this.options()));
  protected readonly percent = computed(() => gaugePercent(this.value(), this.max()));
  protected readonly cls = computed(() => gaugeClass(this.tone()));

  constructor() {
    drawHTML(() => gaugeHTML(this.options()));
  }
}

/** Spinner (loading) */
@Component({
  selector: 'span[nvSpinner]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'status', class: 'nv-spinner' },
  template: `<span class="nv-visually-hidden">{{ label() }}</span>`,
})
export class NvSpinner {
  readonly label = input(injectMessages().loading);
}

/** Slider. `<input type="range" nvSlider min="0" max="100" value="30" aria-label="Volume">`. Keeps the fill in step with the value */
@Directive({
  selector: 'input[type=range][nvSlider]',
  host: { class: 'nv-slider', '[style.--_pct]': 'pct()', '(input)': 'sync()' },
})
export class NvSlider {
  readonly value = input(50, { transform: numberAttribute });
  readonly min = input(0, { transform: numberAttribute });
  readonly max = input(100, { transform: numberAttribute });
  private readonly el = inject<ElementRef<HTMLInputElement>>(ElementRef).nativeElement;
  protected readonly pct = computed(() => `${sliderPercent(this.value(), this.min(), this.max())}%`);

  protected sync(): void {
    syncSlider(this.el);
  }
}

/** Tooltip. `<span nvTooltip tipId="tip" text="Copy"><button aria-describedby="tip">`. Esc hides it */
@Component({
  selector: 'span[nvTooltip]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-tooltip' },
  template: `<ng-content /><span role="tooltip" [id]="tipId()" class="nv-tooltip__bubble">{{ text() }}</span>`,
})
export class NvTooltip {
  /** id of the bubble. Pass the same value to the inner button's aria-describedby */
  readonly tipId = input.required<string>();
  readonly text = input.required<string>();

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindTooltip(el)));
  }
}

/** Divider. `<hr nvDivider>`, or `<div nvDivider>or</div>` for text in the middle */
@Component({
  selector: 'hr[nvDivider], div[nvDivider]',
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[attr.role]': 'labelled ? "separator" : null', '[class.nv-divider]': 'true', '[class.nv-divider--label]': 'labelled' },
  template: `@if (labelled) {<span><ng-content /></span>}`,
})
export class NvDivider {
  protected readonly labelled = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'div';
}

/** FAB (the most important action on the screen). extended shows the text too */
@Component({
  selector: 'button[nvFab], a[nvFab]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    '[class.nv-fab]': 'true',
    '[class.nv-fab--extended]': 'extended()',
    '[attr.type]': 'isButton ? "button" : null',
    '[attr.aria-label]': 'extended() ? null : label()',
  },
  template: `<ng-content select="svg"><svg [nvIcon]="icon()"></svg></ng-content>@if (extended()) {<span>{{ label() }}</span>}`,
})
export class NvFab {
  readonly label = input.required<string>();
  readonly icon = input<IconName>('plus');
  readonly extended = input(false, { transform: booleanAttribute });
  protected readonly isButton = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement.tagName.toLowerCase() === 'button';
}

/** Search field (with a magnifier). `<div nvSearch><input type="search" nvInput aria-label="Search articles"></div>` */
@Component({
  selector: 'div[nvSearch]',
  imports: [NvIcon],
  encapsulation: ViewEncapsulation.None,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'nv-search' },
  template: `<svg nvIcon="search"></svg><ng-content />`,
})
export class NvSearch {}

let calendarId = 0;

/**
 * Calendar: pick a day from a month grid. `<div nvCalendar [(value)]="date"></div>`.
 * The contents are HTML built by core, which also redraws them when the month changes
 */
@Directive({
  selector: 'div[nvCalendar]',
  host: {
    class: 'nv-calendar',
    role: 'group',
    '[attr.id]': 'cid',
    '[attr.aria-label]': 'label()',
    '[attr.data-nv-value]': 'value() ?? null',
    '[attr.data-nv-month]': 'month() ?? null',
    '[attr.data-nv-min]': 'min() ?? null',
    '[attr.data-nv-max]': 'max() ?? null',
    '[attr.data-nv-today]': 'today() ?? null',
    '[attr.data-nv-prev-label]': 'prevLabel() ?? null',
    '[attr.data-nv-next-label]': 'nextLabel() ?? null',
    '[attr.data-nv-locale]': 'locale',
    '(nv-change)': 'value.set($any($event).detail.value)',
  },
})
export class NvCalendar {
  /** The chosen day (YYYY-MM-DD) */
  readonly value = model<string>();
  /** The first month to show (YYYY-MM) */
  readonly month = input<string>();
  readonly min = input<string>();
  readonly max = input<string>();
  /** Today (YYYY-MM-DD). Defaults to the device's today */
  readonly today = input<string>();
  readonly label = input(injectMessages().date);
  protected readonly locale = injectMessages().locale;
  readonly prevLabel = input<string>();
  readonly nextLabel = input<string>();
  protected readonly cid = inject(new HostAttributeToken('id'), { optional: true }) ?? `nv-calendar-${++calendarId}`;

  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const renderer = inject(Renderer2);
    // The contents are HTML built only from dates and the labels passed in. The template's [innerHTML] sanitizer drops data- attributes, so Renderer sets it
    effect(() => {
      const html = calendarHTML({
        id: this.cid,
        value: this.value(),
        month: this.month(),
        min: this.min(),
        max: this.max(),
        today: this.today(),
        prevLabel: this.prevLabel(),
        nextLabel: this.nextLabel(),
        locale: this.locale,
      });
      renderer.setProperty(el, 'innerHTML', html);
    });
    const destroyRef = inject(DestroyRef);
    afterNextRender(() => destroyRef.onDestroy(bindCalendar(el)));
  }
}
