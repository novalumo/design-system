import { describe, expect, it } from 'vitest';
import {
  calendarKeyTarget,
  calendarState,
  calendarWeeks,
  alertClass,
  barChartHTML,
  dialogClass,
  gaugeAttrs,
  gaugeHTML,
  gaugePercent,
  heatmapHTML,
  heatmapLevel,
  itemListClass,
  nameInitial,
  progressClass,
  toastClass,
  toastGroupClass,
  alertRole,
  buttonClass,
  cardClass,
  dotClass,
  nextTabIndex,
  paginationItems,
  paginationSteps,
  messages,
  slideClass,
  slideColumnsClass,
  slideLevel,
  slidePageText,
  stepState,
  treeHTML,
} from '../src/index.ts';

describe('クラス名', () => {
  it('ボタンは既定（primary・md）ならクラスを足さない', () => {
    expect(buttonClass()).toBe('nv-button');
    expect(buttonClass({ variant: 'primary', size: 'md' })).toBe('nv-button');
    expect(buttonClass({ variant: 'tint', size: 'lg', block: true })).toBe('nv-button nv-button--tint nv-button--lg nv-button--block');
    expect(buttonClass({ variant: 'outline', iconOnly: true })).toBe('nv-button nv-button--outline nv-button--icon');
  });
  it('色面・点・アラート', () => {
    expect(cardClass()).toBe('nv-card');
    expect(cardClass('mint')).toBe('nv-card nv-card--mint');
    expect(dotClass('warning')).toBe('nv-dot nv-dot--warning');
    expect(alertClass()).toBe('nv-alert');
    expect(alertClass('danger')).toBe('nv-alert nv-alert--danger');
    expect(alertRole('danger')).toBe('alert');
    expect(alertRole('success')).toBe('status');
  });
});

describe('Slides', () => {
  it('adds no class for the content layout and the canvas background', () => {
    expect(slideClass()).toBe('nv-slide');
    expect(slideClass({ layout: 'content', tone: '' })).toBe('nv-slide');
    expect(slideClass({ layout: 'cover', tone: 'brand', decor: true })).toBe('nv-slide nv-slide--cover nv-slide--brand nv-slide--decor');
  });
  it('makes the cover the only h1', () => {
    expect(slideLevel('cover')).toBe(1);
    expect(slideLevel('section')).toBe(2);
    expect(slideLevel()).toBe(2);
  });
  it('names the column ratios', () => {
    expect(slideColumnsClass()).toBe('nv-slide__columns');
    expect(slideColumnsClass('2:1')).toBe('nv-slide__columns nv-slide__columns--2-1');
  });
  it('writes the slide number with and without a total', () => {
    expect(slidePageText(3, 12)).toBe('3 / 12');
    expect(slidePageText(3)).toBe('3');
    expect(messages.en.slide(3, 12)).toBe('Slide 3 of 12');
    expect(messages.ja.slide(3, 12)).toBe('12 枚中 3 枚目');
    expect(messages.ja.slide(3)).toBe('3 枚目');
  });
});

describe('ページ送り', () => {
  const view = (c: number, t: number) =>
    paginationItems(c, t)
      .map((i) => (i.type === 'gap' ? '…' : i.current ? `[${i.page}]` : String(i.page)))
      .join(' ');
  it('間を「…」にまとめる', () => {
    expect(view(1, 12)).toBe('[1] 2 … 12');
    expect(view(6, 12)).toBe('1 … 5 [6] 7 … 12');
    expect(view(12, 12)).toBe('1 … 11 [12]');
  });
  it('1 つだけ抜けるときは「…」ではなく番号を出す', () => {
    expect(view(4, 12)).toBe('1 2 3 [4] 5 … 12');
  });
  it('範囲外のページは端に寄せる', () => {
    expect(view(99, 3)).toBe('1 2 [3]');
    expect(paginationItems(1, 0)).toEqual([]);
  });
  it('前へ・次へは端で null', () => {
    expect(paginationSteps(1, 3)).toEqual({ prev: null, next: 2 });
    expect(paginationSteps(2, 3)).toEqual({ prev: 1, next: 3 });
    expect(paginationSteps(99, 3)).toEqual({ prev: 2, next: null });
    expect(paginationSteps(1, 1)).toEqual({ prev: null, next: null });
    expect(paginationSteps(1, 0)).toEqual({ prev: null, next: null });
  });
});

describe('手順とタブ', () => {
  it('手順の状態', () => {
    expect([0, 1, 2, 3].map((i) => stepState(i, 3))).toEqual(['done', 'done', 'current', 'upcoming']);
  });
  it('タブのキー操作は端で回り込む', () => {
    expect(nextTabIndex('ArrowRight', 2, 3)).toBe(0);
    expect(nextTabIndex('ArrowLeft', 0, 3)).toBe(2);
    expect(nextTabIndex('End', 0, 3)).toBe(2);
    expect(nextTabIndex('Enter', 0, 3)).toBeNull();
  });
});

describe('カレンダーの日付', () => {
  it('月の週を日曜始まりで並べ、月の外は null にする', () => {
    const weeks = calendarWeeks('2026-12-01');
    expect(weeks[0]).toEqual([null, null, '2026-12-01', '2026-12-02', '2026-12-03', '2026-12-04', '2026-12-05']);
    expect(weeks.at(-1)).toEqual(['2026-12-27', '2026-12-28', '2026-12-29', '2026-12-30', '2026-12-31', null, null]);
  });

  it('キー操作の移る先。月末をまたぐ・月を送るときは日を丸める', () => {
    expect(calendarKeyTarget('2026-12-31', 'ArrowRight')).toBe('2027-01-01');
    expect(calendarKeyTarget('2026-12-19', 'ArrowUp')).toBe('2026-12-12');
    expect(calendarKeyTarget('2026-12-19', 'Home')).toBe('2026-12-13');
    expect(calendarKeyTarget('2026-12-19', 'End')).toBe('2026-12-19');
    expect(calendarKeyTarget('2027-01-31', 'PageDown')).toBe('2027-02-28');
    expect(calendarKeyTarget('2026-12-19', 'PageUp', true)).toBe('2025-12-19');
    expect(calendarKeyTarget('2026-12-19', 'Enter')).toBeNull();
  });

  it('Tab で入る日は、選んだ日 → 今日 → 選べる最初の日', () => {
    expect(calendarState({ id: 'c', value: '2026-12-05', today: '2026-12-19' }).focus).toBe('2026-12-05');
    expect(calendarState({ id: 'c', today: '2026-12-19' }).focus).toBe('2026-12-19');
    expect(calendarState({ id: 'c', month: '2027-01', today: '2026-12-19', min: '2027-01-04' }).focus).toBe('2027-01-04');
  });
});

describe('ツリーの HTML', () => {
  const items = [
    { label: 'a', children: [{ label: 'a1', value: 'a1' }] },
    { label: '<b>', value: 'b"' },
  ];

  it('ラベルと値をエスケープする', () => {
    const html = treeHTML(items);
    expect(html).toContain('<span class="nv-tree__label">&lt;b&gt;</span>');
    expect(html).toContain('data-value="b&quot;"');
  });

  it('選んだ項目の上の段を開き、Tab で入る項目をそこにする。選んでいなければ一番上', () => {
    const picked = treeHTML(items, 'a1');
    expect(picked).toMatch(/aria-expanded="true"/);
    expect(picked).toMatch(/tabindex="0" aria-selected="true" data-value="a1"/);
    const none = treeHTML(items);
    expect(none).toMatch(/^<div role="treeitem" class="nv-tree__item" tabindex="0" aria-expanded="false">/);
    expect(none.match(/tabindex="0"/g)).toHaveLength(1);
  });
});

describe('Classes for apps', () => {
  it('adds no class for the defaults', () => {
    expect(itemListClass()).toBe('nv-items');
    expect(progressClass()).toBe('nv-progress');
    expect(dialogClass()).toBe('nv-dialog nv-glass');
    expect(toastClass()).toBe('nv-toast nv-glass');
    expect(toastGroupClass()).toBe('nv-toasts');
  });
  it('names variants, tones and sizes', () => {
    expect(itemListClass({ variant: 'cards', ordered: true })).toBe('nv-items nv-items--cards nv-items--ranked');
    expect(progressClass({ tone: 'danger', size: 'lg', indeterminate: true })).toBe(
      'nv-progress nv-progress--danger nv-progress--lg nv-progress--indeterminate',
    );
    expect(dialogClass({ glass: false, full: true })).toBe('nv-dialog nv-dialog--full');
    expect(toastGroupClass('top-end')).toBe('nv-toasts nv-toasts--top-end');
  });
});

describe('Letters for an avatar', () => {
  it('takes the first letter, counting surrogate pairs as one', () => {
    expect(nameInitial(' noba')).toBe('N');
    expect(nameInitial('山田 花子')).toBe('山');
    expect(nameInitial('𠮷野')).toBe('𠮷');
    expect(nameInitial()).toBe('');
  });
});

describe('Charts', () => {
  it('gives 0 only to nothing and 4 only once the goal is reached', () => {
    expect([0, 1, 2, 3, 4, 5, 9].map((v) => heatmapLevel(v, 5))).toEqual([0, 1, 2, 2, 3, 4, 4]);
    expect(heatmapLevel(0, 0)).toBe(0);
  });
  it('escapes text', () => {
    expect(heatmapHTML([{ label: '"<b>', level: 1 }])).toContain('title="&quot;&lt;b&gt;"');
    expect(barChartHTML([{ label: '<b>', value: 1 }])).toContain('&lt;b&gt;');
    expect(gaugeHTML({ label: '<b>', value: 1 })).toContain('&lt;b&gt;');
  });
  it('scales bars to the largest value, or to max', () => {
    const items = [
      { label: 'a', value: 50 },
      { label: 'b', value: 200 },
    ];
    expect(barChartHTML(items)).toContain('--value: 25"');
    expect(barChartHTML(items, 100)).toContain('--value: 100"');
    expect(barChartHTML([{ label: 'a', value: 0 }])).toContain('--value: 0"');
  });
  it('keeps the gauge within its limits but says the real figure', () => {
    expect(gaugePercent(30, 40)).toBe(75);
    expect(gaugePercent(60, 40)).toBe(100);
    expect(gaugePercent(1, 0)).toBe(0);
    expect(gaugeAttrs({ label: 'Sitting', value: 60, max: 40 })).toMatchObject({ 'aria-valuenow': 40, 'aria-valuetext': '60' });
  });
});
