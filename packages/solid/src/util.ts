import type { JSX } from '@solidjs/web';

type StyleValue = JSX.HTMLAttributes<HTMLElement>['style'];

/** 部品が付ける CSS 変数と、利用者が渡した style（文字列でもオブジェクトでも）を合わせる */
export function withVars(vars: Record<string, string | number>, style: StyleValue): JSX.CSSProperties | string {
  if (typeof style === 'string') {
    const own = Object.entries(vars)
      .map(([k, v]) => `${k}: ${v}`)
      .join('; ');
    return style ? `${own}; ${style}` : own;
  }
  return { ...vars, ...(style ? style : undefined) } as JSX.CSSProperties;
}

/** 利用者が渡したイベントのハンドラー（関数か [関数, 値]）を呼ぶ */
export function callHandler(handler: unknown, event: Event): void {
  if (typeof handler === 'function') handler(event);
  else if (Array.isArray(handler) && typeof handler[0] === 'function') handler[0](handler[1], event);
}

/** 真偽値を aria の "true" / "false" にする（省いたら属性を付けない） */
export function ariaBool(value: boolean | undefined): 'true' | 'false' | undefined {
  return value === undefined ? undefined : value ? 'true' : 'false';
}
