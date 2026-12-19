/**
 * カレンダー（月の表から日付を選ぶ）。中身の HTML は core が作り、どのフレームワークも同じものを外側の要素に入れる。
 * 月を送ったときの描き直しも core の bindCalendar が行う（フレームワークは外側の要素だけを持つ）
 */
import { getMessages } from './messages.ts';
import { iconPaths } from './icons.ts';

export type CalendarOptions = {
  /** 表の見出しなどの id の頭 */
  id: string;
  /** 選んでいる日（YYYY-MM-DD） */
  value?: string | null;
  /** 出す月（YYYY-MM）。省くと value の月、なければ today の月 */
  month?: string | null;
  /** 選べる最初の日・最後の日（YYYY-MM-DD） */
  min?: string | null;
  max?: string | null;
  /** 今日（YYYY-MM-DD）。省くと端末の今日 */
  today?: string | null;
  prevLabel?: string;
  nextLabel?: string;
  /** Language of the month title, weekdays and default button names (`en` by default) */
  locale?: string | null;
};

const pad = (n: number) => String(n).padStart(2, '0');

/** Date をその土地の日付の YYYY-MM-DD にする */
export const toISODate = (d: Date): string => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/** YYYY-MM-DD（または YYYY-MM）を、その土地の 0 時の Date にする。読めなければ null */
export const parseISODate = (s: string | null | undefined): Date | null => {
  const m = /^(\d{4})-(\d{2})(?:-(\d{2}))?$/.exec(s ?? '');
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, m[3] ? Number(m[3]) : 1);
  return Number.isNaN(d.getTime()) ? null : d;
};

export const addDays = (iso: string, days: number): string => {
  const d = parseISODate(iso)!;
  d.setDate(d.getDate() + days);
  return toISODate(d);
};

/** 月を足す。日は月末を越えないよう丸める（1/31 の 1 か月後は 2/28） */
export const addMonths = (iso: string, months: number): string => {
  const d = parseISODate(iso)!;
  const day = d.getDate();
  d.setDate(1);
  d.setMonth(d.getMonth() + months);
  const last = new Date(d.getFullYear(), d.getMonth() + 1, 0).getDate();
  d.setDate(Math.min(day, last));
  return toISODate(d);
};

/** 日付のキー操作で移る先。左右で 1 日、上下で 1 週、Home・End で週の端、PageUp・PageDown で 1 か月（Shift で 1 年） */
export const calendarKeyTarget = (iso: string, key: string, shift = false): string | null => {
  const dow = parseISODate(iso)!.getDay();
  switch (key) {
    case 'ArrowLeft':
      return addDays(iso, -1);
    case 'ArrowRight':
      return addDays(iso, 1);
    case 'ArrowUp':
      return addDays(iso, -7);
    case 'ArrowDown':
      return addDays(iso, 7);
    case 'Home':
      return addDays(iso, -dow);
    case 'End':
      return addDays(iso, 6 - dow);
    case 'PageUp':
      return addMonths(iso, shift ? -12 : -1);
    case 'PageDown':
      return addMonths(iso, shift ? 12 : 1);
    default:
      return null;
  }
};

/** 月（YYYY-MM-01 から始まる）の週ごとの日付。月の外は null */
export const calendarWeeks = (month: string): Array<Array<string | null>> => {
  const first = parseISODate(month)!;
  const days = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const cells: Array<string | null> = Array.from({ length: first.getDay() }, () => null);
  for (let d = 1; d <= days; d++) cells.push(toISODate(new Date(first.getFullYear(), first.getMonth(), d)));
  while (cells.length % 7) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
};

const chevron = `<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${iconPaths.chevron}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;

const inRange = (iso: string, min?: string | null, max?: string | null) => (!min || iso >= min) && (!max || iso <= max);

/** 出す月と、Tab で入る日（選んだ日 → 今日 → 1 日。選べない日なら月の最初の選べる日） */
export const calendarState = (o: CalendarOptions): { month: string; focus: string } => {
  const today = o.today ?? toISODate(new Date());
  const month = (o.month ?? o.value ?? today).slice(0, 7);
  const days = calendarWeeks(month)
    .flat()
    .filter((d): d is string => d !== null);
  const pick = [o.value, today, `${month}-01`].find((d) => d && d.startsWith(month) && inRange(d, o.min, o.max));
  return { month, focus: pick ?? days.find((d) => inRange(d, o.min, o.max)) ?? `${month}-01` };
};

/** カレンダーの中身の HTML。外側の `.nv-calendar` に入れる */
export const calendarHTML = (o: CalendarOptions, focus?: string): string => {
  const today = o.today ?? toISODate(new Date());
  const state = calendarState(o);
  const month = focus ? focus.slice(0, 7) : state.month;
  const tabStop = focus ?? state.focus;
  const [y, m] = month.split('-').map(Number) as [number, number];
  const titleId = `${o.id}-title`;
  const t = getMessages(o.locale);
  const head = `<div class="nv-calendar__head"><button type="button" class="nv-calendar__prev" aria-label="${o.prevLabel ?? t.prevMonth}">${chevron}</button><p class="nv-calendar__title" id="${titleId}" aria-live="polite">${t.monthTitle(y, m)}</p><button type="button" class="nv-calendar__next" aria-label="${o.nextLabel ?? t.nextMonth}">${chevron}</button></div>`;
  const th = t.weekdays.map((w, i) => `<th scope="col" abbr="${t.weekdaysLong[i]}">${w}</th>`).join('');
  const rows = calendarWeeks(`${month}-01`)
    .map(
      (week) =>
        `<tr>${week
          .map((d) => {
            if (!d) return '<td></td>';
            const attrs = [
              `type="button"`,
              `class="nv-calendar__day"`,
              `data-date="${d}"`,
              `tabindex="${d === tabStop ? 0 : -1}"`,
              `aria-pressed="${d === o.value}"`,
              d === today ? `aria-current="date"` : '',
              inRange(d, o.min, o.max) ? '' : 'disabled',
            ].filter(Boolean);
            return `<td><button ${attrs.join(' ')}>${Number(d.slice(8))}</button></td>`;
          })
          .join('')}</tr>`,
    )
    .join('');
  return `${head}<table class="nv-calendar__grid" aria-labelledby="${titleId}"><thead><tr>${th}</tr></thead><tbody>${rows}</tbody></table>`;
};

/** 外側の要素の data-nv-* から読む */
export const calendarOptionsFrom = (root: HTMLElement): CalendarOptions => ({
  id: root.id || 'nv-calendar',
  value: root.dataset.nvValue || null,
  month: root.dataset.nvMonth || null,
  min: root.dataset.nvMin || null,
  max: root.dataset.nvMax || null,
  today: root.dataset.nvToday || null,
  prevLabel: root.dataset.nvPrevLabel,
  nextLabel: root.dataset.nvNextLabel,
  locale: root.dataset.nvLocale || root.closest('[lang]')?.getAttribute('lang'),
});
