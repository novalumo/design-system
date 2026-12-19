import { getMessages, resolveLocale, type Locale, type Messages } from '@novalumo/ui-core';

type AstroLike = { currentLocale?: string | undefined; locals: object };

/**
 * The default labels for the page being rendered. `Astro.locals.nvLocale` (set it in middleware) wins over
 * `Astro.currentLocale` (Astro's i18n routing); without either, the labels are English
 */
export const messagesFor = (astro: AstroLike): Messages & { locale: Locale } => {
  const locale = resolveLocale((astro.locals as { nvLocale?: string }).nvLocale ?? astro.currentLocale);
  return { ...getMessages(locale), locale };
};
