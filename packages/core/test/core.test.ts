import { describe, expect, it } from 'vitest';
import {
  alertClass,
  alertRole,
  buttonClass,
  cardClass,
  dotClass,
  nextTabIndex,
  paginationItems,
  paginationSteps,
  stepState,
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
