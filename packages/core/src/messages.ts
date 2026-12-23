/**
 * Default text that components render when no label is passed.
 * English is the default; pass `locale` (or set it once with each framework's provider) to switch.
 */
export type Locale = 'en' | 'ja';

export type Messages = {
  required: string;
  loading: string;
  date: string;
  main: string;
  footer: string;
  breadcrumb: string;
  social: string;
  pagination: string;
  prevPage: string;
  nextPage: string;
  page: (page: number) => string;
  percent: (value: number) => string;
  close: string;
  /** Added to a finished row for screen readers */
  done: string;
  /** Name of the area where toasts stack */
  notifications: string;
  more: string;
  showPassword: string;
  decrement: string;
  increment: string;
  suggestions: string;
  carousel: string;
  prev: string;
  next: string;
  commands: string;
  searchCommands: string;
  noResults: string;
  prevMonth: string;
  nextMonth: string;
  /** Sunday first */
  weekdays: readonly string[];
  /** Full weekday names for `abbr`, Sunday first */
  weekdaysLong: readonly string[];
  monthTitle: (year: number, month: number) => string;
  /** The slide number read out by screen readers */
  slide: (page: number, total?: number) => string;
  /** Name of a tag's remove button. {tag} is replaced with the tag */
  removeTag: string;
  /** Name of a suggested tag's add button. {tag} is replaced with the tag */
  addTag: string;
};

const en: Messages = {
  required: 'Required',
  loading: 'Loading',
  date: 'Date',
  main: 'Main',
  footer: 'Footer',
  breadcrumb: 'Breadcrumb',
  social: 'Social',
  pagination: 'Pagination',
  prevPage: 'Previous page',
  nextPage: 'Next page',
  page: (p) => `Page ${p}`,
  percent: (v) => `${v} percent`,
  close: 'Close',
  done: 'Done',
  notifications: 'Notifications',
  more: 'Details',
  showPassword: 'Show password',
  decrement: 'Decrease',
  increment: 'Increase',
  suggestions: 'Suggestions',
  carousel: 'carousel',
  prev: 'Previous',
  next: 'Next',
  commands: 'Commands',
  searchCommands: 'Search commands',
  noResults: 'No results',
  prevMonth: 'Previous month',
  nextMonth: 'Next month',
  weekdays: ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'],
  weekdaysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  monthTitle: (y, m) =>
    `${['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][m - 1]} ${y}`,
  slide: (p, t) => (t == null ? `Slide ${p}` : `Slide ${p} of ${t}`),
  removeTag: 'Remove {tag}',
  addTag: 'Add {tag}',
};

const ja: Messages = {
  required: '必須',
  loading: '読み込み中',
  date: '日付',
  main: 'メイン',
  footer: 'フッター',
  breadcrumb: 'パンくず',
  social: 'SNS',
  pagination: 'ページ送り',
  prevPage: '前のページ',
  nextPage: '次のページ',
  page: (p) => `${p} ページ`,
  percent: (v) => `${v} パーセント`,
  close: '閉じる',
  done: '完了',
  notifications: '通知',
  more: '詳しく',
  showPassword: 'パスワードを表示',
  decrement: '減らす',
  increment: '増やす',
  suggestions: '候補',
  carousel: 'カルーセル',
  prev: '前へ',
  next: '次へ',
  commands: 'コマンド',
  searchCommands: 'コマンドを検索',
  noResults: '見つかりません',
  prevMonth: '前の月',
  nextMonth: '次の月',
  weekdays: ['日', '月', '火', '水', '木', '金', '土'],
  weekdaysLong: ['日曜日', '月曜日', '火曜日', '水曜日', '木曜日', '金曜日', '土曜日'],
  monthTitle: (y, m) => `${y}年${m}月`,
  slide: (p, t) => (t == null ? `${p} 枚目` : `${t} 枚中 ${p} 枚目`),
  removeTag: '{tag} を削除',
  addTag: '{tag} を追加',
};

export const messages: Readonly<Record<Locale, Messages>> = { en, ja };

export const DEFAULT_LOCALE: Locale = 'en';

/** Accepts a BCP 47 tag such as `ja-JP`; anything that is not Japanese falls back to English */
export const resolveLocale = (locale?: string | null): Locale => (locale?.toLowerCase().startsWith('ja') ? 'ja' : DEFAULT_LOCALE);

export const getMessages = (locale?: string | null): Messages => messages[resolveLocale(locale)];
