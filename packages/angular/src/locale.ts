import { InjectionToken, LOCALE_ID, inject, type Provider } from '@angular/core';
import { getMessages, resolveLocale, type Locale, type Messages } from '@novalumo/ui-core';

/** The locale of the default labels. Without a provider it follows Angular's `LOCALE_ID` */
export const NV_LOCALE = new InjectionToken<string>('NV_LOCALE', { providedIn: 'root', factory: () => inject(LOCALE_ID) });

/** Sets the language of the default labels (`en` or `ja`; other tags fall back to `en`) */
export const provideNvLocale = (locale: string): Provider => ({ provide: NV_LOCALE, useValue: locale });

/** The current locale and its default labels. Call it in an injection context */
export const injectMessages = (): Messages & { locale: Locale } => {
  const locale = resolveLocale(inject(NV_LOCALE));
  return { ...getMessages(locale), locale };
};
