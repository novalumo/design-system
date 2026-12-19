import { enhance } from '@novalumo/ui-core';

/** Adds behaviour to the whole document. Called before the HTML has loaded, it waits until it has */
export const start = (): void => {
  if (typeof document === 'undefined') return;
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => enhance(), { once: true });
  else enhance();
};
