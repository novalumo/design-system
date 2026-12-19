import type { JSX } from '@solidjs/web';
import { createContext, useContext } from 'solid-js';
import { DEFAULT_LOCALE, getMessages, resolveLocale, type Locale, type Messages } from '@novalumo/ui-core';

const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export type LocaleProviderProps = { locale: string; children?: JSX.Element };

/** Sets the language of the default labels for every component inside (`en` or `ja`; other tags fall back to `en`) */
export function LocaleProvider(props: LocaleProviderProps) {
  return <LocaleContext value={resolveLocale(props.locale)}>{props.children}</LocaleContext>;
}

/** The current locale and its default labels. Call it once at the top of a component */
export const useMessages = (): Messages & { locale: Locale } => {
  const locale = useContext(LocaleContext);
  return { ...getMessages(locale), locale };
};
