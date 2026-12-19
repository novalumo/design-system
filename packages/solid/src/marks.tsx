import type { JSX } from '@solidjs/web';
import { omit } from 'solid-js';
import { avatarClass, clampPercent, countClass, cx, dotClass, type AvatarTone, type DotTone } from '@novalumo/ui-core';
import { withVars } from './util.ts';
import { useMessages } from './locale.tsx';

export type DotProps = { tone?: DotTone; class?: string };

/** 点。色は必ず隣の文字と一緒に使う */
export function Dot(props: DotProps) {
  return <span class={cx(dotClass(props.tone ?? ''), props.class)} aria-hidden="true" />;
}

export type TagProps = { tone?: DotTone } & (
  | (JSX.HTMLAttributes<HTMLSpanElement> & { href?: undefined })
  | (JSX.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string })
);

/** タグ: 点 + ことば。分類と状態はこれだけで示す。href を渡すとリンク（タグの一覧へ）になる */
export function Tag(props: TagProps) {
  const rest = omit(props, 'tone', 'class', 'children');
  if (typeof props.href === 'string') {
    return (
      <a class={cx('nv-tag', props.class as string)} {...(rest as JSX.AnchorHTMLAttributes<HTMLAnchorElement>)}>
        <Dot tone={props.tone} />
        {props.children}
      </a>
    );
  }
  return (
    <span class={cx('nv-tag', props.class as string)} {...(rest as JSX.HTMLAttributes<HTMLSpanElement>)}>
      <Dot tone={props.tone} />
      {props.children}
    </span>
  );
}

export type CountProps = JSX.HTMLAttributes<HTMLSpanElement> & { brand?: boolean };

/** 件数や NEW の小さな塗り。分類には使わない */
export function Count(props: CountProps) {
  const rest = omit(props, 'brand', 'class');
  return <span class={cx(countClass(props.brand ?? false), props.class as string)} {...rest} />;
}

export type AvatarProps = JSX.HTMLAttributes<HTMLSpanElement> & {
  tone?: AvatarTone;
  /** 直径（px） */
  size?: number;
  src?: string;
  /** 画像の代替テキスト、または頭文字だけのときの名前 */
  name?: string;
};

/** 丸いアバター。画像がなければ頭文字を出す */
export function Avatar(props: AvatarProps) {
  const rest = omit(props, 'tone', 'size', 'src', 'name', 'class', 'style', 'children');
  const named = () => (!props.src && props.name ? { role: 'img' as const, 'aria-label': props.name } : {});
  return (
    <span
      class={cx(avatarClass(props.tone ?? ''), props.class as string)}
      style={props.size ? withVars({ '--_size': `${props.size}px` }, props.style) : props.style}
      {...named()}
      {...rest}
    >
      {props.src ? <img src={props.src} alt={props.name ?? ''} /> : props.children}
    </span>
  );
}

/** アバターを重ねて並べる */
export function AvatarGroup(props: JSX.HTMLAttributes<HTMLSpanElement>) {
  const rest = omit(props, 'class');
  return <span class={cx('nv-avatars', props.class as string)} {...rest} />;
}

export type RingProps = Omit<JSX.HTMLAttributes<HTMLSpanElement>, 'children'> & {
  /** 0〜100 */
  value: number;
  /** 読み上げ用の説明。省略すると「72 パーセント」 */
  label?: string;
  /** 中に出す文字。省略すると「72%」 */
  children?: JSX.Element;
};

/** 進み具合の輪。数値は中の文字でも示す */
export function Ring(props: RingProps) {
  const t = useMessages();
  const rest = omit(props, 'value', 'label', 'class', 'style', 'children');
  const v = () => clampPercent(props.value);
  return (
    <span
      class={cx('nv-ring', props.class as string)}
      style={withVars({ '--value': v() }, props.style)}
      role="img"
      aria-label={props.label ?? t.percent(v())}
      {...rest}
    >
      {props.children ?? `${v()}%`}
    </span>
  );
}

export type StatProps = Omit<JSX.HTMLAttributes<HTMLDivElement>, 'children'> & {
  value: JSX.Element;
  unit?: JSX.Element;
  label: JSX.Element;
};

/** 大きな数字と単位、下にラベル */
export function Stat(props: StatProps) {
  const rest = omit(props, 'value', 'unit', 'label', 'class');
  return (
    <div class={cx('nv-stat', props.class as string)} {...rest}>
      <span class="nv-stat__value">
        {props.value}
        {props.unit != null && <small>{props.unit}</small>}
      </span>
      <span class="nv-stat__label">{props.label}</span>
    </div>
  );
}
