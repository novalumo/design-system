/** クラス名をつなぐ。偽の値は飛ばす */
export const cx = (...names: Array<string | false | null | undefined>): string => names.filter(Boolean).join(' ');
