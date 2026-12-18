import type { HTMLAttributes } from 'svelte/elements';
import { type ArrowVariant, type CardTone } from '@novalumo/ui-core';
type Props = HTMLAttributes<HTMLElement> & {
    tone?: CardTone;
    /** 外側の要素。既定は article */
    as?: 'article' | 'section' | 'div' | 'li';
    /** 右下に丸い矢印を出す（カード全体をリンクにするとき） */
    arrow?: boolean | ArrowVariant;
};
declare const Card: import("svelte").Component<Props, {}, "">;
type Card = ReturnType<typeof Card>;
export default Card;
