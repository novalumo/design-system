import { enhance } from '@novalumo/ui-core';

/** 文書全体に動きを付ける。HTML を読み終える前に呼ばれたら、読み終えてから付ける */
export const start = (): void => {
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => enhance(), { once: true });
  else enhance();
};
