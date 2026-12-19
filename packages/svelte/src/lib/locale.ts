import { getContext, setContext } from 'svelte';
import { DEFAULT_LOCALE, getMessages, resolveLocale, type Locale, type Messages } from '@novalumo/ui-core';

const KEY = Symbol('nv-locale');

/** Sets the language of the default labels for the components below the calling component. Call it while the component initializes */
export const setLocale = (locale: string) => setContext(KEY, resolveLocale(locale));

/** The current locale and its default labels. Call it while the component initializes */
export const useMessages = (): Messages & { locale: Locale } => {
  const locale = resolveLocale(getContext<string | undefined>(KEY) ?? DEFAULT_LOCALE);
  return { ...getMessages(locale), locale };
};
