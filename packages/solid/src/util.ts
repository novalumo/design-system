import type { JSX } from '@solidjs/web';

type StyleValue = JSX.HTMLAttributes<HTMLElement>['style'];

/** Merges the component's CSS variables with the user's style (string or object) */
export function withVars(vars: Record<string, string | number>, style: StyleValue): JSX.CSSProperties | string {
  if (typeof style === 'string') {
    const own = Object.entries(vars)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ');
    return style ? `${own}; ${style}` : own;
  }
  return { ...vars, ...(style ? style : undefined) } as JSX.CSSProperties;
}

/** Calls an event handler passed by the user (a function or [function, value]) */
export function callHandler(handler: unknown, event: Event): void {
  if (typeof handler === 'function') handler(event);
  else if (Array.isArray(handler) && typeof handler[0] === 'function') handler[0](handler[1], event);
}

/** Turns a boolean into aria's "true" / "false" (no attribute when omitted) */
export function ariaBool(value: boolean | undefined): 'true' | 'false' | undefined {
  return value === undefined ? undefined : value ? 'true' : 'false';
}
