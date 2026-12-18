import type { HTMLAttributes } from 'svelte/elements';
import { type AvatarTone } from '@novalumo/ui-core';
type Props = HTMLAttributes<HTMLSpanElement> & {
    tone?: AvatarTone;
    /** 直径（px） */
    size?: number;
    src?: string;
    /** 画像の代替テキスト、または頭文字だけのときの名前 */
    name?: string;
};
declare const Avatar: import("svelte").Component<Props, {}, "">;
type Avatar = ReturnType<typeof Avatar>;
export default Avatar;
